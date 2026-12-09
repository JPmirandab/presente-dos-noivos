function canal(valor: number) {
  const c = valor / 255;
  return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
}

function luminancia(hex: string) {
  const numero = parseInt(hex.slice(1), 16);
  const r = (numero >> 16) & 255;
  const g = (numero >> 8) & 255;
  const b = numero & 255;
  return 0.2126 * canal(r) + 0.7152 * canal(g) + 0.0722 * canal(b);
}

export function contrasteComBranco(hex: string) {
  return 1.05 / (luminancia(hex) + 0.05);
}

export const SUGESTOES_COR_PRINCIPAL = [
  { cor: "#9E5563", nome: "Rosé" },
  { cor: "#5F7356", nome: "Sálvia" },
  { cor: "#3F5A78", nome: "Azul" },
  { cor: "#8A6A3F", nome: "Dourado" },
  { cor: "#7A2E3A", nome: "Vinho" },
];

export const SUGESTOES_COR_SECUNDARIA = [
  { cor: "#C9A96E", nome: "Champanhe" },
  { cor: "#B76E79", nome: "Rosé claro" },
  { cor: "#A7B59A", nome: "Sálvia clara" },
  { cor: "#9DB0C4", nome: "Azul claro" },
];