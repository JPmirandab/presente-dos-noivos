import { listarCategorias } from "@/server/db/queries/categoria";
import { FormNovaCategoria } from "./_components/form-nova-categoria";
import { LinhaCategoria } from "./_components/linha-categoria";

export default async function CategoriasPage() {
  const categorias = await listarCategorias();

  return (
    <div className="max-w-xl space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Categorias</h1>
        <p className="text-sm text-muted-foreground">
          Organizam a lista de presentes que os convidados veem.
        </p>
      </div>

      <FormNovaCategoria />

      <ul className="divide-y rounded-lg border">
        {categorias.map((categoria) => (
          <LinhaCategoria
            key={categoria.id}
            categoria={{
              id: categoria.id,
              nome: categoria.nome,
              totalPresentes: categoria._count.presentes,
            }}
          />
        ))}
      </ul>
    </div>
  );
}