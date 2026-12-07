import React from "react";
import Image from "next/image";
import { EMPRESA } from "@/content/empresa";
import { RevealOnScroll } from "@/components/RevealOnScroll";

interface SeguradorasSectionProps {
  variant?: "cream" | "white";
}

export function SeguradorasSection({
  variant = "cream",
}: SeguradorasSectionProps) {
  return (
    <section
      aria-labelledby="seguradoras-heading"
      className={variant === "cream" ? "bg-creme py-14 sm:py-16" : "bg-branco py-14 sm:py-16"}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-semibold tracking-widest text-verde-profundo uppercase">
              Independência com força de rede
            </span>
            <h2
              id="seguradoras-heading"
              className="mt-2 text-2xl font-bold tracking-tight text-verde-profundo sm:text-3xl"
            >
              Principais seguradoras parceiras
            </h2>
          </div>
        </RevealOnScroll>

        <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
          {EMPRESA.seguradorasParceiras.map((seg, index) => (
            <RevealOnScroll key={seg.nome} delayMs={index * 50}>
              <div className="group flex h-24 items-center justify-center rounded-xl border border-borda-sutil bg-branco px-6 py-4 transition-all duration-300 hover:border-verde-profundo/30 hover:shadow-xs sm:h-28">
                <Image
                  src={seg.logo}
                  alt={seg.nome}
                  width={seg.width}
                  height={seg.height}
                  unoptimized={seg.logo.endsWith(".svg")}
                  className="max-h-10 w-auto max-w-[145px] object-contain opacity-75 grayscale transition-all duration-300 group-hover:opacity-100 group-hover:grayscale-0 sm:max-h-12 sm:max-w-[170px]"
                />
              </div>
            </RevealOnScroll>
          ))}
        </div>

        <p className="mt-6 text-center text-xs text-texto-suave">
          E outras seguradoras parceiras da {EMPRESA.redeParceira}.
        </p>
      </div>
    </section>
  );
}
