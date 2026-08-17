"use client";

import { FadeIn } from "./FadeIn";
import { ReactNode } from "react";

type SectionHeaderProps = {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "center" | "left";
  className?: string;
};

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "center",
  className,
}: SectionHeaderProps) {
  const alignment =
    align === "center" ? "text-center mx-auto" : "text-left";

  return (
    <div className={`max-w-3xl ${alignment} ${className ?? ""}`}>
      {eyebrow && (
        <FadeIn>
          <p className="text-eyebrow mb-4">{eyebrow}</p>
        </FadeIn>
      )}
      <FadeIn delay={0.1}>
        <h2 className="heading-section text-balance">{title}</h2>
      </FadeIn>
      {description && (
        <FadeIn delay={0.2}>
          <p className="body-elegant mt-5 text-balance">{description}</p>
        </FadeIn>
      )}
      <FadeIn delay={0.3}>
        <div className="divider-gold mt-6" />
      </FadeIn>
    </div>
  );
}
