import AgrotecShow from "@/components/AgrotecShow";
import Animar from "@/components/Animar";
import CartaoPresente from "@/components/CartaoPresente";
import Colecao from "@/components/Colecao";
import ElasUsam from "@/components/ElasUsam";
import Hero from "@/components/Hero";
import IconeSacola from "@/components/IconeSacola";
import Loader from "@/components/Loader";
import Rodape from "@/components/Rodape";
import Trocas from "@/components/Trocas";
import VisiteALoja from "@/components/VisiteALoja";

export default function Home() {
  return (
    <>
      <Loader />
      <Animar>
        <Hero />
        <ElasUsam />
        <Colecao />
        <AgrotecShow />
        <CartaoPresente />
        <Trocas />
        <VisiteALoja />
      </Animar>
      <Rodape />
      <IconeSacola />
    </>
  );
}
