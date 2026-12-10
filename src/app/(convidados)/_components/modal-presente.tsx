"use client";

import { useState, useTransition } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Check, Copy, ExternalLink, Gift, QrCode, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { formatarReais } from "@/lib/dinheiro";
import { salvarMeuPresente } from "@/lib/meus-presentes";
import { useModal } from "@/hooks/use-modal";
import { escolherPresente } from "@/server/actions/escolha.actions";
import type { PresenteDaLista } from "@/types/convidados";

export type DadosPix = { chave: string | null; qrCodeUrl: string | null };

type Props = {
  presente: PresenteDaLista;
  categoriaNome: string;
  pix: DadosPix;
  aoFechar: () => void;
};

type Forma = "COMPRA" | "PIX";

function BotaoCopiar({ texto }: { texto: string }) {
  const [estado, setEstado] = useState<"normal" | "copiado" | "falhou">("normal");

  async function copiar() {
    try {
      await navigator.clipboard.writeText(texto);
      setEstado("copiado");
      setTimeout(() => setEstado("normal"), 2000);
    } catch {
      setEstado("falhou");
    }
  }

  return (
    <div className="flex flex-col items-end gap-1">
      <button
        type="button"
        onClick={copiar}
        className="flex min-h-11 items-center gap-1.5 rounded-full bg-primary px-4 text-sm font-semibold text-primary-foreground"
      >
        {estado === "copiado" ? <Check className="size-4" /> : <Copy className="size-4" />}
        {estado === "copiado" ? "Copiado!" : "Copiar"}
      </button>
      {estado === "falhou" && (
        <span className="text-xs text-muted-foreground">Segure a chave para copiar</span>
      )}
    </div>
  );
}

