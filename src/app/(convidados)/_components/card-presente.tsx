import Image from "next/image";
import { Gift } from "lucide-react";
import { formatarReais } from "@/lib/dinheiro";
import type { PresenteDaLista } from "@/types/convidados";

type Props = {
  presente: PresenteDaLista;
  aoAbrir?: () => void;
};

export function CardPresente({ presente, aoAbrir }: Props) {
  return (
    <button
      type="button"
      onClick={aoAbrir}
      className="group flex flex-col gap-2.5 rounded-[18px] bg-card p-2 pb-3.5 text-left shadow-[0_1px_2px_rgba(58,51,53,0.05),0_8px_24px_rgba(58,51,53,0.06)] transition hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
    >
      <div className="relative flex aspect-square items-center justify-center overflow-hidden rounded-xl bg-muted">
        {presente.fotoUrl ? (
          <Image
            src={presente.fotoUrl}
            alt=""
            fill
            sizes="(min-width: 1024px) 240px, (min-width: 640px) 33vw, 50vw"
            className="object-cover transition duration-300 group-hover:scale-[1.03]"
          />
        ) : (
          <Gift className="size-8 text-muted-foreground" aria-hidden="true" />
        )}
      </div>
      <div className="flex flex-col gap-1 px-1.5">
        <span className="line-clamp-2 text-[15px] leading-snug">{presente.nome}</span>
        <span className="font-semibold text-primary">{formatarReais(presente.valorCentavos)}</span>
      </div>
    </button>
  );
}