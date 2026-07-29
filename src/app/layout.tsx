import type { Metadata } from "next";
import { Anton, Inter } from "next/font/google";
import { ToastProvider } from "@/components/ui/Toast";
import "./globals.css";

const anton = Anton({
  variable: "--font-anton",
  weight: "400",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "DojoKibō ⛩️ | Artes Marciales en Villa Alianza",
  description:
    "DojoKibō — dojo de Karate-Do y artes marciales en Villa Alianza, Venezuela. Disciplina, competencia y comunidad.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${anton.variable} ${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-black text-white">
        <ToastProvider>{children}</ToastProvider>
      </body>
    </html>
  );
}
