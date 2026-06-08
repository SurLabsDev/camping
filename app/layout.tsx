import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";
import { Icon } from "@/components/Icon";

export const metadata: Metadata = {
  title: {
    default: "Donde Acampar Uy — lugares remotos para acampar en Uruguay",
    template: "%s · Donde Acampar Uy",
  },
  description:
    "Mapa colaborativo de lugares remotos y poco conocidos para tirar la carpa en Uruguay. No son campings: son spots agrestes con su ubicación, fotos y reseñas.",
  keywords: [
    "acampar",
    "acampe libre",
    "camping agreste",
    "Uruguay",
    "carpa",
    "naturaleza",
    "lugares remotos",
  ],
  openGraph: {
    title: "Donde Acampar Uy",
    description:
      "Mapa colaborativo de lugares remotos para tirar la carpa en Uruguay.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es-UY">
      <body className="min-h-screen flex flex-col">
        <header className="bg-bosque-700 text-white">
          <div className="mx-auto max-w-6xl px-4 h-14 flex items-center justify-between">
            <Link href="/" className="font-bold text-lg flex items-center gap-2">
              <Icon name="tent" size={22} />
              <span>Donde Acampar Uy</span>
            </Link>
            <Link
              href="/lugares/nuevo"
              className="inline-flex items-center gap-1.5 rounded-full bg-bosque-400 hover:bg-bosque-300 text-bosque-900 font-semibold px-4 py-1.5 text-sm transition-colors"
            >
              <Icon name="plus" size={16} />
              Subir lugar
            </Link>
          </div>
        </header>

        <main className="flex-1">{children}</main>

        <footer className="bg-bosque-800 text-bosque-100 text-sm">
          <div className="mx-auto max-w-6xl px-4 py-6 flex flex-col sm:flex-row gap-2 sm:items-center sm:justify-between">
            <p>Hecho para los que acampan en Uruguay.</p>
            <p className="text-bosque-200">
              Comunidad colaborativa · los lugares los suben los usuarios.
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
