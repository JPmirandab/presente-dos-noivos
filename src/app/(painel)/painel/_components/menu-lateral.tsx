"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Eye, LogOut } from "lucide-react";
import { cn } from "@/lib/utils";
import { sair } from "@/server/actions/auth.actions";
import { AvatarCasal } from "./avatar-casal";
import {
  estaAtivo,
  itensPrincipais,
  itensSecundarios,
  type ItemNavegacao,
} from "./itens-navegacao";

type Props = {
  casal: { nomes: string; fotoUrl: string | null };
  pendencias: number;
};

function Contador({ valor }: { valor: number }) {
  if (valor <= 0) return null;
  return (
    <span className="ml-auto flex h-[22px] min-w-[22px] items-center justify-center rounded-full bg-primary px-1.5 text-xs font-semibold text-primary-foreground">
      {valor > 9 ? "9+" : valor}
    </span>
  );
}

function LinkMenu({
  item,
  ativo,
  pendencias,
}: {
  item: ItemNavegacao;
  ativo: boolean;
  pendencias: number;
}) {
  const Icone = item.icone;
  return (
    <Link
      href={item.href}
      aria-current={ativo ? "page" : undefined}
      className={cn(
        "flex min-h-11 items-center gap-3 rounded-xl px-3 transition-colors",
        ativo ? "bg-primaria-suave font-semibold text-primary" : "text-foreground hover:bg-muted",
      )}
    >
      <Icone
        className={cn("size-5", !ativo && "text-muted-foreground")}
        strokeWidth={1.8}
        aria-hidden="true"
      />
      {item.rotulo}
      {item.mostraPendencias && <Contador valor={pendencias} />}
    </Link>
  );
}

export function MenuLateral({ casal, pendencias }: Props) {
  const caminhoAtual = usePathname();

  return (
    <aside className="hidden md:sticky md:top-0 md:flex md:h-screen md:w-66 md:shrink-0 md:flex-col md:gap-7 md:border-r md:bg-card md:px-4 md:py-6">
      <div className="flex items-center gap-3 px-2">
        <AvatarCasal nomes={casal.nomes} fotoUrl={casal.fotoUrl} />
        <div className="min-w-0">
          <p className="font-serif text-[1.2rem] leading-tight font-semibold">{casal.nomes}</p>
          <p className="text-xs text-muted-foreground">Área dos noivos</p>
        </div>
      </div>

      <nav aria-label="Menu do painel" className="flex flex-1 flex-col gap-1">
        {itensPrincipais.map((item) => (
          <LinkMenu
            key={item.href}
            item={item}
            ativo={estaAtivo(caminhoAtual, item.href)}
            pendencias={pendencias}
          />
        ))}
        <span className="mx-3 my-2 h-px bg-border" />
        {itensSecundarios.map((item) => (
          <LinkMenu
            key={item.href}
            item={item}
            ativo={estaAtivo(caminhoAtual, item.href)}
            pendencias={pendencias}
          />
        ))}
      </nav>

      <div className="flex flex-col gap-1 border-t pt-3">
        <Link
          href="/"
          target="_blank"
          className="flex min-h-11 items-center gap-3 rounded-xl px-3 hover:bg-muted"
        >
          <Eye className="size-5 text-muted-foreground" strokeWidth={1.8} aria-hidden="true" />
          Ver página dos convidados
        </Link>
        <form action={sair}>
          <button
            type="submit"
            className="flex min-h-11 w-full items-center gap-3 rounded-xl px-3 text-muted-foreground hover:bg-muted"
          >
            <LogOut className="size-5" strokeWidth={1.8} aria-hidden="true" />
            Sair
          </button>
        </form>
      </div>
    </aside>
  );
}