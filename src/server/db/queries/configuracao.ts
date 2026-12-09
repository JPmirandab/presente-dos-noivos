import { prisma } from "@/server/db/prisma";

export async function obterConfiguracao() {
  return prisma.configuracao.findUnique({ where: { id: 1 } });
}