import Link from "next/link";
import { notFound } from "next/navigation";
import { Heart } from "lucide-react";
import { obterConfiguracao } from "@/server/db/queries/configuracao";
import { Divisor } from "../_components/divisor";

type Props = {
  searchParams: Promise<{ nome?: string; forma?: string }>;
};

export const metadata = { title: "Obrigado!" };

export default async function ObrigadoPage({ searchParams }: Props) {
  const [{ nome, forma }, configuracao] = await Promise.all([searchParams, obterConfiguracao()]);
  if (!configuracao) notFound();

  const nomeConvidado = nome?.trim().slice(0, 60) || "querido convidado";
  const texto = configuracao.textoAgradecimento.replaceAll("{nome}", nomeConvidado);

  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-6 px-6 py-16 text-center">
      <div className="flex size-20 items-center justify-center rounded-full bg-primaria-suave animate-in zoom-in-50 duration-500 motion-reduce:animate-none">
        <Heart className="size-9 fill-primary text-primary" aria-hidden="true" />
      </div>

      <p className="max-w-md font-serif text-[1.75rem] leading-snug whitespace-pre-line">{texto}</p>

      {forma === "PIX" && (
        <p className="max-w-sm text-sm text-muted-foreground">
          Assim que conferirmos o Pix, ele vai direto para o presente. Muito obrigado!
        </p>
      )}

      <Divisor />

      <p className="font-serif text-xl text-foreground/80 italic">— {configuracao.nomesCasal}</p>

      <Link
        href="/"
        className="mt-4 flex min-h-12 items-center rounded-full border bg-card px-6 font-medium hover:bg-muted"
      >
        Voltar para a lista
      </Link>
    </main>
  );
}