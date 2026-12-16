"use client";

import { startTransition, useActionState } from "react";
import { CheckCircle2 } from "lucide-react";
import { salvarConfiguracao } from "@/server/actions/configuracao.actions";
import { SUGESTOES_COR_PRINCIPAL, SUGESTOES_COR_SECUNDARIA } from "@/lib/cores";
import { CampoImagem } from "@/components/campo-imagem";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { CampoCor } from "./campo-cor";

export type ConfiguracaoDoFormulario = {
  nomesCasal: string;
  fotoCasalUrl: string | null;
  corPrimaria: string;
  corSecundaria: string;
  textoBoasVindas: string;
  textoAgradecimento: string;
  textoPixAvulso: string;
  chavePix: string | null;
  qrCodeUrl: string | null;
  dataCasamento: string | null;
};

function Secao({
  titulo,
  descricao,
  children,
}: {
  titulo: string;
  descricao: string;
  children: React.ReactNode;
}) {
  return (
    <section className="space-y-5 rounded-xl border bg-card p-5">
      <div>
        <h2 className="font-semibold">{titulo}</h2>
        <p className="text-sm text-muted-foreground">{descricao}</p>
      </div>
      {children}
    </section>
  );
}

export function FormPersonalizar({ configuracao }: { configuracao: ConfiguracaoDoFormulario }) {
  const [estado, executar, salvando] = useActionState(salvarConfiguracao, undefined);

  function aoEnviar(evento: React.FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    const formData = new FormData(evento.currentTarget);
    startTransition(() => executar(formData));
  }

  return (
    <form onSubmit={aoEnviar} className="space-y-6">
      <Secao titulo="O casal" descricao="O topo da página dos convidados.">
        <div className="space-y-2">
          <Label htmlFor="nomesCasal">Nomes</Label>
          <Input
            id="nomesCasal"
            name="nomesCasal"
            defaultValue={configuracao.nomesCasal}
            maxLength={80}
            required
          />
        </div>
                <div className="space-y-2">
          <Label htmlFor="dataCasamento">Data do casamento (opcional)</Label>
          <Input
            id="dataCasamento"
            name="dataCasamento"
            type="date"
            defaultValue={configuracao.dataCasamento ?? ""}
            className="w-auto"
          />
          <p className="text-xs text-muted-foreground">
            Aparece no topo da página dos convidados, com a contagem regressiva. Deixe em branco
            para não mostrar.
          </p>
        </div>
        <div className="space-y-2">
          <Label>Foto do casal</Label>
          <CampoImagem
            name="fotoCasalUrl"
            pasta="casal"
            formato="redondo"
            valorInicial={configuracao.fotoCasalUrl}
          />
        </div>
      </Secao>

      <Secao titulo="Cores" descricao="Mudam a página dos convidados inteira.">
        <CampoCor
          name="corPrimaria"
          label="Cor principal (botões e preços)"
          valorInicial={configuracao.corPrimaria}
          sugestoes={SUGESTOES_COR_PRINCIPAL}
          checarContraste
        />
        <CampoCor
          name="corSecundaria"
          label="Cor secundária (detalhes e divisores)"
          valorInicial={configuracao.corSecundaria}
          sugestoes={SUGESTOES_COR_SECUNDARIA}
        />
      </Secao>

      <Secao titulo="Textos" descricao="As mensagens que os convidados leem.">
        <div className="space-y-2">
          <Label htmlFor="textoBoasVindas">Boas-vindas</Label>
          <Textarea
            id="textoBoasVindas"
            name="textoBoasVindas"
            defaultValue={configuracao.textoBoasVindas}
            maxLength={500}
            rows={3}
            required
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="textoAgradecimento">Agradecimento (depois de presentear)</Label>
          <Textarea
            id="textoAgradecimento"
            name="textoAgradecimento"
            defaultValue={configuracao.textoAgradecimento}
            maxLength={500}
            rows={4}
            required
          />
          <p className="text-xs text-muted-foreground">
            Escreva <code className="rounded bg-muted px-1">{"{nome}"}</code> onde o nome do
            convidado deve aparecer.
          </p>
        </div>
        <div className="space-y-2">
          <Label htmlFor="textoPixAvulso">Texto do Pix avulso</Label>
          <Textarea
            id="textoPixAvulso"
            name="textoPixAvulso"
            defaultValue={configuracao.textoPixAvulso}
            maxLength={300}
            rows={2}
            required
          />
        </div>
      </Secao>

      <Secao titulo="Pix" descricao="Usados no Pix avulso e nos presentes pagos por Pix.">
        <div className="space-y-2">
          <Label htmlFor="chavePix">Chave Pix</Label>
          <Input
            id="chavePix"
            name="chavePix"
            defaultValue={configuracao.chavePix ?? ""}
            placeholder="E-mail, celular, CPF ou chave aleatória"
            maxLength={100}
          />
        </div>
        <div className="space-y-2">
          <Label>Imagem do QR Code</Label>
          <CampoImagem name="qrCodeUrl" pasta="pix" valorInicial={configuracao.qrCodeUrl} recortar={false}/>
          <p className="text-xs text-muted-foreground">
            Gere o QR Code no app do seu banco (área Pix → Receber) e salve como imagem.
          </p>
        </div>
      </Secao>

      {estado?.erro && (
        <p className="rounded-md bg-destructive/10 p-3 text-sm text-destructive">{estado.erro}</p>
      )}

      <div className="flex flex-wrap items-center gap-3">
        <Button type="submit" disabled={salvando}>
          {salvando ? "Salvando..." : "Salvar alterações"}
        </Button>
        {estado?.sucesso && !salvando && (
          <p className="flex items-center gap-1.5 text-sm text-green-700">
            <CheckCircle2 className="size-4" />
            Alterações salvas
          </p>
        )}
      </div>
    </form>
  );
}