import { prisma } from "@/server/db/prisma";
import { ErroDeNegocio } from "@/lib/erros";
import type { DadosConfiguracao } from "@/lib/validations/configuracao";
import { apagarImagem } from "./imagem.service";

export async function atualizarConfiguracao(dados: DadosConfiguracao) {
  const atual = await prisma.configuracao.findUnique({
    where: { id: 1 },
    select: { fotoCasalUrl: true, qrCodeUrl: true },
  });

  if (!atual) {
    throw new ErroDeNegocio(
      "Configuração não encontrada. Rode o seed (npx prisma db seed) e tente de novo.",
    );
  }

  await prisma.configuracao.update({
    where: { id: 1 },
    data: dados,
  });

  if (atual.fotoCasalUrl && atual.fotoCasalUrl !== dados.fotoCasalUrl) {
    await apagarImagem(atual.fotoCasalUrl);
  }
  if (atual.qrCodeUrl && atual.qrCodeUrl !== dados.qrCodeUrl) {
    await apagarImagem(atual.qrCodeUrl);
  }
}