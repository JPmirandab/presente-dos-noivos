import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { obterConfiguracao } from "@/server/db/queries/configuracao";
import { Cabecalho } from "./_components/cabecalho";
import { listarCategoriasComPresentesDisponiveis } from "@/server/db/queries/convidados";
import { Divisor } from "./_components/divisor";
import { ListaPresentes } from "./_components/lista-presentes";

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
  const [configuracao, categorias] = await Promise.all([
    obterConfiguracao(),
    listarCategoriasComPresentesDisponiveis(),
  ]);

  if (!configuracao) notFound();

  return (
    <main>
      <Cabecalho
        nomesCasal={configuracao.nomesCasal}
        fotoCasalUrl={configuracao.fotoCasalUrl}
        textoBoasVindas={configuracao.textoBoasVindas}
        dataCasamento={configuracao.dataCasamento}
      />

      <div className="px-6 pt-6 pb-4 text-center">
        <h2 className="font-serif text-[2rem] font-semibold">Nossa lista</h2>
        <p className="text-sm text-muted-foreground">Toque em um presente para escolher</p>
      </div>

      <ListaPresentes
  categorias={categorias}
  pix={{ chave: configuracao.chavePix, qrCodeUrl: configuracao.qrCodeUrl }}
/>

      <footer className="flex flex-col items-center gap-3.5 px-6 py-14 text-center">
        <Divisor className="w-36" />
        <p className="font-serif text-xl text-foreground/80 italic">
          Com carinho, {configuracao.nomesCasal}
        </p>
      </footer>
    </main>
  );
}