export type MeuPresente = {
  escolhaId: string;
  token: string;
  presenteId: string;
  nome: string;
  forma: "COMPRA" | "PIX";
  valorCentavos: number;
  escolhidoEm: string;
};

const CHAVE = "presente-dos-noivos:meus-presentes";

export function lerMeusPresentes(): MeuPresente[] {
  try {
    const texto = localStorage.getItem(CHAVE);
    return texto ? (JSON.parse(texto) as MeuPresente[]) : [];
  } catch {
    return [];
  }
}

export function salvarMeuPresente(item: MeuPresente) {
  try {
    localStorage.setItem(CHAVE, JSON.stringify([...lerMeusPresentes(), item]));
  } catch {
    // Navegador sem armazenamento (ex: aba anônima em alguns celulares): segue sem salvar
  }
}