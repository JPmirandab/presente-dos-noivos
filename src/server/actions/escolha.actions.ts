"use server";

import { revalidatePath } from "next/cache";
import { tratarErroDeAcao } from "@/lib/erros";
import { escolhaSchema } from "@/lib/validations/escolha";
import * as servico from "@/server/services/escolha.service";

export type ResultadoEscolha =
  | { erro: string }
  | { sucesso: true; escolhaId: string; token: string };

export async function escolherPresente(entrada: unknown): Promise<ResultadoEscolha> {
  const dados = escolhaSchema.safeParse(entrada);
  if (!dados.success) return { erro: dados.error.issues[0].message };

  try {
    const { escolhaId, token } = await servico.escolherPresente(dados.data);

    revalidatePath("/");
    revalidatePath("/painel");
    revalidatePath("/painel/presentes");
    revalidatePath("/painel", "layout");

    return { sucesso: true, escolhaId, token };
  } catch (erro) {
    return tratarErroDeAcao(erro);
  }
}