import type { Metadata } from "next";
import { Playfair_Display, Bebas_Neue, Manrope, Pinyon_Script } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const bebas = Bebas_Neue({
  variable: "--font-bebas",
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

const pinyon = Pinyon_Script({
  variable: "--font-pinyon",
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Barbería El Ejemplo · Barbería clásica en el centro de Córdoba",
  description:
    "El arte clásico de la barbería en el centro de Córdoba desde 1985. Cortes, afeitado a navaja y arreglo de barba. Reserva por WhatsApp en 30 segundos.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${manrope.variable} ${playfair.variable} ${bebas.variable} ${pinyon.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
