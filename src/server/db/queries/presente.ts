import { prisma } from "@/server/db/prisma";

export async function listarPresentesPainel() {
  return prisma.presente.findMany({
    orderBy: [{ categoria: { ordem: "asc" } }, { nome: "asc" }],
    include: {
      categoria: { select: { id: true, nome: true } },
      escolha: { select: { nomeConvidado: true } },
    },
  });
}