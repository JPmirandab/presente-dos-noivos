import { prisma } from "@/server/db/prisma";
import type { CategoriaComPresentes } from "@/types/convidados";

export async function listarCategoriasComPresentesDisponiveis(): Promise<CategoriaComPresentes[]> {
  const categorias = await prisma.categoria.findMany({
    orderBy: { ordem: "asc" },
    select: {
      id: true,
      nome: true,
      presentes: {
        where: { escolha: { is: null } },
        orderBy: { nome: "asc" },
        select: {
          id: true,
          nome: true,
          descricao: true,
          valorCentavos: true,
          fotoUrl: true,
          links: {
            orderBy: { ordem: "asc" },
            select: { loja: true, url: true },
          },
        },
      },
    },
  });

  return categorias.filter((categoria) => categoria.presentes.length > 0);
}