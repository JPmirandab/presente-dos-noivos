import { prisma } from "@/server/db/prisma";
import { ErroDeNegocio } from "@/lib/erros";
import type { DadosPresente } from "@/lib/validations/presente";
import { apagarImagem } from "./imagem.service";

async function garantirCategoriaExiste(categoriaId: string) {
  const categoria = await prisma.categoria.findUnique({ where: { id: categoriaId } });
  if (!categoria) {
    throw new ErroDeNegocio("A categoria escolhida não existe mais. Recarregue a página.");
  }
}

async function buscarPresenteOuErro(id: string) {
  const presente = await prisma.presente.findUnique({
    where: { id },
    select: { fotoUrl: true },
  });
  if (!presente) {
    throw new ErroDeNegocio("Esse presente não existe mais.");
  }
  return presente;
}

function linksParaCriar(links: DadosPresente["links"]) {
  return links.map((link, indice) => ({
    loja: link.loja,
    url: link.url,
    ordem: indice,
  }));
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
      links: { create: linksParaCriar(dados.links) },
    },
  });
}

export async function atualizarPresente(id: string, dados: DadosPresente) {
  const atual = await buscarPresenteOuErro(id);
  await garantirCategoriaExiste(dados.categoriaId);

  await prisma.presente.update({
    where: { id },
    data: {
      nome: dados.nome,
      descricao: dados.descricao,
      valorCentavos: dados.valorCentavos,
      fotoUrl: dados.fotoUrl,
      categoriaId: dados.categoriaId,
      links: {
        deleteMany: {},
        create: linksParaCriar(dados.links),
      },
    },
  });

  if (atual.fotoUrl && atual.fotoUrl !== dados.fotoUrl) {
    await apagarImagem(atual.fotoUrl);
  }
}

export async function excluirPresente(id: string) {
  const atual = await buscarPresenteOuErro(id);

  await prisma.presente.delete({ where: { id } });

  if (atual.fotoUrl) {
    await apagarImagem(atual.fotoUrl);
  }
}