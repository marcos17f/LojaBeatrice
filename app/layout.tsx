import type { Metadata } from "next";
import { Cormorant_Garamond, Jost } from "next/font/google";
import "./globals.css";
import CartDrawer from "@/components/CartDrawer";
import { CartProvider } from "@/components/CartProvider";

const serif = Cormorant_Garamond({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const sans = Jost({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
});

export const metadata: Metadata = {
  title: "Beatrice | Moda com elegância e exclusividade",
  description:
    "Boutique de moda feminina em Bom Jesus-PI. Enviamos para todo o Brasil.",
};

// Decide o loader antes da hidratação: quem já viu ou prefere menos movimento nunca enxerga a tela creme.
const decideLoader = `try{if(sessionStorage.getItem("beatrice:loader")==="1"||matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.dataset.loader="skip"}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={`${serif.variable} ${sans.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: decideLoader }} />
        <noscript>
          <style>{`.loader-tela{display:none}`}</style>
        </noscript>
      </head>
      <body>
        <CartProvider>
          {children}
          <CartDrawer />
        </CartProvider>
      </body>
    </html>
  );
}
