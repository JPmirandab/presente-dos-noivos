import { listarCategorias } from "@/server/db/queries/categoria";
import { criarPresente } from "@/server/actions/presente.actions";
import { FormPresente } from "../_components/form-presente";

export default async function NovoPresentePage() {
  const categorias = await listarCategorias();

  return (
    <div className="max-w-xl space-y-6">
      <h1 className="text-2xl font-semibold">Novo presente</h1>
      <FormPresente
        categorias={categorias.map((c) => ({ id: c.id, nome: c.nome }))}
        acao={criarPresente}
        textoBotao="Cadastrar presente"
      />
    </div>
  );
}