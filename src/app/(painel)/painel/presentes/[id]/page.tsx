import { notFound } from "next/navigation";
import { listarCategorias } from "@/server/db/queries/categoria";
import { obterPresenteParaEdicao } from "@/server/db/queries/presente";
import { editarPresente } from "@/server/actions/presente.actions";
import { FormPresente } from "../_components/form-presente";
import { BotaoExcluirPresente } from "../_components/botao-excluir-presente";

type Props = {
  params: Promise<{ id: string }>;
};

export default async function EditarPresentePage({ params }: Props) {
  const { id } = await params;

  const [presente, categorias] = await Promise.all([
    obterPresenteParaEdicao(id),
    listarCategorias(),
  ]);

  if (!presente) notFound();

  const editarEstePresente = editarPresente.bind(null, presente.id);

  return (
    <div className="max-w-xl space-y-6">
      <h1 className="text-2xl font-semibold">Editar presente</h1>

      {presente.escolha && (
        <div className="rounded-lg border border-primary/30 bg-primary/5 p-3 text-sm">
          <p className="font-medium">
            Escolhido por {presente.escolha.nomeConvidado} ·{" "}
            {presente.escolha.forma === "PIX" ? "Pix" : "vai comprar"}
          </p>
          <p className="text-muted-foreground">
            Mudar o valor aqui não altera o valor já registrado nessa escolha.
          </p>
        </div>
      )}

      <FormPresente
        categorias={categorias.map((c) => ({ id: c.id, nome: c.nome }))}
        acao={editarEstePresente}
        presente={{
          nome: presente.nome,
          descricao: presente.descricao,
          valorCentavos: presente.valorCentavos,
          categoriaId: presente.categoriaId,
          fotoUrl: presente.fotoUrl,
          links: presente.links,
        }}
        textoBotao="Salvar alterações"
      />

      <div className="border-t pt-6">
        <BotaoExcluirPresente
          id={presente.id}
          nome={presente.nome}
          escolha={presente.escolha}
        />
      </div>
    </div>
  );
}