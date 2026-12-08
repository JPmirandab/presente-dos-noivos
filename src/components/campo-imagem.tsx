"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { upload } from "@vercel/blob/client";
import { ImagePlus, Loader2, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const TIPOS_PERMITIDOS = ["image/jpeg", "image/png", "image/webp"];
const TAMANHO_MAXIMO = 4 * 1024 * 1024;

type Props = {
  name: string;
  pasta: "presentes" | "casal" | "pix";
  valorInicial?: string | null;
  formato?: "quadrado" | "redondo";
};

export function CampoImagem({ name, pasta, valorInicial, formato = "quadrado" }: Props) {
  const [url, setUrl] = useState(valorInicial ?? "");
  const [enviando, setEnviando] = useState(false);
  const [erro, setErro] = useState<string>();
  const inputRef = useRef<HTMLInputElement>(null);

  async function aoEscolherArquivo(evento: React.ChangeEvent<HTMLInputElement>) {
    const arquivo = evento.target.files?.[0];
    evento.target.value = "";
    if (!arquivo) return;

    setErro(undefined);

    if (!TIPOS_PERMITIDOS.includes(arquivo.type)) {
      setErro("Use uma imagem JPG, PNG ou WEBP.");
      return;
    }
    if (arquivo.size > TAMANHO_MAXIMO) {
      setErro("A imagem precisa ter no máximo 4 MB.");
      return;
    }

    setEnviando(true);
    try {
      const resultado = await upload(`${pasta}/${arquivo.name}`, arquivo, {
        access: "public",
        handleUploadUrl: "/api/upload",
      });
      setUrl(resultado.url);
    } catch {
      setErro("Não foi possível enviar a imagem. Tente de novo.");
    } finally {
      setEnviando(false);
    }
  }

  const arredondamento = formato === "redondo" ? "rounded-full" : "rounded-lg";

  return (
    <div className="space-y-2">
      <input type="hidden" name={name} value={url} />

      <input
        ref={inputRef}
        type="file"
        accept={TIPOS_PERMITIDOS.join(",")}
        onChange={aoEscolherArquivo}
        className="hidden"
      />

      <div className="flex items-center gap-4">
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          disabled={enviando}
          className={`relative flex size-28 items-center justify-center overflow-hidden border-2 border-dashed bg-muted text-muted-foreground ${arredondamento}`}
          aria-label="Escolher imagem"
        >
          {enviando ? (
            <Loader2 className="size-6 animate-spin" />
          ) : url ? (
            <Image src={url} alt="" fill sizes="112px" className="object-cover" />
          ) : (
            <ImagePlus className="size-6" />
          )}
        </button>

        <div className="space-y-1 text-sm">
          <p className="text-muted-foreground">
            {enviando ? "Enviando..." : url ? "Toque na imagem para trocar" : "Toque para escolher"}
          </p>
          {url && !enviando && (
            <Button type="button" variant="ghost" size="sm" onClick={() => setUrl("")}>
              <X className="size-4" />
              Remover
            </Button>
          )}
        </div>
      </div>

      {erro && <p className="text-sm text-destructive">{erro}</p>}
    </div>
  );
}