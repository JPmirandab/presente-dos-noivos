const formatador = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
});

export function formatarReais(centavos: number) {
  return formatador.format(centavos / 100);
}

export function reaisParaCentavos(texto: string): number | null {
  let limpo = texto.replace(/R\$|\s/g, "");
  if (!limpo) return null;

  if (limpo.includes(",")) {
    limpo = limpo.replace(/\./g, "").replace(",", ".");
  }

  const numero = Number(limpo);
  if (!Number.isFinite(numero) || numero < 0) return null;

  return Math.round(numero * 100);
}

export function centavosParaTexto(centavos: number) {
  return (centavos / 100).toFixed(2).replace(".", ",");
}