import { z } from "zod";

export const categoriaSchema = z.object({
  nome: z
    .string()
    .trim()
    .min(1, "Informe o nome da categoria")
    .max(40, "Use no máximo 40 caracteres"),
});