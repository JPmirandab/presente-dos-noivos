import Image from "next/image";
import Link from "next/link";
import { Gift, Plus } from "lucide-react";
import { formatarReais } from "@/lib/dinheiro";
import { listarPresentesPainel } from "@/server/db/queries/presente";
import { buttonVariants } from "@/components/ui/button";

type Presente = Awaited<ReturnType<typeof listarPresentesPainel>>[number];

export default async function PresentesPage() {
  const presentes = await listarPresentesPainel();

  const grupos = new Map<string, { nome: string; itens: Presente[] }>();
  for (const presente of presentes) {
    const grupo = grupos.get(presente.categoria.id) ?? {
      nome: presente.categoria.nome,
      itens: [],
    };
    grupo.itens.push(presente);
    grupos.set(presente.categoria.id, grupo);
  }

  return (
    <div className="max-w-2xl space-y-6">
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-2xl font-semibold">Presentes</h1>
        <Link href="/painel/presentes/novo" className={buttonVariants()}>
          <Plus className="size-4" />
          Novo
        </Link>
      </div>

      {presentes.length === 0 && (
        <p className="rounded-lg border border-dashed p-8 text-center text-muted-foreground">
          Nenhum presente cadastrado ainda.
        </p>
      )}

      {[...grupos.values()].map((grupo) => (
        <section key={grupo.nome} className="space-y-2">
          <h2 className="text-sm font-medium text-muted-foreground">{grupo.nome}</h2>
          <ul className="divide-y rounded-lg border">
            {grupo.itens.map((presente) => (
              <li key={presente.id}>
                <Link
                  href={`/painel/presentes/${presente.id}`}
                  className="flex items-center gap-3 p-3 hover:bg-muted"
                >
                  <div className="relative flex size-14 shrink-0 items-center justify-center overflow-hidden rounded-md bg-muted">
                    {presente.fotoUrl ? (
                      <Image
                        src={presente.fotoUrl}
                        alt=""
                        fill
                        sizes="56px"
                        className="object-cover"
                      />
                    ) : (
                      <Gift className="size-5 text-muted-foreground" />
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="truncate font-medium">{presente.nome}</p>
                    <p className="text-sm text-muted-foreground">
                      {formatarReais(presente.valorCentavos)}
                    </p>
                  </div>

                  {presente.escolha ? (
                    <span className="shrink-0 rounded-full bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary">
                      Escolhido
                    </span>
                  ) : (
                    <span className="shrink-0 rounded-full bg-muted px-2 py-0.5 text-xs text-muted-foreground">
                      Disponível
                    </span>
                  )}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}