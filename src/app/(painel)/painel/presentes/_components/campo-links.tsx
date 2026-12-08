"use client";

import { useRef, useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const MAXIMO_LINKS = 5;

type Link = { loja: string; url: string };
type Linha = Link & { chave: number };

export function CampoLinks({ linksIniciais }: { linksIniciais: Link[] }) {
  const proximaChave = useRef(linksIniciais.length);
  const [linhas, setLinhas] = useState<Linha[]>(() =>
    linksIniciais.map((link, indice) => ({ ...link, chave: indice })),
  );

  function adicionar() {
    const chave = proximaChave.current++;
    setLinhas((atual) => [...atual, { chave, loja: "", url: "" }]);
  }

  function remover(chave: number) {
    setLinhas((atual) => atual.filter((linha) => linha.chave !== chave));
  }

  function alterar(chave: number, campo: keyof Link, valor: string) {
    setLinhas((atual) =>
      atual.map((linha) => (linha.chave === chave ? { ...linha, [campo]: valor } : linha)),
    );
  }

  return (
    <div className="space-y-3">
      <div>
        <Label>Onde comprar (opcional)</Label>
        <p className="text-xs text-muted-foreground">
          Sugestões de lojas para os convidados. Até {MAXIMO_LINKS} links.
        </p>
      </div>

      {linhas.map((linha) => (
        <div key={linha.chave} className="flex gap-2">
          <div className="grid flex-1 gap-2 sm:grid-cols-[1fr_2fr]">
            <Input
              name="linkLoja"
              value={linha.loja}
              onChange={(e) => alterar(linha.chave, "loja", e.target.value)}
              placeholder="Loja (ex: Amazon)"
              maxLength={40}
            />
            <Input
              name="linkUrl"
              type="url"
              value={linha.url}
              onChange={(e) => alterar(linha.chave, "url", e.target.value)}
              placeholder="https://..."
            />
          </div>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={() => remover(linha.chave)}
            aria-label="Remover link"
          >
            <Trash2 className="text-destructive" />
          </Button>
        </div>
      ))}

      <Button
        type="button"
        variant="outline"
        size="sm"
        onClick={adicionar}
        disabled={linhas.length >= MAXIMO_LINKS}
      >
        <Plus className="size-4" />
        Adicionar link
      </Button>
    </div>
  );
}