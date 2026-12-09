"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { contrasteComBranco } from "@/lib/cores";
import { Label } from "@/components/ui/label";

type Props = {
  name: string;
  label: string;
  valorInicial: string;
  sugestoes: { cor: string; nome: string }[];
  checarContraste?: boolean;
};

export function CampoCor({ name, label, valorInicial, sugestoes, checarContraste }: Props) {
  const [cor, setCor] = useState(valorInicial.toLowerCase());
  const contraste = contrasteComBranco(cor);

  return (
    <div className="space-y-3">
      <Label htmlFor={name}>{label}</Label>

      <div className="flex items-center gap-3">
        <input
          id={name}
          name={name}
          type="color"
          value={cor}
          onChange={(e) => setCor(e.target.value)}
          className="size-11 cursor-pointer rounded-md border bg-transparent p-1"
        />
        <span className="font-mono text-sm">{cor.toUpperCase()}</span>
      </div>

      <div className="flex flex-wrap gap-2">
        {sugestoes.map((sugestao) => {
          const valor = sugestao.cor.toLowerCase();
          return (
            <button
              key={valor}
              type="button"
              onClick={() => setCor(valor)}
              title={sugestao.nome}
              aria-label={`Usar ${sugestao.nome}`}
              className={cn(
                "size-11 rounded-full border-4 border-background ring-1 ring-border",
                cor === valor && "ring-2 ring-foreground",
              )}
              style={{ backgroundColor: valor }}
            />
          );
        })}
      </div>

      {checarContraste && (
        <div className="flex flex-wrap items-center gap-3">
          <span
            className="rounded-full px-5 py-2.5 text-sm font-semibold text-white"
            style={{ backgroundColor: cor }}
          >
            Exemplo de botão
          </span>
          {contraste < 4.5 && (
            <p className="text-sm text-amber-700">
              Cor clara demais: o texto branco fica difícil de ler. Escolha um tom mais escuro.
            </p>
          )}
        </div>
      )}
    </div>
  );
}