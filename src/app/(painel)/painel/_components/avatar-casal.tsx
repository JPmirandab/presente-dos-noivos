import Image from "next/image";

type Props = {
  nomes: string;
  fotoUrl: string | null;
  tamanho?: number;
};

function iniciaisDoCasal(nomes: string) {
  const partes = nomes.split("&").map((parte) => parte.trim()[0] ?? "");
  return partes.join("").toUpperCase() || "♥";
}

export function AvatarCasal({ nomes, fotoUrl, tamanho = 44 }: Props) {
  return (
    <div
      className="relative shrink-0 overflow-hidden rounded-full border-2 border-secundaria bg-muted"
      style={{ width: tamanho, height: tamanho }}
    >
      {fotoUrl ? (
        <Image src={fotoUrl} alt="" fill sizes={`${tamanho}px`} className="object-cover" />
      ) : (
        <span className="flex size-full items-center justify-center font-serif text-sm font-semibold text-primary">
          {iniciaisDoCasal(nomes)}
        </span>
      )}
    </div>
  );
}