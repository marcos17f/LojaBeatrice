import Cursor from "@/components/Cursor"
import Footer from "@/components/Footer"
import Nav from "@/components/Nav"
import WhatsAppChat from "@/components/WhatsAppChat"
import { CartProvider } from "@/components/Cart"

export default function Home() {
  return (
    <CartProvider>
      <Cursor />
      <Nav />
      <main id="topo" style={{ minHeight: "70vh", paddingTop: 120 }} />
      <Footer />
      <WhatsAppChat />
    </CartProvider>
  )
}
