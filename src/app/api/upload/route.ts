import { handleUpload, type HandleUploadBody } from "@vercel/blob/client";
import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";

const TIPOS_PERMITIDOS = ["image/jpeg", "image/png", "image/webp"];
const TAMANHO_MAXIMO = 4 * 1024 * 1024; // 4 MB

export async function POST(request: Request) {
  const body = (await request.json()) as HandleUploadBody;

  try {
    const resposta = await handleUpload({
      body,
      request,
      onBeforeGenerateToken: async () => {
        const sessao = await auth();
        if (!sessao?.user) {
          throw new Error("Não autorizado");
        }

        return {
          allowedContentTypes: TIPOS_PERMITIDOS,
          maximumSizeInBytes: TAMANHO_MAXIMO,
          addRandomSuffix: true,
        };
      },
    });

    return NextResponse.json(resposta);
  } catch (erro) {
    return NextResponse.json(
      { erro: erro instanceof Error ? erro.message : "Erro no upload" },
      { status: 400 },
    );
  }
}