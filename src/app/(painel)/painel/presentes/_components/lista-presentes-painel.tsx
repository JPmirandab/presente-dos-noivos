"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Gift, Search } from "lucide-react";
import { cn } from "@/lib/utils";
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

type Filtro = "todos" | "disponiveis" | "escolhidos";

const FILTROS: { valor: Filtro; rotulo: string }[] = [
  { valor: "todos", rotulo: "Todos" },
  { valor: "disponiveis", rotulo: "Disponíveis" },
  { valor: "escolhidos", rotulo: "Escolhidos" },
];

const MENSAGEM_VAZIO: Record<Filtro, string> = {
  todos: "Nenhum presente encontrado.",
  disponiveis: "Nenhum presente disponível. Todos já foram escolhidos!",
  escolhidos: "Nenhum presente escolhido ainda.",
};

function passaNoFiltro(item: ItemPresentePainel, filtro: Filtro) {
  if (filtro === "disponiveis") return item.escolha === null;
  if (filtro === "escolhidos") return item.escolha !== null;
  return true;
}

export function ListaPresentesPainel({ grupos }: { grupos: GrupoPresentes[] }) {
  const [busca, setBusca] = useState("");
  const [filtro, setFiltro] = useState<Filtro>("todos");

  const termo = normalizar(busca);
  const itensDaBusca = grupos
    .flatMap((grupo) => grupo.itens)
    .filter((item) => !termo || normalizar(item.nome).includes(termo));

  const quantidades: Record<Filtro, number> = {
    todos: itensDaBusca.length,
    disponiveis: itensDaBusca.filter((item) => passaNoFiltro(item, "disponiveis")).length,
    escolhidos: itensDaBusca.filter((item) => passaNoFiltro(item, "escolhidos")).length,
  };

  const visiveis = grupos
    .map((grupo) => ({
      ...grupo,
      itens: grupo.itens.filter(
        (item) =>
          (!termo || normalizar(item.nome).includes(termo)) && passaNoFiltro(item, filtro),
      ),
    }))
    .filter((grupo) => grupo.itens.length > 0);

  return (
    <div className="space-y-6">
      <div className="space-y-3">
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

        <div role="group" aria-label="Filtrar presentes" className="flex gap-2 overflow-x-auto">
          {FILTROS.map((opcao) => {
            const ativo = filtro === opcao.valor;
            return (
              <button
                key={opcao.valor}
                type="button"
                onClick={() => setFiltro(opcao.valor)}
                aria-pressed={ativo}
                className={cn(
                  "flex min-h-10 shrink-0 items-center gap-2 rounded-full px-4 text-sm transition-colors",
                  ativo
                    ? "bg-primary font-semibold text-primary-foreground"
                    : "border bg-card text-foreground hover:bg-muted",
                )}
              >
                {opcao.rotulo}
                <span
                  className={cn(
                    "min-w-6 rounded-full px-1.5 text-xs font-semibold",
                    ativo ? "bg-primary-foreground/20" : "bg-muted text-muted-foreground",
                  )}
                >
                  {quantidades[opcao.valor]}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {visiveis.length === 0 && (
        <p className="py-10 text-center text-muted-foreground">
          {termo ? "Nenhum presente encontrado." : MENSAGEM_VAZIO[filtro]}
        </p>
      )}

      {visiveis.map((grupo) => {
        const escolhidosNoGrupo = grupo.itens.filter((item) => item.escolha).length;
        return (
          <section key={grupo.id} className="space-y-2">
            <div className="flex items-baseline justify-between px-1">
              <h2 className="text-xs font-semibold tracking-[0.1em] text-muted-foreground uppercase">
                {grupo.nome}
              </h2>
              {filtro === "todos" && (
                <span className="text-xs text-muted-foreground">
                  {escolhidosNoGrupo} de {grupo.itens.length} escolhidos
                </span>
              )}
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