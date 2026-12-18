import ABeatrice from "@/components/ABeatrice"
import Arara from "@/components/Arara"
import Campanha from "@/components/Campanha"
import CartaoPresente from "@/components/CartaoPresente"
import Categorias from "@/components/Categorias"
import Cursor from "@/components/Cursor"
import ElasUsam from "@/components/ElasUsam"
import Footer from "@/components/Footer"
import Hero from "@/components/Hero"
import Looks from "@/components/Looks"
import Manifesto from "@/components/Manifesto"
import Marquee from "@/components/Marquee"
import Nav from "@/components/Nav"
import Pecas from "@/components/Pecas"
import Provadores from "@/components/Provadores"
import RefreshScroll from "@/components/RefreshScroll"
import Trocas from "@/components/Trocas"
import VisiteALoja from "@/components/VisiteALoja"
import WhatsAppChat from "@/components/WhatsAppChat"
import { CartProvider } from "@/components/Cart"

const FRASES = ["Moda com elegância e exclusividade", "Peças selecionadas", "Enviamos para todo o Brasil", "Compre pelo WhatsApp"]

export default function Home() {
  return (
    <CartProvider>
      <Cursor />
      <Nav />
      <main>
        <Hero />
        <Marquee items={FRASES} />
        <Categorias />
        <Manifesto />
        <Looks />
        <Campanha />
        <Arara />
        <Pecas />
        <Provadores />
        <ElasUsam />
        <ABeatrice />
        <CartaoPresente />
        <Trocas />
        <VisiteALoja />
      </main>
      <Footer />
      <WhatsAppChat />
      <RefreshScroll />
    </CartProvider>
  )
}
