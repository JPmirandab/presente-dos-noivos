"use server";

import { revalidatePath } from "next/cache";
import { exigirSessao } from "@/lib/sessao";
import { tratarErroDeAcao } from "@/lib/erros";
import { configuracaoSchema } from "@/lib/validations/configuracao";
import * as servico from "@/server/services/configuracao.service";
import type { EstadoAcao } from "@/types/acoes";

export async function salvarConfiguracao(
  _estadoAnterior: EstadoAcao,
  formData: FormData,
): Promise<EstadoAcao> {
  await exigirSessao();

  const dados = configuracaoSchema.safeParse(Object.fromEntries(formData));
  if (!dados.success) return { erro: dados.error.issues[0].message };

  try {
    await servico.atualizarConfiguracao(dados.data);
  } catch (erro) {
    return tratarErroDeAcao(erro);
  }

  revalidatePath("/");
  revalidatePath("/obrigado");
  revalidatePath("/painel/personalizar");
  return { sucesso: true };
}