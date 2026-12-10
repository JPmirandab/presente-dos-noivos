"use client";

import { useEffect, useRef, useState } from "react";
import { Search, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { useSecaoAtiva } from "@/hooks/use-secao-ativa";
import { ModalPresente, type DadosPix } from "./modal-presente";
import type { CategoriaComPresentes, PresenteDaLista } from "@/types/convidados";
import { CardPresente } from "./card-presente";


function normalizar(texto: string) {
  return texto
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase()
    .trim();
}

export function ListaPresentes({ categorias, pix }: { categorias: CategoriaComPresentes[]; pix: DadosPix }) {
  const [busca, setBusca] = useState("");
    const [aberto, setAberto] = useState<{
    presente: PresenteDaLista;
    categoriaNome: string;
  } | null>(null);
  const barraRef = useRef<HTMLDivElement>(null);

  const termo = normalizar(busca);
  const visiveis = termo
    ? categorias
        .map((categoria) => ({
          ...categoria,
          presentes: categoria.presentes.filter((p) => normalizar(p.nome).includes(termo)),
        }))
        .filter((categoria) => categoria.presentes.length > 0)
    : categorias;

  const ativa = useSecaoAtiva(visiveis.map((c) => `cat-${c.id}`));

  useEffect(() => {
    const barra = barraRef.current;
    if (!barra || !ativa) return;

    const chip = barra.querySelector<HTMLElement>(`[data-secao="${ativa}"]`);
    if (!chip) return;

    barra.scrollTo({
      left: chip.offsetLeft - barra.clientWidth / 2 + chip.clientWidth / 2,
      behavior: "smooth",
    });
  }, [ativa]);

  if (categorias.length === 0) {
    return (
      <p className="px-6 py-20 text-center text-muted-foreground">
        A lista está sendo preparada com carinho. Volte em breve!
      </p>
    );
  }

  return (
    <div>
      <div className="sticky top-0 z-20 border-b bg-background/95 backdrop-blur">
        <div className="mx-auto flex max-w-5xl flex-col gap-3 px-5 py-3">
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
              className="h-12 w-full rounded-full border border-input bg-card pr-12 pl-11 text-base outline-none focus-visible:ring-2 focus-visible:ring-ring [&::-webkit-search-cancel-button]:hidden"
            />
            {busca && (
              <button
                type="button"
                onClick={() => setBusca("")}
                aria-label="Limpar busca"
                className="absolute top-1/2 right-1.5 flex size-9 -translate-y-1/2 items-center justify-center rounded-full text-muted-foreground hover:bg-muted"
              >
                <X className="size-4" />
              </button>
            )}
          </div>

          {visiveis.length > 0 && (
            <nav
              ref={barraRef}
              aria-label="Categorias"
              className="relative flex gap-2 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {visiveis.map((categoria) => {
                const id = `cat-${categoria.id}`;
                const estaAtiva = ativa === id;
                return (
                  <a
                    key={categoria.id}
                    href={`#${id}`}
                    data-secao={id}
                    aria-current={estaAtiva ? "true" : undefined}
                    className={cn(
                      "flex min-h-10 shrink-0 items-center rounded-full px-[18px] text-sm transition-colors",
                      estaAtiva
                        ? "bg-primary font-semibold text-primary-foreground"
                        : "border bg-card text-foreground hover:bg-muted",
                    )}
                  >
                    {categoria.nome}
                  </a>
                );
              })}
            </nav>
          )}
        </div>
      </div>

      <div className="mx-auto max-w-5xl px-5">
        {visiveis.length === 0 && (
          <p className="py-16 text-center text-muted-foreground">
            Nenhum presente encontrado para “{busca}”.
          </p>
        )}

        {visiveis.map((categoria) => {
          const quantidade = categoria.presentes.length;
          return (
            <section
              key={categoria.id}
              id={`cat-${categoria.id}`}
              className="scroll-mt-40 pt-8 first:pt-7"
            >
              <div className="mb-4 flex items-baseline justify-between gap-4">
                <h2 className="font-serif text-3xl font-semibold">{categoria.nome}</h2>
                <span className="shrink-0 text-sm text-muted-foreground">
                  {quantidade === 1 ? "1 presente" : `${quantidade} presentes`}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-4">
                {categoria.presentes.map((presente) => (
                  <CardPresente key={presente.id} presente={presente} aoAbrir={() => setAberto({ presente, categoriaNome: categoria.nome })} />
                ))}
              </div>
            </section>
          );
        })}
      </div>
            {aberto && (
        <ModalPresente
          presente={aberto.presente}
          categoriaNome={aberto.categoriaNome}
          pix={pix}
          aoFechar={() => setAberto(null)}
        />
      )}
    </div>
  );
}