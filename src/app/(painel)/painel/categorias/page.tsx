import { listarCategorias } from "@/server/db/queries/categoria";
import { FormNovaCategoria } from "./_components/form-nova-categoria";
import { ListaCategorias } from "./_components/lista-categorias";

export default async function CategoriasPage() {
  const categorias = await listarCategorias();

  return (
    <div className="max-w-xl space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Categorias</h1>
        <p className="text-sm text-muted-foreground">
          Organizam a lista de presentes que os convidados veem. Arraste pela alça ou use as
          setas para mudar a ordem.
        </p>
      </div>

      <FormNovaCategoria />

      <ListaCategorias
        categorias={categorias.map((categoria) => ({
          id: categoria.id,
          nome: categoria.nome,
          totalPresentes: categoria._count.presentes,
        }))}
      />
    </div>
  );
}