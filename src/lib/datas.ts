const formatador = new Intl.RelativeTimeFormat("pt-BR", { numeric: "auto" });

const UNIDADES: [Intl.RelativeTimeFormatUnit, number][] = [
  ["year", 60 * 60 * 24 * 365],
  ["month", 60 * 60 * 24 * 30],
  ["week", 60 * 60 * 24 * 7],
  ["day", 60 * 60 * 24],
  ["hour", 60 * 60],
  ["minute", 60],
];

export function tempoRelativo(data: Date, agora = new Date()) {
  const segundos = Math.round((data.getTime() - agora.getTime()) / 1000);

  for (const [unidade, tamanho] of UNIDADES) {
    if (Math.abs(segundos) >= tamanho) {
      return formatador.format(Math.round(segundos / tamanho), unidade);
    }
  }
  return "agora mesmo";
}