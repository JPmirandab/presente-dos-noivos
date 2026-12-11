"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Gift, Search } from "lucide-react";
import { formatarReais } from "@/lib/dinheiro";
import { normalizar } from "@/lib/texto";

export type ItemPresentePainel = {
  id: string;
  nome: string;
  valorCentavos: number;
  fotoUrl: string | null;
  escolha: { nomeConvidado: string; forma: "COMPRA" | "PIX" } | null;
};

export type GrupoPresentes = {
  id: string;
  nome: string;
  itens: ItemPresentePainel[];
};

export function ListaPresentesPainel({ grupos }: { grupos: GrupoPresentes[] }) {
  const [busca, setBusca] = useState("");
  const termo = normalizar(busca);

  const visiveis = termo
    ? grupos
        .map((grupo) => ({
          ...grupo,
          itens: grupo.itens.filter((item) => normalizar(item.nome).includes(termo)),
        }))
        .filter((grupo) => grupo.itens.length > 0)
    : grupos;

  return (
    <div className="space-y-6">
      <div className="relative">
        <Search
          className="pointer-events-none absolute top-1/2 left-4 size-[18px] -translate-y-1/2 text-muted-foreground"
          aria-hidden="true"
        />
        <input
          type="search"
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
          placeholder="Buscar presente"
          aria-label="Buscar presente"
          className="h-12 w-full rounded-2xl border border-input bg-card pr-4 pl-11 text-base outline-none focus-visible:ring-2 focus-visible:ring-ring"
        />
      </div>

      {visiveis.length === 0 && (
        <p className="py-10 text-center text-muted-foreground">Nenhum presente encontrado.</p>
      )}

      {visiveis.map((grupo) => {
        const escolhidos = grupo.itens.filter((item) => item.escolha).length;
        return (
          <section key={grupo.id} className="space-y-2">
            <div className="flex items-baseline justify-between px-1">
              <h2 className="text-xs font-semibold tracking-[0.1em] text-muted-foreground uppercase">
                {grupo.nome}
              </h2>
              <span className="text-xs text-muted-foreground">
                {escolhidos} de {grupo.itens.length} escolhidos
              </span>
            </div>

            <ul className="divide-y overflow-hidden rounded-[20px] bg-card sombra-suave">
              {grupo.itens.map((item) => (
                <li key={item.id}>
                  <Link
                    href={`/painel/presentes/${item.id}`}
                    className="flex items-center gap-3 p-3 transition-colors hover:bg-muted/60"
                  >
                    <div className="relative flex size-14 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-muted">
                      {item.fotoUrl ? (
                        <Image src={item.fotoUrl} alt="" fill sizes="56px" className="object-cover" />
                      ) : (
                        <Gift className="size-5 text-muted-foreground" aria-hidden="true" />
                      )}
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="truncate font-medium">{item.nome}</p>
                      <p className="text-sm font-semibold text-primary">
                        {formatarReais(item.valorCentavos)}
                      </p>
                      {item.escolha && (
                        <p className="truncate text-xs text-muted-foreground">
                          por {item.escolha.nomeConvidado} ·{" "}
                          {item.escolha.forma === "PIX" ? "Pix" : "vai comprar"}
                        </p>
                      )}
                    </div>

                    {item.escolha ? (
                      <span className="shrink-0 rounded-full bg-primaria-suave px-2.5 py-1 text-xs font-semibold text-primary">
                        Escolhido
                      </span>
                    ) : (
                      <span className="shrink-0 rounded-full bg-muted px-2.5 py-1 text-xs text-muted-foreground">
                        Disponível
                      </span>
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}