"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Gift, Heart, Sparkles } from "lucide-react";
import { FadeIn } from "../ui/FadeIn";
import { SectionHeader } from "../ui/SectionHeader";

export function Experience() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y1 = useTransform(scrollYProgress, [0, 1], [80, -80]);
  const y2 = useTransform(scrollYProgress, [0, 1], [-50, 50]);

  return (
    <section
      ref={ref}
      id="experiencia"
      className="relative py-24 sm:py-32 lg:py-40 overflow-hidden"
    >
      <div className="absolute inset-0 -z-10 bg-[#1f0a08]" />
      <div className="absolute -top-40 right-0 h-96 w-96 rounded-full bg-carmesim-700/20 blur-[140px] -z-10" />
      <div className="absolute -bottom-40 left-0 h-96 w-96 rounded-full bg-gold-700/10 blur-[140px] -z-10" />

      <div className="container-carmesim">
        <SectionHeader
          eyebrow="A experiência"
          title={
            <>
              Porque momentos especiais merecem ser{" "}
              <span className="italic text-gold-300">apresentados</span> de uma
              forma especial.
            </>
          }
          description="A experiência Carmesim começa antes mesmo da joia. Da embalagem ao cartão, cada detalhe é pensado para que o gesto de presentear se torne, ele próprio, uma memória."
        />

        <div className="mt-20 grid grid-cols-12 gap-6 lg:gap-10">
          {/* imagem grande à esquerda */}
          <FadeIn y={50} className="col-span-12 lg:col-span-7 relative">
            <motion.div style={{ y: y1 }} className="relative aspect-[4/5] lg:aspect-[5/6] overflow-hidden">
              <Image
                src="/images/products/colar-solitario.jpg"
                alt="Colar solitário Carmesim em ouro, peça curada para momentos memoráveis"
                fill
                sizes="(min-width: 1024px) 58vw, 100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-wine-dark/70 via-transparent to-transparent" />
              <div className="absolute -inset-2 -z-10 border border-gold-400/15" />
            </motion.div>
          </FadeIn>

          {/* coluna direita: cartões + imagem menor */}
          <div className="col-span-12 lg:col-span-5 flex flex-col gap-6 lg:gap-10">
            {/* cartão 1 */}
            <FadeIn delay={0.1} className="relative bg-wine-deep/70 backdrop-blur-sm border border-gold-400/20 p-7 sm:p-9">
              <div className="flex items-start gap-4">
                <div className="h-10 w-10 shrink-0 rounded-full border border-gold-400/40 flex items-center justify-center">
                  <Gift className="h-4 w-4 text-gold-300" />
                </div>
                <div>
                  <p className="text-eyebrow">Embalagem</p>
                  <h3 className="font-display text-2xl sm:text-3xl text-cream mt-2">
                    Caixa bordô com fita champagne
                  </h3>
                  <p className="body-elegant text-sm mt-3">
                    A joia chega em uma caixa cuidadosamente preparada, com
                    acabamento bordô, fita champagne e o selo Carmesim em dourado.
                  </p>
                </div>
              </div>
              <div className="absolute top-3 right-3 h-6 w-6 border-t border-r border-gold-400/50" />
            </FadeIn>

            {/* imagem menor */}
            <FadeIn delay={0.2} className="relative">
              <motion.div style={{ y: y2 }} className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src="/images/products/conjunto-dourado.jpg"
                  alt="Conjunto dourado Carmesim, colar e brinco banhados a ouro"
                  fill
                  sizes="(min-width: 1024px) 42vw, 100vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-wine-dark/50 to-transparent" />
                <div className="absolute -inset-2 -z-10 border border-gold-400/10" />
              </motion.div>
            </FadeIn>

            {/* cartão 2 */}
            <FadeIn delay={0.3} className="relative bg-wine-deep/70 backdrop-blur-sm border border-gold-400/20 p-7 sm:p-9">
              <div className="flex items-start gap-4">
                <div className="h-10 w-10 shrink-0 rounded-full border border-gold-400/40 flex items-center justify-center">
                  <Heart className="h-4 w-4 text-gold-300" />
                </div>
                <div>
                  <p className="text-eyebrow">Cartão personalizado</p>
                  <h3 className="font-display text-2xl sm:text-3xl text-cream mt-2">
                    Uma mensagem que eterniza
                  </h3>
                  <p className="body-elegant text-sm mt-3">
                    Cada peça vem acompanhada de um cartão com mensagem
                    personalizada, escrito à moda das grandes joalherias —
                    afetivo, atemporal, seu.
                  </p>
                </div>
              </div>
              <div className="absolute bottom-3 left-3 h-6 w-6 border-b border-l border-gold-400/50" />
            </FadeIn>
          </div>
        </div>

        <FadeIn delay={0.4} className="mt-20 flex justify-center">
          <div className="inline-flex items-center gap-3 text-cream/60">
            <Sparkles className="h-4 w-4 text-gold-400" />
            <p className="font-script text-2xl sm:text-3xl text-gold-200">
              Porque cada gesto merece ser tão bonito quanto a joia.
            </p>
            <Sparkles className="h-4 w-4 text-gold-400" />
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
