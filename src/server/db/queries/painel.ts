import { prisma } from "@/server/db/prisma";

export async function contarPixPendentes() {
  const [presentes, avulsos] = await Promise.all([
    prisma.escolha.count({ where: { forma: "PIX", pixRecebidoEm: null } }),
    prisma.pixAvulso.count({ where: { recebidoEm: null } }),
  ]);
  return presentes + avulsos;
}

export type PixPendente = {
  id: string;
  tipo: "presente" | "avulso";
  nomeConvidado: string;
  descricao: string;
  valorCentavos: number;
  criadoEm: Date;
};

export async function listarPixPendentes(limite = 5): Promise<PixPendente[]> {
  const [escolhas, avulsos] = await Promise.all([
    prisma.escolha.findMany({
      where: { forma: "PIX", pixRecebidoEm: null },
      orderBy: { criadoEm: "desc" },
      take: limite,
      select: {
        id: true,
        nomeConvidado: true,
        valorCentavos: true,
        criadoEm: true,
        presente: { select: { nome: true } },
      },
    }),
    prisma.pixAvulso.findMany({
      where: { recebidoEm: null },
      orderBy: { criadoEm: "desc" },
      take: limite,
      select: { id: true, nomeConvidado: true, valorCentavos: true, criadoEm: true },
    }),
  ]);

  const todos: PixPendente[] = [
    ...escolhas.map((e) => ({
      id: e.id,
      tipo: "presente" as const,
      nomeConvidado: e.nomeConvidado,
      descricao: e.presente.nome,
      valorCentavos: e.valorCentavos,
      criadoEm: e.criadoEm,
    })),
    ...avulsos.map((a) => ({
      id: a.id,
      tipo: "avulso" as const,
      nomeConvidado: a.nomeConvidado,
      descricao: "Pix avulso",
      valorCentavos: a.valorCentavos,
      criadoEm: a.criadoEm,
    })),
  ];

  return todos.sort((a, b) => b.criadoEm.getTime() - a.criadoEm.getTime()).slice(0, limite);
}

export async function obterNomeDoUsuario(usuario: string) {
  const encontrado = await prisma.usuario.findUnique({
    where: { usuario },
    select: { nome: true },
  });
  return encontrado?.nome || usuario;
}