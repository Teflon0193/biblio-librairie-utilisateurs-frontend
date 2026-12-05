
import "./globals.css";

import type { Metadata } from "next";
import type { ReactNode } from "react";

import ConditionalHeader from "@/components/ConditionalHeader";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Biblio Librairie — Bibliothèque numérique",
  description:
    "Découvrez les livres et les ressources numériques de Biblio Librairie.",
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="fr">
      <body>
        <ConditionalHeader />
        {children}
        <Footer />
      </body>
    </html>
  );
}
