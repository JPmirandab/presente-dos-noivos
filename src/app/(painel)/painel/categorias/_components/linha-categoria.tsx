"use client";

import { useActionState, useState, useTransition } from "react";
import { Check, Pencil, Trash2, X } from "lucide-react";
import { excluirCategoria, renomearCategoria } from "@/server/actions/categoria.actions";
import type { EstadoAcao } from "@/types/acoes";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type Props = {
  categoria: { id: string; nome: string; totalPresentes: number };
};

export function LinhaCategoria({ categoria }: Props) {
  const [editando, setEditando] = useState(false);
  const [erroExclusao, setErroExclusao] = useState<string>();
  const [excluindo, iniciarExclusao] = useTransition();

  const [estado, acao, salvando] = useActionState(
    async (anterior: EstadoAcao, formData: FormData) => {
      const resultado = await renomearCategoria(anterior, formData);
      if (resultado?.sucesso) setEditando(false);
      return resultado;
    },
    undefined,
  );

  function excluir() {
    if (!confirm(`Excluir a categoria "${categoria.nome}"?`)) return;

    setErroExclusao(undefined);
    iniciarExclusao(async () => {
      const resultado = await excluirCategoria(categoria.id);
      if (resultado?.erro) setErroExclusao(resultado.erro);
    });
  }

  const textoPresentes =
    categoria.totalPresentes === 1 ? "1 presente" : `${categoria.totalPresentes} presentes`;

  if (editando) {
    return (
      <li className="p-3">
        <form action={acao} className="flex gap-2">
          <input type="hidden" name="id" value={categoria.id} />
          <Input name="nome" defaultValue={categoria.nome} maxLength={40} autoFocus required />
          <Button type="submit" size="icon" disabled={salvando} aria-label="Salvar">
            <Check />
          </Button>
          <Button
            type="button"
            size="icon"
            variant="ghost"
            onClick={() => setEditando(false)}
            aria-label="Cancelar"
          >
            <X />
          </Button>
        </form>
        {estado?.erro && <p className="mt-2 text-sm text-destructive">{estado.erro}</p>}
      </li>
    );
  }

  return (
    <li className="p-3">
      <div className="flex items-center gap-2">
        <div className="flex-1">
          <p className="font-medium">{categoria.nome}</p>
          <p className="text-xs text-muted-foreground">{textoPresentes}</p>
        </div>
        <Button
          type="button"
          size="icon"
          variant="ghost"
          onClick={() => setEditando(true)}
          aria-label="Renomear"
        >
          <Pencil />
        </Button>
        <Button
          type="button"
          size="icon"
          variant="ghost"
          onClick={excluir}
          disabled={excluindo}
          aria-label="Excluir"
        >
          <Trash2 className="text-destructive" />
        </Button>
      </div>
      {erroExclusao && <p className="mt-2 text-sm text-destructive">{erroExclusao}</p>}
    </li>
  );
}