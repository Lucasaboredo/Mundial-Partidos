import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Fixture del Mundial 2026 | Grupos, Fechas y Horarios",
  description:
    "Consultá el fixture completo del Mundial 2026. Todos los partidos de la fase de grupos, fechas, horarios y sedes de USA, México y Canadá.",
  icons: {
    icon: "/favicon.png",
    shortcut: "/favicon.png",
    apple: "/favicon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
