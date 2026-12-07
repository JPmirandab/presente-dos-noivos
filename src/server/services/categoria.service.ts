import { prisma } from "@/server/db/prisma";
import { ErroDeNegocio } from "@/lib/erros";

async function garantirNomeLivre(nome: string, ignorarId?: string) {
  const existente = await prisma.categoria.findFirst({
    where: {
      nome: { equals: nome, mode: "insensitive" },
      id: ignorarId ? { not: ignorarId } : undefined,
    },
  });

  if (existente) {
    throw new ErroDeNegocio(`Já existe a categoria "${existente.nome}"`);
  }
}

export async function criarCategoria(nome: string) {
  await garantirNomeLivre(nome);

  const maior = await prisma.categoria.aggregate({ _max: { ordem: true } });
  const proximaOrdem = (maior._max.ordem ?? 0) + 1;

  return prisma.categoria.create({
    data: { nome, ordem: proximaOrdem },
  });
}

export async function renomearCategoria(id: string, nome: string) {
  await garantirNomeLivre(nome, id);

  return prisma.categoria.update({
    where: { id },
    data: { nome },
  });
}

export async function excluirCategoria(id: string) {
  const totalPresentes = await prisma.presente.count({
    where: { categoriaId: id },
  });

  if (totalPresentes > 0) {
    throw new ErroDeNegocio(
      `Essa categoria tem ${totalPresentes} presente(s). Mova-os para outra categoria antes de excluir.`,
    );
  }

  await prisma.categoria.delete({ where: { id } });
}

export async function reordenarCategorias(idsNaNovaOrdem: string[]) {
  const existentes = await prisma.categoria.findMany({ select: { id: true } });
  const idsExistentes = new Set(existentes.map((c) => c.id));

  const semRepetidos = new Set(idsNaNovaOrdem).size === idsNaNovaOrdem.length;
  const mesmaLista =
    semRepetidos &&
    idsNaNovaOrdem.length === idsExistentes.size &&
    idsNaNovaOrdem.every((id) => idsExistentes.has(id));

  if (!mesmaLista) {
    throw new ErroDeNegocio(
      "A lista de categorias mudou. Recarregue a página e tente de novo.",
    );
  }

  await prisma.$transaction(
    idsNaNovaOrdem.map((id, indice) =>
      prisma.categoria.update({
        where: { id },
        data: { ordem: indice + 1 },
      }),
    ),
  );
}