"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { exigirSessao } from "@/lib/sessao";
import { ErroDeNegocio } from "@/lib/erros";
import { categoriaSchema } from "@/lib/validations/categoria";
import * as servico from "@/server/services/categoria.service";
import type { EstadoAcao } from "@/types/acoes";

function atualizarTelas() {
  revalidatePath("/painel/categorias");
  revalidatePath("/");
}

function tratarErro(erro: unknown): EstadoAcao {
  if (erro instanceof ErroDeNegocio) return { erro: erro.message };
  throw erro;
}

export async function criarCategoria(
  _estadoAnterior: EstadoAcao,
  formData: FormData,
): Promise<EstadoAcao> {
  await exigirSessao();

  const dados = categoriaSchema.safeParse({ nome: formData.get("nome") });
  if (!dados.success) return { erro: dados.error.issues[0].message };

  try {
    await servico.criarCategoria(dados.data.nome);
  } catch (erro) {
    return tratarErro(erro);
  }

  atualizarTelas();
  return { sucesso: true };
}

export async function renomearCategoria(
  _estadoAnterior: EstadoAcao,
  formData: FormData,
): Promise<EstadoAcao> {
  await exigirSessao();

  const id = z.string().min(1).parse(formData.get("id"));
  const dados = categoriaSchema.safeParse({ nome: formData.get("nome") });
  if (!dados.success) return { erro: dados.error.issues[0].message };

  try {
    await servico.renomearCategoria(id, dados.data.nome);
  } catch (erro) {
    return tratarErro(erro);
  }

  atualizarTelas();
  return { sucesso: true };
}

export async function excluirCategoria(id: string): Promise<EstadoAcao> {
  await exigirSessao();

  try {
    await servico.excluirCategoria(id);
  } catch (erro) {
    return tratarErro(erro);
  }

  atualizarTelas();
  return { sucesso: true };
}

export async function reordenarCategorias(ids: string[]): Promise<EstadoAcao> {
  await exigirSessao();

  const dados = z.array(z.string().min(1)).min(1).safeParse(ids);

  if (!dados.success) return { erro: "Ordem inválida" };

  try {
    await servico.reordenarCategorias(dados.data);
  } catch (erro) {
    return tratarErro(erro);
  }

  atualizarTelas();
  return { sucesso: true };
}