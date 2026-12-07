"use client";

import { startTransition, useOptimistic, useState } from "react";
import {
  DndContext,
  KeyboardSensor,
  PointerSensor,
  closestCenter,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core";
import {
  SortableContext,
  arrayMove,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { restrictToParentElement, restrictToVerticalAxis } from "@dnd-kit/modifiers";
import { reordenarCategorias } from "@/server/actions/categoria.actions";
import { LinhaCategoria, type CategoriaDaLista } from "./linha-categoria";

type Props = {
  categorias: CategoriaDaLista[];
};

export function ListaCategorias({ categorias }: Props) {
  const [itens, definirItensOtimistas] = useOptimistic(categorias);
  const [erro, setErro] = useState<string>();

  const sensores = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  );

  function mover(de: number, para: number) {
    if (de === para || para < 0 || para >= itens.length) return;

    const novaOrdem = arrayMove(itens, de, para);
    setErro(undefined);

    startTransition(async () => {
      definirItensOtimistas(novaOrdem);
      const resultado = await reordenarCategorias(novaOrdem.map((c) => c.id));
      if (resultado?.erro) setErro(resultado.erro);
    });
  }

  function aoSoltar({ active, over }: DragEndEvent) {
    if (!over || active.id === over.id) return;

    const de = itens.findIndex((c) => c.id === active.id);
    const para = itens.findIndex((c) => c.id === over.id);
    mover(de, para);
  }

  return (
    <div className="space-y-2">
      <DndContext
        id="lista-categorias"
        sensors={sensores}
        collisionDetection={closestCenter}
        modifiers={[restrictToVerticalAxis, restrictToParentElement]}
        onDragEnd={aoSoltar}
      >
        <SortableContext items={itens.map((c) => c.id)} strategy={verticalListSortingStrategy}>
          <ul className="divide-y rounded-lg border">
            {itens.map((categoria, indice) => (
              <LinhaCategoria
                key={categoria.id}
                categoria={categoria}
                podeSubir={indice > 0}
                podeDescer={indice < itens.length - 1}
                aoSubir={() => mover(indice, indice - 1)}
                aoDescer={() => mover(indice, indice + 1)}
              />
            ))}
          </ul>
        </SortableContext>
      </DndContext>

      {erro && <p className="text-sm text-destructive">{erro}</p>}
    </div>
  );
}