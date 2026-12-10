import { z } from "zod";

export const escolhaSchema = z.object({
  presenteId: z.string().min(1),
  forma: z.enum(["COMPRA", "PIX"], { error: "Escolha como você quer presentear" }),
  nomeConvidado: z
    .string()
    .trim()
    .min(2, "Informe seu nome")
    .max(60, "Use no máximo 60 caracteres no nome"),
  mensagem: z
    .string()
    .trim()
    .max(300, "Use no máximo 300 caracteres na mensagem")
    .transform((valor) => valor || null),
});

export type DadosEscolha = z.infer<typeof escolhaSchema>;