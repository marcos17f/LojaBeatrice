import type { Metadata } from "next"
import { Cormorant_Garamond, Inter } from "next/font/google"
import "./globals.css"

const display = Cormorant_Garamond({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--f-display" })
const body = Inter({ subsets: ["latin"], variable: "--f-body" })

export const metadata: Metadata = {
  title: "Beatrice | Moda com elegância e exclusividade",
  description: "Boutique de moda feminina em Bom Jesus, PI. Vestidos, conjuntos e looks selecionados. Enviamos para todo o Brasil.",
  openGraph: { title: "Beatrice | Moda com elegância e exclusividade", description: "Boutique de moda feminina em Bom Jesus, PI.", locale: "pt_BR" },
  icons: { icon: "/media/brand/b.svg" },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${display.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  )
}
