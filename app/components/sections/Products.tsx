"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { FadeIn } from "../ui/FadeIn";
import { SectionHeader } from "../ui/SectionHeader";

type Product = {
  title: string;
  category: string;
  image: string;
  description: string;
  span?: "wide" | "tall" | "default";
};

const products: Product[] = [
  {
    title: "Conjunto Dourado",
    category: "Coleção Contemporânea",
    image: "/images/products/conjunto-dourado.jpg",
    description:
      "Conjunto com brinco e pingente em design fluido, banhado a ouro, para quem ama peças marcantes.",
    span: "wide",
  },
  {
    title: "Colar Solitário",
    category: "Edição Clássica",
    image: "/images/products/colar-solitario.jpg",
    description:
      "Colar veneziano delicado com pingente de pedra lapidada — minimalismo sofisticado.",
  },
  {
    title: "Colar Coração",
    category: "Edição Afetiva",
    image: "/images/products/colar-coracao.jpg",
    description:
      "Colar com pingente de coração cravejado, perfeito para presentear com significado.",
  },
  {
    title: "Conjunto Coração",
    category: "Para Noivas",
    image: "/images/products/conjunto-coracao.jpg",
    description:
      "Par de brincos e colar com pingente em coração — conjunto harmonioso e atemporal.",
  },
  {
    title: "Colar com Pingente",
    category: "Linha Premium",
    image: "/images/products/colar-pedra.jpg",
    description:
      "Corrente fina com pingente de pedra central em tom champagne, banhado a ouro.",
  },
  {
    title: "Brinco Gota",
    category: "Edição Festa",
    image: "/images/products/brinco-gota.jpg",
    description:
      "Brinco pendente em formato de gota com pedra central, banhado a ouro com cravação delicada.",
    span: "tall",
  },
];

export function Products() {
  return (
    <section
      id="produtos"
      className="relative py-24 sm:py-32 lg:py-40 overflow-hidden"
    >
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-wine-dark via-[#2a0e0a] to-wine-dark" />
      <div className="absolute top-1/3 -left-40 h-96 w-96 rounded-full bg-carmesim-700/20 blur-[140px] -z-10" />

      <div className="container-carmesim">
        <SectionHeader
          eyebrow="Coleção"
          title={
            <>
              Peças curadas para quem entende que{" "}
              <span className="italic text-gold-300">detalhe importa</span>.
            </>
          }
          description="Cada joia é escolhida pensando nos momentos que você quer guardar. Do clássico ao contemporâneo, do brilho discreto ao statement."
        />

        {/* gallery grid */}
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 auto-rows-[280px] sm:auto-rows-[320px]">
          {products.map((p, i) => (
            <ProductCard key={i} product={p} index={i} />
          ))}
        </div>

        <FadeIn delay={0.3} className="mt-14 text-center">
          <a
            href="https://wa.me/5521992472633"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost"
          >
            Falar com a Carmesim
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </FadeIn>
      </div>
    </section>
  );
}

function ProductCard({ product, index }: { product: Product; index: number }) {
  const spanClass =
    product.span === "wide"
      ? "sm:col-span-2 sm:row-span-1"
      : product.span === "tall"
      ? "sm:row-span-2"
      : "";

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{
        duration: 0.7,
        delay: (index % 3) * 0.1,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={`group relative overflow-hidden bg-wine-deep border border-gold-400/10 ${spanClass}`}
    >
      <Image
        src={product.image}
        alt={product.title}
        fill
        sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
        className="object-cover transition-transform duration-[1500ms] ease-out group-hover:scale-110"
      />
      {/* overlays */}
      <div className="absolute inset-0 bg-gradient-to-t from-wine-dark via-wine-dark/40 to-transparent" />
      <div className="absolute inset-0 bg-carmesim-900/20 group-hover:bg-transparent transition-colors duration-500" />

      {/* borda dourada interna no hover */}
      <div className="absolute inset-3 border border-gold-400/0 group-hover:border-gold-400/40 transition-all duration-500" />

      {/* texto */}
      <div className="absolute inset-0 p-5 sm:p-7 flex flex-col justify-end">
        <p className="text-[10px] uppercase tracking-widest text-gold-300 mb-1.5">
          {product.category}
        </p>
        <h3 className="font-display text-2xl sm:text-3xl text-cream leading-tight">
          {product.title}
        </h3>
        <p className="text-sm text-cream/70 mt-2 max-w-md line-clamp-2 group-hover:text-cream/90 transition-colors">
          {product.description}
        </p>

        <div className="mt-4 inline-flex items-center gap-1.5 text-[11px] uppercase tracking-widest text-gold-300 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500">
          Quero saber mais
          <ArrowUpRight className="h-3.5 w-3.5" />
        </div>
      </div>
    </motion.div>
  );
}
