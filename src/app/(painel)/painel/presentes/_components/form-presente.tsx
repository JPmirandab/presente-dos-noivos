"use client";

import { startTransition, useActionState } from "react";
import Link from "next/link";
import { centavosParaTexto } from "@/lib/dinheiro";
import type { EstadoAcao } from "@/types/acoes";
import { CampoImagem } from "@/components/campo-imagem";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { CampoLinks } from "./campo-links";

export type PresenteDoFormulario = {
  nome: string;
  descricao: string | null;
  valorCentavos: number;
  categoriaId: string;
  fotoUrl: string | null;
  links: { loja: string; url: string }[];
};

type Props = {
  categorias: { id: string; nome: string }[];
  acao: (estado: EstadoAcao, formData: FormData) => Promise<EstadoAcao>;
  presente?: PresenteDoFormulario;
  textoBotao: string;
};

export function FormPresente({ categorias, acao, presente, textoBotao }: Props) {
  const [estado, executar, salvando] = useActionState(acao, undefined);

  function aoEnviar(evento: React.FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    const formData = new FormData(evento.currentTarget);
    startTransition(() => executar(formData));
  }

  return (
    <form onSubmit={aoEnviar} className="space-y-5">
      <div className="space-y-2">
        <Label>Foto</Label>
        <CampoImagem name="fotoUrl" pasta="presentes" valorInicial={presente?.fotoUrl} />
      </div>

      <div className="space-y-2">
        <Label htmlFor="nome">Nome do presente</Label>
        <Input
          id="nome"
          name="nome"
          defaultValue={presente?.nome}
          placeholder="Ex: Jogo de panelas"
          maxLength={80}
          required
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="valor">Valor</Label>
          <div className="relative">
            <span className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-sm text-muted-foreground">
              R$
            </span>
            <Input
              id="valor"
              name="valor"
              inputMode="decimal"
              defaultValue={presente ? centavosParaTexto(presente.valorCentavos) : ""}
              placeholder="0,00"
              className="pl-9"
              required
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="categoriaId">Categoria</Label>
          <select
            id="categoriaId"
            name="categoriaId"
            defaultValue={presente?.categoriaId ?? ""}
            required
            className="h-9 w-full rounded-md border border-input bg-transparent px-3 text-sm shadow-xs focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
          >
            <option value="" disabled>
              Escolha...
            </option>
            {categorias.map((categoria) => (
              <option key={categoria.id} value={categoria.id}>
                {categoria.nome}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="descricao">Descrição (opcional)</Label>
        <Textarea
          id="descricao"
          name="descricao"
          defaultValue={presente?.descricao ?? ""}
          placeholder="Ex: cor preta, 110V, tamanho queen"
          maxLength={300}
          rows={3}
        />
      </div>

      <CampoLinks linksIniciais={presente?.links ?? []} />

      {estado?.erro && (
        <p className="rounded-md bg-destructive/10 p-3 text-sm text-destructive">{estado.erro}</p>
      )}

      <div className="flex gap-2">
        <Button type="submit" disabled={salvando}>
          {salvando ? "Salvando..." : textoBotao}
        </Button>
        <Link href="/painel/presentes" className={buttonVariants({ variant: "ghost" })}>
          Cancelar
        </Link>
      </div>
    </form>
  );
}