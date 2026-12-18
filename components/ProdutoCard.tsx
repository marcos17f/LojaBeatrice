"use client";

import Image from "next/image";
import { useState } from "react";
import { moeda } from "@/lib/whatsapp";
import type { Produto } from "@/lib/types";
import { useCart } from "./CartProvider";
import Opcoes from "./Opcoes";

export default function ProdutoCard({ produto }: { produto: Produto }) {
  const { adicionar, setAberto } = useCart();
  const [tamanho, setTamanho] = useState("");
  const [cor, setCor] = useState("");

  const pronto = (produto.tamanhos.length === 0 || tamanho) && (produto.cores.length === 0 || cor);

  const comprar = () => {
    adicionar({
      id: produto.id,
      nome: produto.nome,
      preco: produto.preco,
      tamanho: tamanho || undefined,
      cor: cor || undefined,
      qtd: 1,
    });
    setAberto(true);
  };

  return (
    <article className="flex flex-col gap-3">
      <div className="relative aspect-[4/5] overflow-hidden bg-creme-escuro">
        <Image src={produto.fotos[0]} alt={produto.nome} fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover" />
        {!produto.disponivel && (
          <span className="absolute left-3 top-3 bg-cafe px-3 py-1 text-xs uppercase tracking-widest text-creme">Indisponível</span>
        )}
      </div>
      <div>
        <h3 className="text-xl">{produto.nome}</h3>
        <p>{moeda(produto.preco)}</p>
      </div>
      {produto.disponivel && (
        <>
          <Opcoes titulo="Tamanho" lista={produto.tamanhos} atual={tamanho} mudar={setTamanho} />
          <Opcoes titulo="Cor" lista={produto.cores} atual={cor} mudar={setCor} />
          <button
            onClick={comprar}
            disabled={!pronto}
            className="border border-cafe py-2 transition-colors enabled:hover:bg-cafe enabled:hover:text-creme disabled:cursor-not-allowed disabled:opacity-40"
          >
            {pronto ? "Adicionar à sacola" : "Escolha as opções"}
          </button>
        </>
      )}
    </article>
  );
}
