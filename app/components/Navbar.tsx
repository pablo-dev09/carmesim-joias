"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, MessageCircle } from "lucide-react";
import { cn } from "../lib/utils";

const navItems = [
  { label: "Início", href: "#hero" },
  { label: "Sobre", href: "#sobre" },
  { label: "História", href: "#legado" },
  { label: "Coleção", href: "#produtos" },
  { label: "Experiência", href: "#experiencia" },
  { label: "Diferenciais", href: "#diferenciais" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-500",
          scrolled
            ? "bg-wine-dark/80 backdrop-blur-md shadow-[0_4px_30px_rgba(0,0,0,0.4)] border-b border-gold-400/10"
            : "bg-transparent"
        )}
      >
        <div className="container-carmesim flex h-16 sm:h-20 items-center justify-between">
          <a href="#hero" className="group flex items-center gap-3">
            <div className="relative h-9 w-9 sm:h-10 sm:w-10 overflow-hidden rounded-full border border-gold-400/50 shadow-[0_0_20px_rgba(230,173,41,0.25)]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/logo.jpg"
                alt="Carmesim Joias"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
            </div>
            <div className="leading-tight">
              <p className="font-display text-base sm:text-lg text-cream tracking-wider">
                Carmesim
              </p>
              <p className="text-[9px] sm:text-[10px] uppercase tracking-widest text-gold-400">
                Joias
              </p>
            </div>
          </a>

          <nav className="hidden lg:flex items-center gap-8">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-[12px] uppercase tracking-widest text-cream/80 hover:text-gold-400 transition-colors duration-300"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-3">
            <a
              href="https://wa.me/5521992472633"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary !px-5 !py-2.5 !text-[11px]"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              Fale conosco
            </a>
          </div>

          <button
            onClick={() => setOpen((v) => !v)}
            className="lg:hidden text-cream p-2"
            aria-label="Abrir menu"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-x-0 top-16 z-40 lg:hidden bg-wine-dark/95 backdrop-blur-lg border-b border-gold-400/10"
          >
            <div className="container-carmesim py-6 flex flex-col gap-1">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block py-3 text-sm uppercase tracking-widest text-cream/80 hover:text-gold-400 border-b border-white/5"
                >
                  {item.label}
                </a>
              ))}
              <a
                href="https://wa.me/5521992472633"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary mt-4 w-full"
              >
                <MessageCircle className="h-4 w-4" />
                Fale conosco
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
