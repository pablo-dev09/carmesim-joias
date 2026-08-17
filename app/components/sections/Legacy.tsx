"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Quote, ScrollText, Sparkles } from "lucide-react";
import { FadeIn } from "../ui/FadeIn";

const timeline = [
  { word: "Tradição", note: "saberes transmitidos ao longo de gerações" },
  { word: "Cuidado", note: "mãos que criam, consertam e transformam" },
  { word: "História", note: "memorabilia que preserva a trajetória" },
  { word: "Legado", note: "uma herança que se renova a cada peça" },
];

export function Legacy() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const imgY = useTransform(scrollYProgress, [0, 1], [60, -60]);

  return (
    <section
      ref={ref}
      id="legado"
      className="relative py-24 sm:py-32 lg:py-40 overflow-hidden"
    >
      {/* fundo escuro com textura */}
      <div className="absolute inset-0 -z-10 bg-[#1a0907]" />
      <div className="absolute inset-0 -z-10 bg-noise opacity-[0.06] mix-blend-overlay" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[500px] w-[500px] rounded-full bg-carmesim-900/30 blur-[150px] -z-10" />

      <div className="container-carmesim">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          {/* imagem editorial */}
          <div className="lg:col-span-7 relative">
            <FadeIn y={50} className="relative">
              <motion.div style={{ y: imgY }} className="relative">
                <div className="relative aspect-[4/5] sm:aspect-[5/6] overflow-hidden">
                  <Image
                    src="/images/legacy.jpg"
                    alt="Quadro com a história da Carmesim e objetos que preservam o legado da família"
                    fill
                    sizes="(min-width: 1024px) 58vw, 100vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1a0907]/50 via-transparent to-transparent" />
                </div>
              </motion.div>

              {/* molduras duplas */}
              <div className="absolute -inset-2 -z-10 border border-gold-400/20" />
              <div className="absolute -inset-5 -z-20 border border-gold-400/10" />

              {/* corner accents */}
              <div className="absolute -top-1 -left-1 w-8 h-8 border-t border-l border-gold-400/60" />
              <div className="absolute -bottom-1 -right-1 w-8 h-8 border-b border-r border-gold-400/60" />
            </FadeIn>

            {/* legenda editorial */}
            <FadeIn delay={0.4} className="mt-6 flex items-center gap-3">
              <div className="h-px w-12 bg-gold-400/60" />
              <p className="text-[10px] uppercase tracking-widest text-gold-300">
                Acervo Carmesim — peças, ferramentas, rascunhos e memórias
              </p>
            </FadeIn>
          </div>

          {/* texto */}
          <div className="lg:col-span-5">
            <FadeIn>
              <p className="text-eyebrow">História & Legado</p>
            </FadeIn>
            <FadeIn delay={0.1}>
              <h2 className="heading-section mt-4 text-balance">
                Antes de ser joalheria, uma{" "}
                <span className="italic text-gold-300">história de mãos</span> que
                criaram, consertaram e transformaram.
              </h2>
            </FadeIn>
            <FadeIn delay={0.2}>
              <div className="divider-gold mt-6 !ml-0" />
            </FadeIn>

            <FadeIn delay={0.3}>
              <div className="relative mt-7 pl-6 border-l border-gold-400/30">
                <Quote className="absolute -left-3 -top-1 h-5 w-5 text-gold-400 fill-gold-400/20" />
                <p className="body-elegant italic">
                  A Carmesim nasceu de um legado construído ao longo de gerações.
                  Neste acervo estão algumas das lembranças que contam essa
                  trajetória: de uma família que dedicou a vida ao universo do
                  relógio, da joalheria e do detalhe.
                </p>
              </div>
            </FadeIn>

            <FadeIn delay={0.4}>
              <p className="body-elegant mt-6">
                Cada detalhe carrega a herança daqueles que vieram antes de nós, o
                amor pelo trabalho que continua sendo realizado hoje — em cada
                joia, em cada gesto, em cada história que você nos confia.
              </p>
            </FadeIn>

            <FadeIn delay={0.5}>
              <div className="mt-10 grid grid-cols-2 gap-x-6 gap-y-7">
                {timeline.map((item) => (
                  <div key={item.word}>
                    <div className="flex items-center gap-2">
                      <Sparkles className="h-3.5 w-3.5 text-gold-400" />
                      <p className="font-display text-xl text-gold-300">
                        {item.word}
                      </p>
                    </div>
                    <p className="text-xs text-cream/60 mt-1.5 leading-relaxed">
                      {item.note}
                    </p>
                  </div>
                ))}
              </div>
            </FadeIn>

            <FadeIn delay={0.6}>
              <div className="mt-10 inline-flex items-center gap-2 text-cream/70">
                <ScrollText className="h-4 w-4 text-gold-400" />
                <p className="font-script text-2xl text-gold-200 leading-none">
                  Mais que joias, preservamos histórias.
                </p>
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}
