import AgrotecShow from "@/components/AgrotecShow";
import Animar from "@/components/Animar";
import CartaoPresente from "@/components/CartaoPresente";
import Categorias from "@/components/Categorias";
import Colecao from "@/components/Colecao";
import ElasUsam from "@/components/ElasUsam";
import { FiltroProvider } from "@/components/FiltroProvider";
import Hero from "@/components/Hero";
import IconeSacola from "@/components/IconeSacola";
import Loader from "@/components/Loader";
import Manifesto from "@/components/Manifesto";
import MonteSeuLook from "@/components/MonteSeuLook";
import NaArara from "@/components/NaArara";
import Rodape from "@/components/Rodape";
import Trocas from "@/components/Trocas";
import VejaNoCorpo from "@/components/VejaNoCorpo";
import VisiteALoja from "@/components/VisiteALoja";

export default function Home() {
  return (
    <>
      <Loader />
      <FiltroProvider>
        <Animar>
          <Hero />
          <Categorias />
          <VejaNoCorpo />
          <MonteSeuLook />
          <Colecao />
          <NaArara />
          <Manifesto />
          <ElasUsam />
          <AgrotecShow />
          <CartaoPresente />
          <Trocas />
          <VisiteALoja />
        </Animar>
      </FiltroProvider>
      <Rodape />
      <IconeSacola />
    </>
  );
}
