import { auth } from "@/lib/auth";

export async function exigirSessao() {
  const sessao = await auth();
  if (!sessao?.user) {
    throw new Error("Não autorizado");
  }
  return sessao;
}