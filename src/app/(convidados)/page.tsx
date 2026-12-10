import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { obterConfiguracao } from "@/server/db/queries/configuracao";
import { Cabecalho } from "./_components/cabecalho";

export async function generateMetadata(): Promise<Metadata> {
  const configuracao = await obterConfiguracao();
  if (!configuracao) return {};

  const titulo = `Lista de presentes · ${configuracao.nomesCasal}`;

  return {
    title: titulo,
    description: configuracao.textoBoasVindas,
    openGraph: {
      title: titulo,
      description: configuracao.textoBoasVindas,
      images: configuracao.fotoCasalUrl ? [configuracao.fotoCasalUrl] : [],
    },
  };
}

export default async function PaginaConvidados() {
  const configuracao = await obterConfiguracao();
  if (!configuracao) notFound();

  return (
    <main>
      <Cabecalho
        nomesCasal={configuracao.nomesCasal}
        fotoCasalUrl={configuracao.fotoCasalUrl}
        textoBoasVindas={configuracao.textoBoasVindas}
      />
      <p className="py-24 text-center text-sm text-muted-foreground">
        A lista de presentes entra na parte 13B.
      </p>
    </main>
  );
}