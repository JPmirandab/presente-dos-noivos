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

const formatadorPorExtenso = new Intl.DateTimeFormat("pt-BR", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

export function dataPorExtenso(data: Date) {
  return formatadorPorExtenso.format(data);
}

export function dataParaCampo(data: Date) {
  return data.toISOString().slice(0, 10);
}

function hojeEmBrasilia() {
  const hoje = new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Sao_Paulo",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());

  return new Date(`${hoje}T00:00:00Z`);
}

export function diasAte(data: Date) {
  const UM_DIA = 24 * 60 * 60 * 1000;
  return Math.round((data.getTime() - hojeEmBrasilia().getTime()) / UM_DIA);
}