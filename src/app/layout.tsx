import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import { obterConfiguracao } from "@/server/db/queries/configuracao";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Presente dos Noivos",
  description: "Lista de presentes de casamento",
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const configuracao = await obterConfiguracao();

  const corPrincipal = configuracao?.corPrimaria ?? "#9E5563";
  const corSecundaria = configuracao?.corSecundaria ?? "#C9A96E";

  const tema = {
    "--primary": corPrincipal,
    "--ring": corPrincipal,
    "--secundaria": corSecundaria,
  } as React.CSSProperties;

  return (
    <html lang="pt-BR" style={tema} className={`${cormorant.variable} ${inter.variable}`}>
      <body className="bg-background font-sans text-foreground antialiased">{children}</body>
    </html>
  );
}