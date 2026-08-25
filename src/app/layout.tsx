import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Emiliano | Desarrollador Web Full Stack",
  description: "Portafolio profesional de Emiliano, Desarrollador Web Full Stack. Proyectos interactivos, desarrollo web moderno y artículos técnicos.",
  keywords: ["Desarrollador Web", "Full Stack", "React", "Next.js", "Supabase", "Tailwind CSS", "Portfolio"],
  authors: [{ name: "Emiliano" }],
  openGraph: {
    title: "Emiliano | Desarrollador Web Full Stack",
    description: "Portafolio profesional de Emiliano. Explora mis proyectos y artículos.",
    type: "website",
    locale: "es_ES",
  },
};

import CommandPalette from "@/components/CommandPalette";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${geistSans.variable} ${geistMono.variable} dark`} suppressHydrationWarning>
      <body className="bg-zinc-950 text-zinc-100 min-h-screen antialiased selection:bg-emerald-500/30 selection:text-emerald-400">
        {children}
        <CommandPalette />
      </body>
    </html>
  );
}
