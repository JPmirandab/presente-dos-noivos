import type { Area } from "react-easy-crop";

const LADO_MAXIMO = 1200;
const QUALIDADE_JPEG = 0.85;

function carregarImagem(url: string) {
  return new Promise<HTMLImageElement>((resolve, reject) => {
    const imagem = new Image();
    imagem.onload = () => resolve(imagem);
    imagem.onerror = () => reject(new Error("Não foi possível abrir a imagem"));
    imagem.src = url;
  });
}

export async function recortarImagem(urlImagem: string, area: Area): Promise<Blob> {
  const imagem = await carregarImagem(urlImagem);

  const escala = Math.min(1, LADO_MAXIMO / Math.max(area.width, area.height));
  const largura = Math.round(area.width * escala);
  const altura = Math.round(area.height * escala);

  const canvas = document.createElement("canvas");
  canvas.width = largura;
  canvas.height = altura;

  const contexto = canvas.getContext("2d");
  if (!contexto) throw new Error("Seu navegador não conseguiu processar a imagem");

  contexto.drawImage(
    imagem,
    area.x, area.y, area.width, area.height,
    0, 0, largura, altura,
  );

  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => (blob ? resolve(blob) : reject(new Error("Falha ao gerar a imagem"))),
      "image/jpeg",
      QUALIDADE_JPEG,
    );
  });
}