import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { obterConfiguracao } from "@/server/db/queries/configuracao";
import { contarPixPendentes } from "@/server/db/queries/painel";
import { MenuLateral } from "./_components/menu-lateral";
import { BarraInferior } from "./_components/barra-inferior";

export default async function PainelLayout({ children }: { children: React.ReactNode }) {
  const sessao = await auth();
  if (!sessao) redirect("/login");

  const [configuracao, pendencias] = await Promise.all([
    obterConfiguracao(),
    contarPixPendentes(),
  ]);

  const casal = {
    nomes: configuracao?.nomesCasal ?? "Presente dos Noivos",
    fotoUrl: configuracao?.fotoCasalUrl ?? null,
  };

  return (
    <div className="min-h-screen md:flex">
      <MenuLateral casal={casal} pendencias={pendencias} />
      <main className="min-w-0 flex-1 px-5 pt-6 pb-32 md:px-10 md:py-10">
        <div className="mx-auto max-w-6xl">{children}</div>
      </main>
      <BarraInferior pendencias={pendencias} />
    </div>
  );
}