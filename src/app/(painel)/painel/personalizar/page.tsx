import { obterConfiguracao } from "@/server/db/queries/configuracao";
import { FormPersonalizar } from "./_components/form-personalizar";
import { dataParaCampo } from "@/lib/datas";

export default async function PersonalizarPage() {
  const configuracao = await obterConfiguracao();

  if (!configuracao) {
    return (
      <p className="text-muted-foreground">
        Configuração não encontrada. Rode <code>npx prisma db seed</code> e recarregue a página.
      </p>
    );
  }

  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Personalizar página</h1>
        <p className="text-sm text-muted-foreground">Tudo o que os convidados veem sobre vocês.</p>
      </div>

      <FormPersonalizar
        configuracao={{
          nomesCasal: configuracao.nomesCasal,
          fotoCasalUrl: configuracao.fotoCasalUrl,
          corPrimaria: configuracao.corPrimaria,
          corSecundaria: configuracao.corSecundaria,
          textoBoasVindas: configuracao.textoBoasVindas,
          textoAgradecimento: configuracao.textoAgradecimento,
          textoPixAvulso: configuracao.textoPixAvulso,
          chavePix: configuracao.chavePix,
          qrCodeUrl: configuracao.qrCodeUrl,
          dataCasamento: configuracao.dataCasamento
            ? dataParaCampo(configuracao.dataCasamento)
            : null,
        }}
      />
    </div>
  );
}