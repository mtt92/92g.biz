import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Sito Web Professionale | 92Garage - 350€ Una Tantum",
  description: "Il tuo sito web automotive pronto in 48 ore. Perfetto per Concessionari, Officine e Gommisti. Zero canoni mensili.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="it">
      <body className={inter.className}>
        {children}
      </body>
    </html>
  );
}
