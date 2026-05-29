import { Archivo, Chivo_Mono } from "next/font/google";

export const archivo = Archivo({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-archivo",
  weight: ["400", "500", "600", "700"],
});

export const chivoMono = Chivo_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-chivo-mono",
  weight: ["400", "500", "600", "700"],
});

export const fontVariables = `${archivo.variable} ${chivoMono.variable} `;

export const FONT_CHIVO_MONO = "var(--font-chivo-mono)";
export const FONT_ARCHIVO = "var(--font-archivo)";
