"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { exigirSessao } from "@/lib/sessao";
import { tratarErroDeAcao } from "@/lib/erros";
import { reaisParaCentavos } from "@/lib/dinheiro";
import { presenteSchema } from "@/lib/validations/presente";
import * as servico from "@/server/services/presente.service";
import type { EstadoAcao } from "@/types/acoes";

function lerFormulario(formData: FormData) {
  const lojas = formData.getAll("linkLoja").map(String);
  const urls = formData.getAll("linkUrl").map(String);

  const links = lojas
    .map((loja, indice) => ({
      loja: loja.trim(),
      url: (urls[indice] ?? "").trim(),
    }))
    .filter((link) => link.loja || link.url);

  return {
    nome: formData.get("nome"),
    descricao: formData.get("descricao") ?? "",
    valorCentavos: reaisParaCentavos(String(formData.get("valor") ?? "")),
    categoriaId: formData.get("categoriaId"),
    fotoUrl: formData.get("fotoUrl") ?? "",
    links,
  };
}

function atualizarTelas() {
  revalidatePath("/painel/presentes");
  revalidatePath("/painel");
  revalidatePath("/");
}

export async function criarPresente(
  _estadoAnterior: EstadoAcao,
  formData: FormData,
): Promise<EstadoAcao> {
  await exigirSessao();

  const dados = presenteSchema.safeParse(lerFormulario(formData));
  if (!dados.success) return { erro: dados.error.issues[0].message };

  try {
    await servico.criarPresente(dados.data);
  } catch (erro) {
    return tratarErroDeAcao(erro);
  }

  atualizarTelas();
  redirect("/painel/presentes");
}