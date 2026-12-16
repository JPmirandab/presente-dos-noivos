import Link from "next/link";
import { Clock, Eye, Heart, Plus, ShoppingCart } from "lucide-react";
import { auth } from "@/lib/auth";
import { formatarReais } from "@/lib/dinheiro";
import { tempoRelativo } from "@/lib/datas";
import { iniciais } from "@/lib/texto";
import { obterResumoDashboard } from "@/server/db/queries/dashboard";
import { obterConfiguracao } from "@/server/db/queries/configuracao";
import { listarPixPendentes, obterNomeDoUsuario } from "@/server/db/queries/painel";
import { AvatarCasal } from "./_components/avatar-casal";


const estiloCard = "rounded-[20px] bg-card p-4 sombra-suave lg:rounded-3xl lg:p-5.5";

export default async function PainelPage() {
  const sessao = await auth();

  const [resumo, pendentes, configuracao, nome] = await Promise.all([
    obterResumoDashboard(),
    listarPixPendentes(5),
    obterConfiguracao(),
    obterNomeDoUsuario(sessao?.user?.name ?? ""),
  ]);

  const nomesCasal = configuracao?.nomesCasal ?? "Presente dos Noivos";
  const porcentagem = resumo.presentes.total
    ? Math.round((resumo.presentes.escolhidos / resumo.presentes.total) * 100)
    : 0;
  const qtdAguardando = resumo.aguardando.quantidade;

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3 md:hidden">
        <AvatarCasal nomes={nomesCasal} fotoUrl={configuracao?.fotoCasalUrl ?? null} />
        <div className="min-w-0 flex-1">
          <p className="truncate font-serif text-xl leading-tight font-semibold">{nomesCasal}</p>
          <p className="text-xs text-muted-foreground">Área dos noivos</p>
        </div>
        <Link
          href="/"
          target="_blank"
          aria-label="Ver página dos convidados"
          className="flex size-11 items-center justify-center rounded-full bg-card sombra-suave"
        >
          <Eye className="size-[18px]" aria-hidden="true" />
        </Link>
      </div>

      <div className="flex items-end justify-between gap-4">
        <div>
          <h1 className="font-serif text-[2.1rem] leading-tight font-semibold md:text-[2.6rem]">
            Olá, {nome}
          </h1>
          <p className="text-muted-foreground">Veja como está a lista de vocês.</p>
        </div>
        <Link
          href="/painel/presentes/novo"
          className="hidden min-h-11 shrink-0 items-center gap-2 rounded-full bg-primary px-5 font-semibold text-primary-foreground md:flex"
        >
          <Plus className="size-[18px]" aria-hidden="true" />
          Novo presente
        </Link>
      </div>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-5">
        <Link
          href="/painel/recebidos"
          className="relative col-span-2 flex flex-col gap-1 overflow-hidden rounded-3xl bg-primary p-5.5 text-primary-foreground lg:col-span-1"
        >
          <Heart
            className="absolute -top-3.5 -right-4 size-28 opacity-20"
            strokeWidth={1}
            aria-hidden="true"
          />
          <span className="text-[13px] opacity-90">Total recebido</span>
          <span className="text-[2rem] font-semibold tracking-tight lg:text-[1.75rem]">
            {formatarReais(resumo.totalConfirmadoCentavos)}
          </span>
          <span className="text-[13px] opacity-90">Pix já conferidos no extrato</span>
        </Link>

        <Link href="/painel/recebidos" className={`${estiloCard} flex flex-col gap-1.5`}>
          <span className="flex size-9 items-center justify-center rounded-xl bg-primaria-suave text-primary">
            <Clock className="size-[18px]" aria-hidden="true" />
          </span>
          <span className="text-[13px] text-muted-foreground">Aguardando conferência</span>
          <span className="text-xl font-semibold lg:text-[1.75rem]">
            {formatarReais(resumo.aguardando.centavos)}
          </span>
          <span className="text-xs font-semibold text-primary">
            {qtdAguardando === 0
              ? "Nada para conferir"
              : `${qtdAguardando} ${qtdAguardando === 1 ? "Pix" : "Pix"} para conferir`}
          </span>
        </Link>

        <Link href="/painel/recebidos" className={`${estiloCard} flex flex-col gap-1.5`}>
          <span className="flex size-9 items-center justify-center rounded-xl bg-primaria-suave text-primary">
            <ShoppingCart className="size-[18px]" aria-hidden="true" />
          </span>
          <span className="text-[13px] text-muted-foreground">Itens a comprar</span>
          <span className="text-xl font-semibold lg:text-[1.75rem]">{resumo.itens.aComprar}</span>
          <span className="text-xs text-muted-foreground">
            {resumo.itens.comprados} já comprados com o Pix
          </span>
        </Link>

        <Link
          href="/painel/presentes"
          className={`${estiloCard} col-span-2 flex flex-col gap-2.5 lg:col-span-1`}
        >
          <div className="flex items-baseline justify-between gap-2">
            <span className="text-[13px] text-muted-foreground">Presentes escolhidos</span>
            <span className="text-xl font-semibold lg:text-[1.75rem]">
              {resumo.presentes.escolhidos}{" "}
              <span className="text-sm font-normal text-muted-foreground">
                de {resumo.presentes.total}
              </span>
            </span>
          </div>
          <div
            className="h-2 overflow-hidden rounded-full bg-muted"
            role="progressbar"
            aria-valuenow={porcentagem}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Presentes escolhidos"
          >
            <div className="h-full rounded-full bg-primary" style={{ width: `${porcentagem}%` }} />
          </div>
          <span className="text-xs text-muted-foreground">
            {resumo.presentes.disponiveis} ainda disponíveis para os convidados
          </span>
        </Link>
      </div>

      <section className="rounded-3xl bg-card p-5 sombra-suave md:p-6">
        <div className="mb-1 flex items-baseline justify-between gap-4">
          <h2 className="font-serif text-2xl font-semibold">Pix aguardando conferência</h2>
          <Link href="/painel/recebidos" className="shrink-0 text-sm font-semibold text-primary">
            Ver todos
          </Link>
        </div>

        {pendentes.length === 0 ? (
          <p className="py-6 text-center text-sm text-muted-foreground">Tudo conferido por aqui.</p>
        ) : (
          <ul className="divide-y">
            {pendentes.map((pix) => (
              <li key={`${pix.tipo}-${pix.id}`} className="flex items-center gap-3 py-3 md:gap-4">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-primaria-suave text-sm font-semibold text-primary">
                  {iniciais(pix.nomeConvidado)}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate font-medium">{pix.nomeConvidado}</p>
                  <p className="truncate text-sm text-muted-foreground">
                    {pix.descricao} · {tempoRelativo(pix.criadoEm)}
                  </p>
                </div>
                <span className="shrink-0 font-semibold">{formatarReais(pix.valorCentavos)}</span>
              </li>
            ))}
          </ul>
        )}
      </section>

      <div className="flex flex-col gap-2.5 md:hidden">
        <Link
          href="/painel/presentes/novo"
          className="flex min-h-12 items-center justify-center gap-1.5 rounded-full bg-primary font-semibold text-primary-foreground"
        >
          <Plus className="size-[18px]" aria-hidden="true" />
          Novo presente
        </Link>
        <Link
          href="/"
          target="_blank"
          className="flex min-h-12 items-center justify-center gap-2 rounded-full border bg-card font-medium"
        >
          <Eye className="size-[18px]" aria-hidden="true" />
          Ver página dos convidados
        </Link>
      </div>
    </div>
  );
}