import { createHash, randomBytes } from "node:crypto";
import { prisma } from "@/server/db/prisma";
import { ErroDeNegocio } from "@/lib/erros";
import type { DadosEscolha } from "@/lib/validations/escolha";

const MENSAGEM_JA_ESCOLHIDO =
  "Que pena! Outra pessoa acabou de escolher esse presente. Escolha outro da lista.";

export function gerarHash(texto: string) {
  return createHash("sha256").update(texto).digest("hex");
}

function codigoDoErroDoBanco(erro: unknown) {
  if (typeof erro === "object" && erro !== null && "code" in erro) {
    return String(erro.code);
  }
  return null;
}

export async function escolherPresente(dados: DadosEscolha) {
  const presente = await prisma.presente.findUnique({
    where: { id: dados.presenteId },
    select: { valorCentavos: true },
  });

  if (!presente) {
    throw new ErroDeNegocio("Esse presente não está mais disponível.");
  }

  const token = randomBytes(32).toString("base64url");

  try {
    const escolha = await prisma.escolha.create({
      data: {
        presenteId: dados.presenteId,
        forma: dados.forma,
        nomeConvidado: dados.nomeConvidado,
        mensagem: dados.mensagem,
        valorCentavos: presente.valorCentavos,
        tokenCancelamentoHash: gerarHash(token),
      },
      select: { id: true },
    });

    return { escolhaId: escolha.id, token };
  } catch (erro) {
    const codigo = codigoDoErroDoBanco(erro);
    if (codigo === "P2002") throw new ErroDeNegocio(MENSAGEM_JA_ESCOLHIDO);
    if (codigo === "P2003") throw new ErroDeNegocio("Esse presente não está mais disponível.");
    throw erro;
  }
}