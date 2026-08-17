"use client";

import { Gem, Award, HandHeart, Sparkle } from "lucide-react";
import { FadeIn } from "../ui/FadeIn";
import { SectionHeader } from "../ui/SectionHeader";

const items = [
  {
    icon: Gem,
    title: "Curadoria",
    description:
      "Peças escolhidas com atenção aos detalhes, materiais e acabamentos — uma a uma.",
  },
  {
    icon: Award,
    title: "Qualidade",
    description:
      "Semijoias pensadas para acompanhar momentos especiais, com banho e cravação criteriosos.",
  },
  {
    icon: HandHeart,
    title: "Experiência",
    description:
      "Um atendimento próximo, personalizado e cuidadoso — porque cada história é única.",
  },
  {
    icon: Sparkle,
    title: "Significado",
    description:
      "Joias que fazem parte de histórias — começam em uma família e chegam à sua.",
  },
];

export function Differentials() {
  return (
    <section
      id="diferenciais"
      className="relative py-24 sm:py-32 lg:py-40 overflow-hidden"
    >
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#1f0a08] via-wine-deep to-[#1f0a08]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[600px] w-[600px] rounded-full bg-carmesim-700/15 blur-[180px] -z-10" />

      <div className="container-carmesim">
        <SectionHeader
          eyebrow="Nossos diferenciais"
          title={
            <>
              Quatro pilares que sustentam cada{" "}
              <span className="italic text-gold-300">joia Carmesim</span>.
            </>
          }
        />

        <div className="mt-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {items.map((item, i) => (
            <FadeIn key={item.title} delay={i * 0.1} y={30}>
              <div className="group relative h-full bg-wine-deep/60 backdrop-blur-sm border border-gold-400/15 p-8 transition-all duration-500 hover:border-gold-400/40 hover:bg-wine-deep/90">
                {/* número sutil */}
                <p className="absolute top-4 right-5 font-display text-5xl text-gold-400/10 group-hover:text-gold-400/25 transition-colors">
                  0{i + 1}
                </p>

                {/* ícone em moldura */}
                <div className="relative h-14 w-14 mb-6">
                  <div className="absolute inset-0 border border-gold-400/40 rotate-45" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <item.icon className="h-5 w-5 text-gold-300" />
                  </div>
                </div>

                <h3 className="font-display text-2xl text-cream mb-3">
                  {item.title}
                </h3>
                <p className="text-sm text-cream/65 leading-relaxed">
                  {item.description}
                </p>

                {/* linha inferior dourada no hover */}
                <div className="absolute bottom-0 left-0 h-px w-0 bg-gradient-to-r from-gold-400 to-transparent group-hover:w-full transition-all duration-700" />
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