export function ModalPresente({ presente, categoriaNome, pix, aoFechar }: Props) {
  const router = useRouter();
  const [forma, setForma] = useState<Forma | null>(null);
  const [nome, setNome] = useState("");
  const [mensagem, setMensagem] = useState("");
  const [mostrarQr, setMostrarQr] = useState(false);
  const [erro, setErro] = useState<string>();
  const [enviando, iniciarEnvio] = useTransition();

  useModal(aoFechar);

  const pixDisponivel = Boolean(pix.chave || pix.qrCodeUrl);
  const podeConfirmar = forma !== null && nome.trim().length >= 2 && !enviando;

  function confirmar() {
    if (!forma) return;
    setErro(undefined);

    iniciarEnvio(async () => {
      const resultado = await escolherPresente({
        presenteId: presente.id,
        forma,
        nomeConvidado: nome,
        mensagem,
      });

      if ("erro" in resultado) {
        setErro(resultado.erro);
        router.refresh();
        return;
      }

      salvarMeuPresente({
        escolhaId: resultado.escolhaId,
        token: resultado.token,
        presenteId: presente.id,
        nome: presente.nome,
        forma,
        valorCentavos: presente.valorCentavos,
        escolhidoEm: new Date().toISOString(),
      });

      const parametros = new URLSearchParams({ nome: nome.trim(), forma });
      router.push(`/obrigado?${parametros}`);
    });
  }

  const opcoes: { valor: Forma; titulo: string; detalhe: string; desabilitada: boolean }[] = [
    { valor: "COMPRA", titulo: "Vou comprar", detalhe: "Eu entrego o presente", desabilitada: false },
    {
      valor: "PIX",
      titulo: "Pix",
      detalhe: pixDisponivel ? `Valor de ${formatarReais(presente.valorCentavos)}` : "Indisponível",
      desabilitada: !pixDisponivel,
    },
  ];

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-[#3A3335]/55 animate-in fade-in sm:items-center sm:p-6 motion-reduce:animate-none"
      onClick={(evento) => {
        if (evento.target === evento.currentTarget && !enviando) aoFechar();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="titulo-presente"
        className="max-h-[92dvh] w-full overflow-y-auto rounded-t-[28px] bg-card px-6 pt-3 pb-[calc(2rem+env(safe-area-inset-bottom))] animate-in slide-in-from-bottom-8 duration-300 sm:max-w-lg sm:rounded-[28px] sm:pb-8 motion-reduce:animate-none"
      >
        <div className="flex items-center justify-between">
          <span className="size-11" />
          <span className="h-1.5 w-10 rounded-full bg-border sm:invisible" />
          <button
            type="button"
            onClick={aoFechar}
            aria-label="Fechar"
            className="flex size-11 items-center justify-center rounded-full bg-background"
          >
            <X className="size-5" />
          </button>
        </div>

        <div className="mt-2 flex flex-col gap-5">
          <div className="flex items-center gap-4">
            <div className="relative flex size-26 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-muted">
              {presente.fotoUrl ? (
                <Image src={presente.fotoUrl} alt="" fill sizes="104px" className="object-cover" />
              ) : (
                <Gift className="size-8 text-muted-foreground" aria-hidden="true" />
              )}
            </div>
            <div className="flex min-w-0 flex-col gap-0.5">
              <span className="text-xs tracking-[0.14em] text-muted-foreground uppercase">
                {categoriaNome}
              </span>
              <h2 id="titulo-presente" className="font-serif text-[1.65rem] leading-tight font-semibold">
                {presente.nome}
              </h2>
              <span className="text-[1.375rem] font-semibold text-primary">
                {formatarReais(presente.valorCentavos)}
              </span>
            </div>
          </div>

          {presente.descricao && (
            <p className="text-[15px] whitespace-pre-line text-foreground/80">{presente.descricao}</p>
          )}

          {presente.links.length > 0 && (
            <div className="flex flex-col gap-2">
              <span className="text-xs font-semibold tracking-[0.1em] text-muted-foreground uppercase">
                Onde comprar
              </span>
              {presente.links.map((link) => (
                <a
                  key={link.url}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-12 items-center justify-between rounded-[14px] border px-4 text-[15px] hover:bg-muted"
                >
                  {link.loja}
                  <ExternalLink className="size-4 text-muted-foreground" aria-hidden="true" />
                </a>
              ))}
            </div>
          )}

          <fieldset className="flex flex-col gap-2">
            <legend className="mb-2 text-xs font-semibold tracking-[0.1em] text-muted-foreground uppercase">
              Como você quer presentear?
            </legend>
            <div className="grid grid-cols-2 gap-2.5">
              {opcoes.map((opcao) => (
                <label
                  key={opcao.valor}
                  className={cn(
                    "flex min-h-17 cursor-pointer flex-col justify-center gap-0.5 rounded-2xl border px-3 py-2.5 transition-colors has-focus-visible:ring-2 has-focus-visible:ring-ring",
                    forma === opcao.valor
                      ? "border-2 border-primary bg-primaria-suave"
                      : "bg-card hover:bg-muted",
                    opcao.desabilitada && "cursor-not-allowed opacity-50",
                  )}
                >
                  <input
                    type="radio"
                    name="forma"
                    value={opcao.valor}
                    checked={forma === opcao.valor}
                    onChange={() => setForma(opcao.valor)}
                    disabled={opcao.desabilitada}
                    className="sr-only"
                  />
                  <span className="text-[15px] font-semibold">{opcao.titulo}</span>
                  <span className="text-xs text-muted-foreground">{opcao.detalhe}</span>
                </label>
              ))}
            </div>
          </fieldset>

          {forma === "PIX" && (
            <div className="flex flex-col gap-3 rounded-2xl bg-background p-4">
              {pix.chave && (
                <div className="flex items-center justify-between gap-3">
                  <div className="flex min-w-0 flex-col">
                    <span className="text-xs text-muted-foreground">Chave Pix</span>
                    <span className="font-semibold break-all select-all">{pix.chave}</span>
                  </div>
                  <BotaoCopiar texto={pix.chave} />
                </div>
              )}
              {pix.qrCodeUrl && (
                <>
                  <button
                    type="button"
                    onClick={() => setMostrarQr((atual) => !atual)}
                    className="flex min-h-11 items-center justify-center gap-2 rounded-full border bg-card text-sm font-medium"
                  >
                    <QrCode className="size-4" />
                    {mostrarQr ? "Esconder QR Code" : "Ver QR Code"}
                  </button>
                  {mostrarQr && (
                    <div className="relative mx-auto aspect-square w-56 overflow-hidden rounded-xl bg-white">
                      <Image
                        src={pix.qrCodeUrl}
                        alt="QR Code do Pix"
                        fill
                        sizes="224px"
                        className="object-contain"
                      />
                    </div>
                  )}
                </>
              )}
              <p className="text-sm text-muted-foreground">
                Faça o Pix de {formatarReais(presente.valorCentavos)} no app do seu banco e depois
                confirme abaixo.
              </p>
            </div>
          )}

          {forma === "COMPRA" && (
            <p className="rounded-2xl bg-background p-4 text-[15px] text-foreground/80">
              Ótimo! Compre na loja que preferir e entregue para nós. Confirme abaixo para o
              presente sair da lista.
            </p>
          )}

          <div className="flex flex-col gap-1.5">
            <label htmlFor="nome-convidado" className="text-sm font-medium">
              Seu nome
            </label>
            <input
              id="nome-convidado"
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              placeholder="Como os noivos te conhecem"
              maxLength={60}
              autoComplete="name"
              className="h-12 rounded-[14px] border border-input px-4 text-base outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="mensagem-convidado" className="text-sm font-medium">
              Mensagem para os noivos (opcional)
            </label>
            <textarea
              id="mensagem-convidado"
              value={mensagem}
              onChange={(e) => setMensagem(e.target.value)}
              placeholder="Felicidades ao casal!"
              maxLength={300}
              rows={3}
              className="resize-none rounded-[14px] border border-input px-4 py-3 text-base outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
          </div>

          {erro && (
            <p role="alert" className="rounded-[14px] bg-destructive/10 p-3 text-sm text-destructive">
              {erro}
            </p>
          )}

          <button
            type="button"
            onClick={confirmar}
            disabled={!podeConfirmar}
            className="min-h-13 rounded-full bg-primary text-base font-semibold text-primary-foreground transition-opacity disabled:opacity-50"
          >
            {enviando
              ? "Confirmando..."
              : forma === "PIX"
                ? "Já fiz o Pix, confirmar"
                : "Confirmar presente"}
          </button>
        </div>
      </div>
    </div>,
    document.body,
  );
}