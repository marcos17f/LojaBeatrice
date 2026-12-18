import AgrotecShow from "@/components/AgrotecShow";
import Animar from "@/components/Animar";
import CartaoPresente from "@/components/CartaoPresente";
import Categorias from "@/components/Categorias";
import Colecao from "@/components/Colecao";
import ElasUsam from "@/components/ElasUsam";
import VejaNoCorpo from "@/components/VejaNoCorpo";
import { FiltroProvider } from "@/components/FiltroProvider";
import Hero from "@/components/Hero";
import IconeSacola from "@/components/IconeSacola";
import Loader from "@/components/Loader";
import MonteSeuLook from "@/components/MonteSeuLook";
import Rodape from "@/components/Rodape";
import Trocas from "@/components/Trocas";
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
        <ElasUsam />
        <Colecao />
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
