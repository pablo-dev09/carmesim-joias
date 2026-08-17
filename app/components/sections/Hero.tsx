"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowRight, MessageCircle, Sparkles } from "lucide-react";
import { FadeIn } from "../ui/FadeIn";

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      ref={ref}
      id="hero"
      className="relative isolate min-h-[100svh] w-full overflow-hidden"
    >
      {/* vídeo de fundo */}
      <motion.div style={{ y }} className="absolute inset-0 -z-20">
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          poster="/images/rings.jpg"
          className="h-full w-full object-cover scale-110 animate-slow-zoom"
        >
          <source src="/video/hero.mp4" type="video/mp4" />
        </video>
      </motion.div>

      {/* overlays cinematográficos */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-wine-dark/80 via-wine-dark/65 to-wine-dark" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,_transparent_0%,_rgba(31,8,7,0.85)_75%)]" />
      <div className="absolute inset-0 -z-10 bg-noise opacity-[0.04] mix-blend-overlay" />

      {/* gradiente bordô lateral (calor visual) */}
      <div className="absolute inset-y-0 left-0 -z-10 w-1/2 bg-gradient-to-r from-carmesim-900/40 to-transparent" />

      <motion.div
        style={{ opacity }}
        className="container-carmesim relative flex min-h-[100svh] flex-col justify-center pt-24 pb-20"
      >
        <div className="max-w-3xl">
          <FadeIn>
            <div className="inline-flex items-center gap-2 rounded-full border border-gold-400/30 bg-wine-deep/40 backdrop-blur-sm px-4 py-1.5">
              <Sparkles className="h-3.5 w-3.5 text-gold-400" />
              <span className="text-[11px] uppercase tracking-widest text-gold-200">
                Semijoias com significado
              </span>
            </div>
          </FadeIn>

          <FadeIn delay={0.15} y={36}>
            <h1 className="heading-display mt-7 text-balance">
              <span className="block text-cream">Detalhes que</span>
              <span className="block italic font-display text-gold-300 gold-glow">
                eternizam momentos.
              </span>
            </h1>
          </FadeIn>

          <FadeIn delay={0.3}>
            <p className="body-elegant mt-6 max-w-xl text-balance">
              Semijoias escolhidas para transformar momentos especiais em memórias
              que permanecem. Cada peça é curada com o cuidado que a sua história
              merece.
            </p>
          </FadeIn>

          <FadeIn delay={0.45}>
            <div className="mt-10 flex flex-col sm:flex-row gap-3 sm:gap-4">
              <a href="#produtos" className="btn-primary group">
                Conheça nossas joias
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
              <a href="#contato" className="btn-ghost group">
                <MessageCircle className="h-4 w-4" />
                Fale conosco
              </a>
            </div>
          </FadeIn>

          <FadeIn delay={0.6}>
            <div className="mt-14 flex items-center gap-8 text-cream/60">
              <div>
                <p className="font-display text-3xl text-gold-300">+10</p>
                <p className="text-[10px] uppercase tracking-widest mt-1">
                  Anos de história
                </p>
              </div>
              <div className="h-10 w-px bg-gold-400/30" />
              <div>
                <p className="font-display text-3xl text-gold-300">100%</p>
                <p className="text-[10px] uppercase tracking-widest mt-1">
                  Curadoria artesanal
                </p>
              </div>
            </div>
          </FadeIn>
        </div>
      </motion.div>

      {/* indicador de scroll */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 hidden md:flex flex-col items-center gap-2"
      >
        <span className="text-[10px] uppercase tracking-widest text-cream/50">
          Role para descobrir
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="h-10 w-px bg-gradient-to-b from-gold-400 to-transparent"
        />
      </motion.div>
    </section>
  );
}
