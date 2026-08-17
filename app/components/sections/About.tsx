"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { FadeIn } from "../ui/FadeIn";

export function About() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [80, -80]);

  return (
    <section
      ref={ref}
      id="sobre"
      className="relative py-24 sm:py-32 lg:py-40 overflow-hidden"
    >
      {/* vinheta bordô de fundo */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-wine-dark via-wine-deep to-wine-dark" />
      <div className="absolute -top-40 -right-40 h-96 w-96 rounded-full bg-carmesim-700/20 blur-[120px] -z-10" />
      <div className="absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-gold-700/10 blur-[120px] -z-10" />

      <div className="container-carmesim">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* imagem com parallax */}
          <div className="lg:col-span-6 relative order-2 lg:order-1">
            <FadeIn y={40} className="relative">
              <motion.div style={{ y }} className="relative">
                <div className="relative aspect-[4/5] overflow-hidden rounded-sm">
                  <Image
                    src="/images/owners.jpg"
                    alt="Os proprietários da Carmesim Joias em sua loja"
                    fill
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="object-cover"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-wine-dark/60 via-transparent to-transparent" />
                </div>

                {/* moldura dourada */}
                <div className="absolute -inset-3 -z-10 border border-gold-400/20 rounded-sm" />
                <div className="absolute -inset-6 -z-20 border border-gold-400/10 rounded-sm" />
              </motion.div>

              {/* badge de assinatura */}
              <FadeIn delay={0.4} y={0} className="absolute -bottom-6 -right-4 sm:-right-8 z-10">
                <div className="bg-wine-deep/95 backdrop-blur-sm border border-gold-400/40 px-5 py-4 shadow-2xl">
                  <p className="font-script text-2xl text-gold-300 leading-none">
                    Carmesim
                  </p>
                  <p className="text-[10px] uppercase tracking-widest text-cream/70 mt-1">
                    Joias
                  </p>
                </div>
              </FadeIn>
            </FadeIn>
          </div>

          {/* texto */}
          <div className="lg:col-span-6 order-1 lg:order-2">
            <FadeIn>
              <p className="text-eyebrow">Sobre a Carmesim</p>
            </FadeIn>
            <FadeIn delay={0.1}>
              <h2 className="heading-section mt-4 text-balance">
                Mais do que semijoias —{" "}
                <span className="italic text-gold-300">momentos</span>, histórias e
                sentimentos que merecem ser guardados.
              </h2>
            </FadeIn>
            <FadeIn delay={0.2}>
              <div className="divider-gold mt-6 !ml-0" />
            </FadeIn>
            <FadeIn delay={0.3}>
              <p className="body-elegant mt-7">
                Cada peça é escolhida com cuidado para acompanhar momentos
                especiais e fazer parte da história de quem a usa. Da escolha dos
                materiais ao acabamento, tudo é pensado para que a sua joia conte
                algo — sobre você, sobre quem ama, sobre o que está celebrando.
              </p>
            </FadeIn>
            <FadeIn delay={0.4}>
              <p className="body-elegant mt-4">
                Trabalhamos lado a lado com cada cliente, num atendimento próximo
                e afetivo, porque sabemos que por trás de cada joia existe uma
                história que merece ser bem cuidada.
              </p>
            </FadeIn>
            <FadeIn delay={0.5}>
              <div className="mt-10 grid grid-cols-2 gap-6 max-w-md">
                <div>
                  <p className="font-display text-3xl text-gold-300">Curadoria</p>
                  <p className="text-xs text-cream/60 mt-1 leading-relaxed">
                    Peças escolhidas uma a uma.
                  </p>
                </div>
                <div>
                  <p className="font-display text-3xl text-gold-300">Afeto</p>
                  <p className="text-xs text-cream/60 mt-1 leading-relaxed">
                    Atendimento próximo e humano.
                  </p>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}
