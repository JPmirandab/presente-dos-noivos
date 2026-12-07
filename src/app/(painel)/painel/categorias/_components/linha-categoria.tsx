"use client";

import { useActionState, useState, useTransition } from "react";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import {
  Check,
  ChevronDown,
  ChevronUp,
  GripVertical,
  Pencil,
  Trash2,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { excluirCategoria, renomearCategoria } from "@/server/actions/categoria.actions";
import type { EstadoAcao } from "@/types/acoes";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export type CategoriaDaLista = {
  id: string;
  nome: string;
  totalPresentes: number;
};

type Props = {
  categoria: CategoriaDaLista;
  podeSubir: boolean;
  podeDescer: boolean;
  aoSubir: () => void;
  aoDescer: () => void;
};

export function LinhaCategoria({ categoria, podeSubir, podeDescer, aoSubir, aoDescer }: Props) {
  const [editando, setEditando] = useState(false);
  const [erroExclusao, setErroExclusao] = useState<string>();
  const [excluindo, iniciarExclusao] = useTransition();

  const {
    attributes,
    listeners,
    setNodeRef,
    setActivatorNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: categoria.id });

  const estilo = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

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

  const classesLinha = cn(
    "bg-background p-3",
    isDragging && "relative z-10 rounded-lg shadow-lg",
  );

  if (editando) {
    return (
      <li ref={setNodeRef} style={estilo} className={classesLinha}>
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
    <li ref={setNodeRef} style={estilo} className={classesLinha}>
      <div className="flex items-center gap-1">
        <button
          type="button"
          ref={setActivatorNodeRef}
          {...attributes}
          {...listeners}
          className="cursor-grab touch-none rounded p-1 text-muted-foreground hover:bg-muted active:cursor-grabbing"
          aria-label={`Arrastar ${categoria.nome}`}
        >
          <GripVertical className="size-5" />
        </button>

        <div className="min-w-0 flex-1 px-1">
          <p className="truncate font-medium">{categoria.nome}</p>
          <p className="text-xs text-muted-foreground">{textoPresentes}</p>
        </div>

        <Button
          type="button"
          size="icon"
          variant="ghost"
          onClick={aoSubir}
          disabled={!podeSubir}
          aria-label="Subir"
        >
          <ChevronUp />
        </Button>
        <Button
          type="button"
          size="icon"
          variant="ghost"
          onClick={aoDescer}
          disabled={!podeDescer}
          aria-label="Descer"
        >
          <ChevronDown />
        </Button>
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