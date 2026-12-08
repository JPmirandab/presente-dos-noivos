export class ErroDeNegocio extends Error {}

export function tratarErroDeAcao(erro: unknown): { erro: string } {
  if (erro instanceof ErroDeNegocio) return { erro: erro.message };
  throw erro;
}