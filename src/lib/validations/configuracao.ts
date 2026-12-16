import { z } from "zod";

const cor = z.string().regex(/^#[0-9a-fA-F]{6}$/, "Cor inválida");
const urlOuVazio = z.union([z.url(), z.literal("")]).transform((valor) => valor || null);

export const configuracaoSchema = z.object({
  nomesCasal: z
    .string()
    .trim()
    .min(1, "Informe os nomes do casal")
    .max(80, "Use no máximo 80 caracteres nos nomes"),
  fotoCasalUrl: urlOuVazio,
  corPrimaria: cor,
  corSecundaria: cor,
  textoBoasVindas: z
    .string()
    .trim()
    .min(1, "Escreva o texto de boas-vindas")
    .max(500, "Use no máximo 500 caracteres no texto de boas-vindas"),
  textoAgradecimento: z
    .string()
    .trim()
    .min(1, "Escreva o texto de agradecimento")
    .max(500, "Use no máximo 500 caracteres no texto de agradecimento"),
  textoPixAvulso: z
    .string()
    .trim()
    .min(1, "Escreva o texto do Pix avulso")
    .max(300, "Use no máximo 300 caracteres no texto do Pix avulso"),
  chavePix: z
    .string()
    .trim()
    .max(100, "Chave Pix muito longa")
    .transform((valor) => valor || null),
  qrCodeUrl: urlOuVazio,
    dataCasamento: z
    .union([z.literal(""), z.iso.date({ error: "Data inválida" })])
    .transform((valor) => (valor ? new Date(`${valor}T00:00:00Z`) : null)),
});

export type DadosConfiguracao = z.infer<typeof configuracaoSchema>;