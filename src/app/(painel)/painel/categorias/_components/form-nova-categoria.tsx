"use client";

import { useActionState, useState } from "react";
import { Plus } from "lucide-react";
import { criarCategoria } from "@/server/actions/categoria.actions";
import type { EstadoAcao } from "@/types/acoes";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function FormNovaCategoria() {
  const [nome, setNome] = useState("");

  const [estado, acao, pendente] = useActionState(
    async (anterior: EstadoAcao, formData: FormData) => {
      const resultado = await criarCategoria(anterior, formData);
      if (resultado?.sucesso) setNome("");
      return resultado;
    },
    undefined,
  );

  return (
    <form action={acao} className="space-y-2">
      <div className="flex gap-2">
        <Input
          name="nome"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          placeholder="Nova categoria (ex: Cozinha)"
          maxLength={40}
          required
        />
        <Button type="submit" disabled={pendente}>
          <Plus className="size-4" />
          Adicionar
        </Button>
      </div>
      {estado?.erro && <p className="text-sm text-destructive">{estado.erro}</p>}
    </form>
  );
}