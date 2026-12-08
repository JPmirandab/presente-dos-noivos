import { z } from "zod";

const linkSchema = z.object({
  loja: z
    .string()
    .min(1, "Informe o nome da loja em todos os links")
    .max(40, "Use no máximo 40 caracteres no nome da loja"),
  url: z.url({
    protocol: /^https?$/,
    error: "Um dos links está inválido. Cole o endereço completo, começando com https://",
  }),
});

export const presenteSchema = z.object({
  nome: z
    .string()
    .trim()
    .min(1, "Informe o nome do presente")
    .max(80, "Use no máximo 80 caracteres no nome"),
  descricao: z
    .string()
    .trim()
    .max(300, "Use no máximo 300 caracteres na descrição")
    .transform((valor) => valor || null),
  valorCentavos: z
    .number({ error: "Informe um valor válido (ex: 249,90)" })
    .int()
    .positive("O valor precisa ser maior que zero"),
  categoriaId: z.string({ error: "Escolha uma categoria" }).min(1, "Escolha uma categoria"),
  fotoUrl: z.union([z.url(), z.literal("")]).transform((valor) => valor || null),
  links: z.array(linkSchema).max(5, "Use no máximo 5 links"),
});

export type DadosPresente = z.infer<typeof presenteSchema>;