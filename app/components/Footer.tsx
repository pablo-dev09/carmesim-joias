"use client";

import Image from "next/image";
import { Instagram, MessageCircle, MapPin } from "lucide-react";

const links = {
  navegar: [
    { label: "Início", href: "#hero" },
    { label: "Sobre", href: "#sobre" },
    { label: "História", href: "#legado" },
    { label: "Coleção", href: "#produtos" },
  ],
  contato: [
    {
      label: "WhatsApp",
      href: "https://wa.me/5521992472633",
      icon: MessageCircle,
    },
    {
      label: "Instagram",
      href: "https://instagram.com/carmesimjoias",
      icon: Instagram,
    },
  ],
};

export function Footer() {
  return (
    <footer className="relative border-t border-gold-400/15 bg-[#120605]">
      <div className="absolute inset-0 -z-10 bg-noise opacity-[0.04] mix-blend-overlay" />

      <div className="container-carmesim py-16 sm:py-20">
        <div className="grid lg:grid-cols-12 gap-12">
          {/* marca */}
          <div className="lg:col-span-5">
            <a href="#hero" className="inline-flex items-center gap-4">
              <div className="relative h-14 w-14 overflow-hidden rounded-full border border-gold-400/40">
                <Image
                  src="/images/logo.jpg"
                  alt="Carmesim Joias"
                  fill
                  className="object-cover"
                />
              </div>
              <div>
                <p className="font-display text-2xl text-cream leading-none">
                  Carmesim
                </p>
                <p className="text-[10px] uppercase tracking-widest text-gold-400 mt-1.5">
                  Joias
                </p>
              </div>
            </a>

            <p className="body-elegant text-sm mt-6 max-w-md">
              Semijoias escolhidas para transformar momentos especiais em
              memórias que permanecem. Curadoria, qualidade e significado em
              cada peça.
            </p>

            <p className="font-script text-2xl text-gold-200 mt-6">
              Detalhes que eternizam momentos.
            </p>
          </div>

          {/* navegação */}
          <div className="lg:col-span-3">
            <p className="text-eyebrow mb-5">Navegar</p>
            <ul className="space-y-3">
              {links.navegar.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-sm text-cream/70 hover:text-gold-300 transition-colors"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* contato */}
          <div className="lg:col-span-4">
            <p className="text-eyebrow mb-5">Contato</p>
            <ul className="space-y-3">
              {links.contato.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 text-sm text-cream/70 hover:text-gold-300 transition-colors"
                  >
                    <l.icon className="h-4 w-4" />
                    {l.label}
                  </a>
                </li>
              ))}
              <li className="inline-flex items-center gap-2.5 text-sm text-cream/70">
                <MapPin className="h-4 w-4" />
                Atendimento com hora marcada
              </li>
              <li className="inline-flex items-center gap-2.5 text-sm text-cream/70">
                <Instagram className="h-4 w-4" />
                @carmesimjoias
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-gold-400/10 flex flex-col sm:flex-row gap-3 items-center justify-between">
          <p className="text-xs text-cream/50">
            © {new Date().getFullYear()} Carmesim Joias. Todos os direitos
            reservados.
          </p>
          <p className="text-xs text-cream/40 italic">
            Feito com cuidado, em cada detalhe.
          </p>
        </div>
      </div>
    </footer>
  );
}
