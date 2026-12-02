import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Footer from "@/components/footer";
import Header from "@/components/header" ;




export const metadata: Metadata = {
  title: "ClimaNextArturo",
  description: "Proyecto de ciudades y temperaturas",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es">
      <body className="min-h-full flex flex-col">
      <Header />
      {children}
      <Footer />
      </body>
    </html>
  );
}
