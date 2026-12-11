import Link from "next/link";
import { Plus } from "lucide-react";
import { listarPresentesPainel } from "@/server/db/queries/presente";
import {
  ListaPresentesPainel,
  type GrupoPresentes,
} from "./_components/lista-presentes-painel";

export default async function PresentesPage() {
  const presentes = await listarPresentesPainel();

  const grupos = new Map<string, GrupoPresentes>();
  for (const presente of presentes) {
    const grupo = grupos.get(presente.categoria.id) ?? {
      id: presente.categoria.id,
      nome: presente.categoria.nome,
      itens: [],
    };
    grupo.itens.push({
      id: presente.id,
      nome: presente.nome,
      valorCentavos: presente.valorCentavos,
      fotoUrl: presente.fotoUrl,
      escolha: presente.escolha,
    });
    grupos.set(presente.categoria.id, grupo);
  }

  const total = presentes.length;
  const escolhidos = presentes.filter((p) => p.escolha).length;

  return (
    <div className="max-w-3xl space-y-5">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-[2.1rem] leading-tight font-semibold md:text-[2.6rem]">
            Presentes
          </h1>
          <p className="text-sm text-muted-foreground">
            {total} {total === 1 ? "presente" : "presentes"} · {escolhidos}{" "}
            {escolhidos === 1 ? "escolhido" : "escolhidos"}
          </p>
        </div>
        <Link
          href="/painel/presentes/novo"
          className="flex min-h-11 shrink-0 items-center gap-1.5 rounded-full bg-primary px-4.5 font-semibold text-primary-foreground"
        >
          <Plus className="size-[18px]" aria-hidden="true" />
          Novo
        </Link>
      </div>

      {total === 0 ? (
        <p className="rounded-[20px] border border-dashed p-10 text-center text-muted-foreground">
          Nenhum presente cadastrado ainda.
        </p>
      ) : (
        <ListaPresentesPainel grupos={[...grupos.values()]} />
      )}
    </div>
  );
}