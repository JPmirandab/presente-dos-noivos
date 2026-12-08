import { prisma } from "@/server/db/prisma";
import { ErroDeNegocio } from "@/lib/erros";
import type { DadosPresente } from "@/lib/validations/presente";

async function garantirCategoriaExiste(categoriaId: string) {
  const categoria = await prisma.categoria.findUnique({ where: { id: categoriaId } });
  if (!categoria) {
    throw new ErroDeNegocio("A categoria escolhida não existe mais. Recarregue a página.");
  }
}

export async function criarPresente(dados: DadosPresente) {
  await garantirCategoriaExiste(dados.categoriaId);

  return prisma.presente.create({
    data: {
      nome: dados.nome,
      descricao: dados.descricao,
      valorCentavos: dados.valorCentavos,
      fotoUrl: dados.fotoUrl,
      categoriaId: dados.categoriaId,
      links: {
        create: dados.links.map((link, indice) => ({
          loja: link.loja,
          url: link.url,
          ordem: indice,
        })),
      },
    },
  });
}