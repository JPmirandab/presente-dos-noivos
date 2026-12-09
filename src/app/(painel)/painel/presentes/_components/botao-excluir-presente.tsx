"use client";

import { useState, useTransition } from "react";
import { Trash2 } from "lucide-react";
import { excluirPresente } from "@/server/actions/presente.actions";
import { Button } from "@/components/ui/button";

type Props = {
  id: string;
  nome: string;
  escolha: { nomeConvidado: string; forma: "COMPRA" | "PIX" } | null;
};

export function BotaoExcluirPresente({ id, nome, escolha }: Props) {
  const [excluindo, iniciarExclusao] = useTransition();
  const [erro, setErro] = useState<string>();

  function excluir() {
    let mensagem = `Excluir o presente "${nome}"?`;

    if (escolha) {
      const comoEscolheu =
        escolha.forma === "PIX" ? "informou que pagou por Pix" : "disse que vai comprar";
      const consequencia =
        escolha.forma === "PIX"
          ? "essa escolha também será apagada e o valor sai do total recebido"
          : "essa escolha também será apagada";

      mensagem =
        `⚠️ ${escolha.nomeConvidado} já escolheu esse presente (${comoEscolheu}).\n\n` +
        `Se excluir, ${consequencia}.\n\n` +
        `Excluir mesmo assim?`;
    }

    if (!confirm(mensagem)) return;

    setErro(undefined);
    iniciarExclusao(async () => {
      const resultado = await excluirPresente(id);
      if (resultado?.erro) setErro(resultado.erro);
    });
  }

  return (
    <div className="space-y-2">
      <Button type="button" variant="destructive" onClick={excluir} disabled={excluindo}>
        <Trash2 className="size-4" />
        {excluindo ? "Excluindo..." : "Excluir presente"}
      </Button>
      {erro && <p className="text-sm text-destructive">{erro}</p>}
    </div>
  );
}