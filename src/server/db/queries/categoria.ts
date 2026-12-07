import { prisma } from "@/server/db/prisma";

export async function listarCategorias() {
  return prisma.categoria.findMany({
    orderBy: { ordem: "asc" },
    include: {
      _count: { select: { presentes: true } },
    },
  });
}