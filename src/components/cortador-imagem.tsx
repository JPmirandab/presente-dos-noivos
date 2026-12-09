"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Cropper, { type Area } from "react-easy-crop";
import { Minus, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";

const ZOOM_MINIMO = 1;
const ZOOM_MAXIMO = 3;

type Props = {
  imagem: string;
  formato: "quadrado" | "redondo";
  processando: boolean;
  aoConfirmar: (area: Area) => void;
  aoCancelar: () => void;
};

export function CortadorImagem({ imagem, formato, processando, aoConfirmar, aoCancelar }: Props) {
  const [posicao, setPosicao] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [area, setArea] = useState<Area | null>(null);

  useEffect(() => {
    const overflowAnterior = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function aoApertarTecla(evento: KeyboardEvent) {
      if (evento.key === "Escape") aoCancelar();
    }
    window.addEventListener("keydown", aoApertarTecla);

    return () => {
      document.body.style.overflow = overflowAnterior;
      window.removeEventListener("keydown", aoApertarTecla);
    };
  }, [aoCancelar]);

  function mudarZoom(delta: number) {
    setZoom((atual) => Math.min(ZOOM_MAXIMO, Math.max(ZOOM_MINIMO, atual + delta)));
  }

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Enquadrar imagem"
      className="fixed inset-0 z-[100] flex flex-col bg-black/90"
    >
      <div className="relative flex-1">
        <Cropper
          image={imagem}
          crop={posicao}
          zoom={zoom}
          minZoom={ZOOM_MINIMO}
          maxZoom={ZOOM_MAXIMO}
          aspect={1}
          cropShape={formato === "redondo" ? "round" : "rect"}
          showGrid={formato !== "redondo"}
          onCropChange={setPosicao}
          onZoomChange={setZoom}
          onCropComplete={(_areaEmPorcentagem, areaEmPixels) => setArea(areaEmPixels)}
        />
      </div>

      <div className="space-y-4 bg-background p-4 pb-[calc(1rem+env(safe-area-inset-bottom))]">
        <p className="text-center text-sm text-muted-foreground">
          Arraste para posicionar. Use o controle ou o movimento de pinça para aproximar.
        </p>

        <div className="mx-auto flex max-w-md items-center gap-2">
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={() => mudarZoom(-0.2)}
            aria-label="Afastar"
          >
            <Minus />
          </Button>
          <input
            type="range"
            min={ZOOM_MINIMO}
            max={ZOOM_MAXIMO}
            step={0.01}
            value={zoom}
            onChange={(e) => setZoom(Number(e.target.value))}
            aria-label="Zoom"
            className="flex-1 accent-primary"
          />
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={() => mudarZoom(0.2)}
            aria-label="Aproximar"
          >
            <Plus />
          </Button>
        </div>

        <div className="mx-auto flex max-w-md gap-2">
          <Button
            type="button"
            variant="outline"
            className="flex-1"
            onClick={aoCancelar}
            disabled={processando}
          >
            Cancelar
          </Button>
          <Button
            type="button"
            className="flex-1"
            onClick={() => area && aoConfirmar(area)}
            disabled={!area || processando}
          >
            {processando ? "Preparando..." : "Usar foto"}
          </Button>
        </div>
      </div>
    </div>,
    document.body,
  );
}