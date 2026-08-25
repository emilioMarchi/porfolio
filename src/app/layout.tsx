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
  title: "Emilio Marchi | Desarrollador & Prototipado IA",
  description: "Portafolio de Emilio Marchi — Desarrollo web, prototipado en IA y laboratorio OVNI Studio. Santa Fe, Argentina.",
  keywords: ["Desarrollador Web", "IA", "RAG", "React", "Next.js", "OVNI Studio", "Emilio Marchi"],
  authors: [{ name: "Emilio Marchi" }],
  openGraph: {
    title: "Emilio Marchi | Desarrollador & Prototipado IA",
    description: "Portafolio de Emilio Marchi — Desarrollo web, prototipado en IA y laboratorio OVNI Studio.",
    type: "website",
    locale: "es_ES",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* Script inline para evitar flash de tema incorrecto */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var stored = localStorage.getItem('theme');
                  if (stored === 'dark') {
                    document.documentElement.classList.add('dark');
                  } else if (stored === 'light') {
                    document.documentElement.classList.remove('dark');
                  } else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
                    document.documentElement.classList.add('dark');
                  }
                } catch(e) {}
              })();
            `,
          }}
        />
      </head>
      <body className="min-h-screen antialiased">
        {children}
      </body>
    </html>
  );
}
