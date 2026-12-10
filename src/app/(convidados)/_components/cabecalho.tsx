import Image from "next/image";
import { Divisor } from "./divisor";

type Props = {
  nomesCasal: string;
  fotoCasalUrl: string | null;
  textoBoasVindas: string;
};

function NomesComDestaque({ nomes }: { nomes: string }) {
  const partes = nomes.split("&");
  if (partes.length !== 2) return <>{nomes}</>;

  return (
    <>
      {partes[0].trim()}{" "}
      <span className="text-primary italic">&amp;</span> {partes[1].trim()}
    </>
  );
}

export function Cabecalho({ nomesCasal, fotoCasalUrl, textoBoasVindas }: Props) {
  return (
    <header className="flex flex-col items-center gap-5 px-6 pt-12 pb-8 text-center sm:pt-16">
      <p className="text-xs tracking-[0.18em] text-muted-foreground uppercase">
        Lista de presentes
      </p>

      {fotoCasalUrl && (
        <div className="rounded-full border-2 border-secundaria p-1.5">
          <div className="relative size-36 overflow-hidden rounded-full sm:size-44">
            <Image
              src={fotoCasalUrl}
              alt={`Foto de ${nomesCasal}`}
              fill
              priority
              sizes="(min-width: 640px) 176px, 144px"
              className="object-cover"
            />
          </div>
        </div>
      )}

      <h1 className="font-serif text-[2.6rem] leading-tight font-medium sm:text-6xl">
        <NomesComDestaque nomes={nomesCasal} />
      </h1>

      <Divisor />

      <p className="max-w-md whitespace-pre-line text-foreground/80">{textoBoasVindas}</p>
    </header>
  );
}