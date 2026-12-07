import React from "react";
import { SectionWaves } from "@/components/SectionWaves";

interface CorretorCardProps {
  nome: string;
  cargo: string;
  frase: string;
  tone?: "white" | "cream";
}

export function CorretorCard({
  nome,
  cargo,
  frase,
  tone = "cream",
}: CorretorCardProps) {
  return (
    <article
      className={`relative overflow-hidden rounded-2xl border border-borda-sutil p-6 sm:p-8 ${
        tone === "white" ? "bg-branco" : "bg-creme-suave"
      }`}
    >
      <div className="relative z-10 max-w-2xl">
        <div className="mb-3 h-1 w-10 rounded-full bg-dourado-areia" />
        <h3 className="text-xl font-bold text-verde-profundo">{nome}</h3>
        <p className="mt-1 text-xs font-semibold tracking-wider text-texto-suave uppercase">
          {cargo}
        </p>
        <blockquote className="mt-4 text-sm leading-relaxed italic text-verde-profundo sm:text-base">
          &ldquo;{frase}&rdquo;
        </blockquote>
      </div>
      <SectionWaves
        variant="gold"
        position="backdrop"
        className="pointer-events-none absolute -right-8 -bottom-6 h-28 w-44 opacity-25"
      />
    </article>
  );
}
