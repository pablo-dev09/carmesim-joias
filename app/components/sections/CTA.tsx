"use client";

import { motion } from "framer-motion";
import { ArrowRight, MessageCircle, Instagram } from "lucide-react";
import { FadeIn } from "../ui/FadeIn";

export function CTA() {
  return (
    <section
      id="contato"
      className="relative py-28 sm:py-36 lg:py-48 overflow-hidden"
    >
      {/* fundo bordô profundo com camadas */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-carmesim-800 via-carmesim-700 to-carmesim-900" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_rgba(230,173,41,0.25),_transparent_60%)]" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_bottom_right,_rgba(61,17,13,0.6),_transparent_70%)]" />
      <div className="absolute inset-0 -z-10 bg-noise opacity-[0.04] mix-blend-overlay" />

      {/* ornamentos */}
      <div className="absolute top-10 left-10 w-20 h-20 border-t border-l border-gold-300/40 hidden md:block" />
      <div className="absolute top-10 right-10 w-20 h-20 border-t border-r border-gold-300/40 hidden md:block" />
      <div className="absolute bottom-10 left-10 w-20 h-20 border-b border-l border-gold-300/40 hidden md:block" />
      <div className="absolute bottom-10 right-10 w-20 h-20 border-b border-r border-gold-300/40 hidden md:block" />

      <div className="container-carmesim text-center">
        <FadeIn>
          <p className="text-eyebrow">Fale com a Carmesim</p>
        </FadeIn>

        <FadeIn delay={0.1}>
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-cream mt-5 text-balance leading-[1.05]">
            Encontre uma joia para o seu{" "}
            <span className="italic text-gold-200">próximo momento especial.</span>
          </h2>
        </FadeIn>

        <FadeIn delay={0.2}>
          <p className="body-elegant mt-7 max-w-2xl mx-auto text-balance">
            Fale com a Carmesim e descubra as peças que combinam com a sua
            história. Atendimento próximo, pessoal e cuidadoso.
          </p>
        </FadeIn>

        <FadeIn delay={0.3}>
          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://wa.me/5521992472633"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary group text-base"
            >
              <MessageCircle className="h-4 w-4" />
              Falar com a Carmesim
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="https://instagram.com/carmesimjoias"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost group"
            >
              <Instagram className="h-4 w-4" />
              Siga no Instagram
            </a>
          </div>
        </FadeIn>

        <FadeIn delay={0.5}>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1.2, delay: 0.6 }}
            className="font-script text-3xl sm:text-4xl text-gold-200 mt-16"
          >
            Detalhes que eternizam momentos.
          </motion.p>
        </FadeIn>
      </div>
    </section>
  );
}
