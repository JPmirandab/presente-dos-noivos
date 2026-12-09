import { del } from "@vercel/blob";

export async function apagarImagem(url: string) {
  try {
    await del(url);
  } catch (erro) {
    console.error("Não foi possível apagar a imagem do Blob:", url, erro);
  }
}