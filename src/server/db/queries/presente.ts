import { prisma } from "@/server/db/prisma";

export async function listarPresentesPainel() {
  return prisma.presente.findMany({
    orderBy: [{ categoria: { ordem: "asc" } }, { nome: "asc" }],
    include: {
      categoria: { select: { id: true, nome: true } },
      escolha: { select: { nomeConvidado: true, forma: true } },
    },
  });
}

export async function obterPresenteParaEdicao(id: string) {
  return prisma.presente.findUnique({
    where: { id },
    include: {
      links: {
        orderBy: { ordem: "asc" },
        select: { loja: true, url: true },
      },
      escolha: {
        select: { nomeConvidado: true, forma: true },
      },
    },
  });
}