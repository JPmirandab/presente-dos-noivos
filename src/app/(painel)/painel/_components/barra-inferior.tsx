"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { estaAtivo, itemMais, itensPrincipais, itensSecundarios } from "./itens-navegacao";

export function BarraInferior({ pendencias }: { pendencias: number }) {
  const caminhoAtual = usePathname();

  const maisAtivo =
    estaAtivo(caminhoAtual, itemMais.href) ||
    itensSecundarios.some((item) => estaAtivo(caminhoAtual, item.href));

  return (
    <nav
      aria-label="Menu do painel"
      className="fixed inset-x-3 bottom-[calc(1rem+env(safe-area-inset-bottom))] z-50 grid grid-cols-5 rounded-[22px] bg-card p-1.5 sombra-flutuante md:hidden"
    >
      {[...itensPrincipais, itemMais].map((item) => {
        const Icone = item.icone;
        const ativo = item.href === itemMais.href ? maisAtivo : estaAtivo(caminhoAtual, item.href);
        const temAviso = item.mostraPendencias && pendencias > 0;

        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={ativo ? "page" : undefined}
            className={cn(
              "relative flex flex-col items-center gap-0.5 rounded-2xl py-2 text-[11px] text-muted-foreground",
              ativo && "bg-primaria-suave font-semibold text-primary",
            )}
          >
            <Icone className="size-[22px]" strokeWidth={1.8} aria-hidden="true" />
            {item.rotuloCurto ?? item.rotulo}
            {temAviso && (
              <span className="absolute top-1.5 right-[calc(50%-18px)] size-2.5 rounded-full bg-primary ring-2 ring-card">
                <span className="sr-only">{pendencias} pendentes</span>
              </span>
            )}
          </Link>
        );
      })}
    </nav>
  );
}