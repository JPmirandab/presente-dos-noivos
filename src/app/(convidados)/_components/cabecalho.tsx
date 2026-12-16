import Image from "next/image";
import { Divisor } from "./divisor";
import { dataPorExtenso, diasAte } from "@/lib/datas";

type Props = {
  nomesCasal: string;
  fotoCasalUrl: string | null;
  textoBoasVindas: string;
  dataCasamento: Date | null;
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

function textoContagem(dias: number) {
  if (dias > 1) return `Faltam ${dias} dias`;
  if (dias === 1) return "Falta 1 dia";
  if (dias === 0) return "É hoje!";
  return null;
}

export function Cabecalho({ nomesCasal, fotoCasalUrl, textoBoasVindas, dataCasamento }: Props) {
    const contagem = dataCasamento ? textoContagem(diasAte(dataCasamento)) : null;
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

      {dataCasamento && (
        <div className="flex flex-col items-center gap-2.5">
          <p className="font-serif text-xl text-foreground/80 italic sm:text-2xl">
            <time dateTime={dataCasamento.toISOString().slice(0, 10)}>
              {dataPorExtenso(dataCasamento)}
            </time>
          </p>
          {contagem && (
            <span className="rounded-full bg-primaria-suave px-3.5 py-1 text-sm font-medium text-primary">
              {contagem}
            </span>
          )}
        </div>
      )}

      <Divisor />

      <p className="max-w-md whitespace-pre-line text-foreground/80">{textoBoasVindas}</p>
    </header>
  );
}