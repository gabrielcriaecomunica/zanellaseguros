import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  Anchor,
  ArrowLeft,
  ArrowRight,
  Building2,
  Car,
  CheckCircle2,
  Church,
  Compass,
  Globe,
  Home,
  Landmark,
  MessageCircle,
  Sofa,
  Truck,
  Wrench,
} from "lucide-react";
import { buildWhatsAppUrl } from "@/content/empresa";
import { SectionWaves } from "@/components/SectionWaves";
import { FAQ } from "@/components/FAQ";
import { CTASection } from "@/components/CTASection";

export const metadata: Metadata = {
  title: "Consórcios e Financiamentos",
  description:
    "Cartas de crédito para imóveis, veículos, pesados, náutico e serviços com histórico de contemplação rápida, além de comparação entre financiamentos. Atendimento consultivo da Zanella Seguros em Itajaí, Santa Catarina e todo o Brasil.",
};

const WHATSAPP_CONSORCIO =
  "Olá! Vim pelo site e quero conversar sobre consórcio ou financiamento.";

const MODALIDADES_CONSORCIO = [
  {
    titulo: "Imóveis",
    subtitulo: "Compra, construção ou reforma",
    icon: Home,
  },
  {
    titulo: "Automóveis e motos",
    subtitulo: "Carros novos, seminovos e motocicletas",
    icon: Car,
  },
  {
    titulo: "Pesados",
    subtitulo: "Caminhões, máquinas e equipamentos",
    icon: Truck,
  },
  {
    titulo: "Náutico",
    subtitulo: "Lanchas, veleiros e jet skis",
    icon: Anchor,
  },
  {
    titulo: "Serviços",
    subtitulo: "Projetos, reformas e serviços especializados",
    icon: Wrench,
  },
];

const PARA_QUEM_CONSORCIO = [
  {
    titulo: "Compra, construção ou reforma de imóvel",
    descricao:
      "Famílias e investidores que desejam adquirir, construir ou reformar imóveis residenciais ou comerciais de forma planejada.",
    icon: Home,
  },
  {
    titulo: "Troca de veículo ou compra de embarcação",
    descricao:
      "Quem busca renovar automóvel, moto ou adquirir lancha, veleiro ou jet ski sem arcar com juros bancários.",
    icon: Anchor,
  },
  {
    titulo: "Empresas, frotas, galpões e máquinas",
    descricao:
      "Negócios que planejam ampliação de estrutura física, equipamentos industriais e renovação de frota.",
    icon: Truck,
  },
  {
    titulo: "Consórcio para condomínios",
    descricao:
      "Alternativa organizada para viabilizar obras, equipamentos e melhorias nas áreas comuns sem sobrecarga imediata aos moradores.",
    icon: Building2,
  },
  {
    titulo: "Consórcio para igrejas e instituições",
    descricao:
      "Planejamento patrimonial para aquisição, construção ou ampliação de templos, sedes e espaços comunitários.",
    icon: Church,
  },
  {
    titulo: "Imóvel no exterior",
    descricao:
      "Uso estratégico da carta de crédito para objetivos patrimoniais e aquisições fora do país, conforme regras e critérios da administradora.",
    icon: Globe,
  },
  {
    titulo: "Móveis planejados",
    descricao:
      "Viabilização de marcenaria e móveis planejados para residências ou escritórios por meio de consórcio de serviços.",
    icon: Sofa,
  },
];

const FAQS_CONSORCIO = [
  {
    pergunta: "Como escolher entre consórcio e financiamento?",
    resposta:
      "Se você pode planejar a conquista no médio prazo e quer fugir dos juros bancários, o consórcio costuma oferecer economia significativa. Se precisa receber o bem imediatamente, avaliamos as melhores linhas de financiamento com você.",
  },
  {
    pergunta: "Como funciona a contemplação em até 4 meses?",
    resposta:
      "Trabalhamos com cartas e grupos que possuem histórico de contemplação rápida em até 4 meses, por meio de sorteio ou estratégias de lance. Como a contemplação depende das regras do grupo e da administradora, apresentamos os números com total transparência na consulta.",
  },
  {
    pergunta: "Condomínios, igrejas e empresas podem contratar consórcio?",
    resposta:
      "Sim. Pessoas jurídicas, condomínios e instituições religiosas têm acesso a grupos de imóveis, pesados e serviços conforme as regras da administradora.",
  },
  {
    pergunta: "Posso usar a carta de crédito em qualquer cidade do Brasil?",
    resposta:
      "Sim. Embora nossa sede fique em Itajaí/SC, atendemos todo o território nacional e a carta contemplada pode ser utilizada conforme os critérios de faturamento ou registro de cada administradora.",
  },
];

export default function ConsorciosPage() {
  return (
    <>
      <section className="relative flex min-h-[480px] items-center overflow-hidden bg-verde-escuro py-16 text-branco sm:min-h-[540px] sm:py-24">
        <Image
          src="/images/seguros/consorcios.jpg"
          alt="Casal brasileiro planejando conquistas à mesa com caderno e café"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[70%_center] sm:object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-verde-escuro/60 sm:bg-transparent sm:bg-gradient-to-r sm:from-verde-escuro/95 sm:via-verde-profundo/82 sm:to-verde-profundo/25"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-verde-escuro/75 via-transparent to-verde-escuro/35 sm:hidden"
        />

        <SectionWaves
          variant="gold"
          position="hero"
          className="absolute inset-x-0 bottom-0 z-10 h-44 opacity-85 sm:h-48"
        />

        <div className="relative z-20 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-dourado-areia uppercase hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Início</span>
          </Link>

          <div className="mt-6 max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-dourado-areia/45 bg-verde-escuro/70 px-4 py-1.5 text-xs font-semibold tracking-wider text-dourado-areia uppercase backdrop-blur-xs">
              <Compass className="h-4 w-4 text-dourado-areia" aria-hidden="true" />
              <span>Planejamento e conquistas</span>
            </span>

            <h1 className="mt-5 text-4xl font-bold tracking-tight text-branco sm:text-5xl">
              Consórcios e Financiamentos
            </h1>

            <p className="mt-4 max-w-2xl text-lg font-light italic text-creme">
              Quer conquistar um bem? A gente analisa o seu momento para mostrar
              se o melhor caminho é planejar sem juros pelo consórcio ou
              acelerar a compra pelo financiamento.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={buildWhatsAppUrl(WHATSAPP_CONSORCIO)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-dourado-areia px-6 py-3.5 text-sm font-bold text-verde-escuro shadow-sm transition-colors hover:bg-creme"
              >
                <MessageCircle className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                <span>Falar com um especialista</span>
              </a>
              <a
                href="#financiamentos"
                className="inline-flex items-center gap-2 rounded-lg border border-dourado-areia/65 bg-verde-escuro/55 px-6 py-3.5 text-sm font-semibold text-branco backdrop-blur-xs transition-colors hover:bg-verde-profundo"
              >
                <span>Ver financiamentos</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* CONSÓRCIOS + MODALIDADES + CONTEMPLAÇÃO */}
      <section className="bg-branco py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="text-xs font-semibold tracking-widest text-verde-profundo uppercase">
              Cartas de crédito
            </span>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-verde-profundo sm:text-4xl">
              Consórcios
            </h2>
            <p className="mt-3 text-base leading-relaxed text-texto-suave sm:text-lg">
              Cartas de crédito com orientação consultiva sobre grupos, prazos e
              lances, nestas modalidades:
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {MODALIDADES_CONSORCIO.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.titulo}
                  className="flex flex-col rounded-xl border border-borda-sutil bg-creme-suave p-6"
                >
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-borda-sutil bg-creme text-verde-profundo">
                    <Icon className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 text-lg font-bold text-verde-profundo">
                    {item.titulo}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-texto-suave">
                    {item.subtitulo}
                  </p>
                </article>
              );
            })}
          </div>

          {/* TODO: a Zanella vai confirmar o texto com a administradora. */}
          <div className="mt-8 rounded-2xl border border-dourado-areia/50 bg-creme p-6 sm:p-8">
            <p className="text-xs font-bold tracking-widest text-verde-profundo uppercase">
              Contemplação e grupos selecionados
            </p>
            <p className="mt-2 text-base font-medium leading-relaxed text-verde-profundo sm:text-lg">
              Temos cartas e grupos com histórico de contemplação rápida, em até
              4 meses de contrato. Consulte condições.
            </p>
          </div>
        </div>
      </section>

      {/* PARA QUEM FAZ SENTIDO */}
      <section className="bg-creme py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold tracking-widest text-verde-profundo uppercase">
              Aplicações práticas
            </span>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-verde-profundo sm:text-4xl">
              Para quem faz sentido
            </h2>
            <p className="mt-3 text-base text-texto-suave">
              Além dos objetivos pessoais e empresariais tradicionais, o
              consórcio atende demandas específicas de planejamento patrimonial.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {PARA_QUEM_CONSORCIO.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.titulo}
                  className="flex flex-col rounded-xl border border-borda-sutil bg-branco p-6"
                >
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-creme text-verde-profundo">
                      <Icon className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
                    </span>
                    <h3 className="text-base font-bold text-verde-profundo">
                      {item.titulo}
                    </h3>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-texto-suave">
                    {item.descricao}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* FINANCIAMENTOS + COMPARATIVO */}
      <section id="financiamentos" className="scroll-mt-24 bg-branco py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest text-verde-profundo uppercase">
              <Landmark className="h-4 w-4" aria-hidden="true" />
              <span>Financiamentos</span>
            </span>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-verde-profundo sm:text-4xl">
              Consórcio ou financiamento: qual caminho atende o seu momento?
            </h2>
            {/* TODO: confirmar com a Zanella modalidades exatas de financiamento, instituições parceiras e atuação como correspondente bancário. */}
            <p className="mt-3 text-base leading-relaxed text-texto-suave">
              Comparamos as condições de diferentes instituições para encontrar a
              melhor opção para o seu momento.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            <article className="flex h-full flex-col justify-between rounded-2xl border border-borda-sutil bg-creme-suave p-7">
              <div>
                <span className="inline-block rounded-full bg-creme px-3 py-1 text-xs font-bold tracking-wider text-verde-profundo uppercase">
                  Planejamento sem juros
                </span>
                <h3 className="mt-4 text-2xl font-bold text-verde-profundo">
                  Consórcio
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-texto-suave sm:text-base">
                  Sem juros, ideal para quem pode planejar. Temos grupos com
                  histórico de contemplação rápida.
                </p>
                <ul className="mt-5 space-y-2.5 text-sm text-texto-suave">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-verde-profundo"
                      aria-hidden="true"
                    />
                    <span>Taxa de administração previsível, sem juros bancários</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-verde-profundo"
                      aria-hidden="true"
                    />
                    <span>Poder de negociação à vista após a contemplação</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-verde-profundo"
                      aria-hidden="true"
                    />
                    <span>Estratégias de lance analisadas antes da adesão</span>
                  </li>
                </ul>
              </div>
            </article>

            <article className="flex h-full flex-col justify-between rounded-2xl border border-borda-sutil bg-creme-suave p-7">
              <div>
                <span className="inline-block rounded-full bg-creme px-3 py-1 text-xs font-bold tracking-wider text-verde-profundo uppercase">
                  Aquisição imediata
                </span>
                <h3 className="mt-4 text-2xl font-bold text-verde-profundo">
                  Financiamento
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-texto-suave sm:text-base">
                  Para quem precisa do bem agora. Comparamos as condições de
                  diferentes instituições para encontrar a melhor opção para o
                  seu momento.
                </p>
                <ul className="mt-5 space-y-2.5 text-sm text-texto-suave">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-verde-profundo"
                      aria-hidden="true"
                    />
                    <span>Liberação voltada para compra e uso imediatos</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-verde-profundo"
                      aria-hidden="true"
                    />
                    <span>Análise de prazos, entrada e custo efetivo total</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-verde-profundo"
                      aria-hidden="true"
                    />
                    <span>Atendimento consultivo sem empurrar uma única instituição</span>
                  </li>
                </ul>
              </div>
            </article>
          </div>

          <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-2xl border border-verde-profundo/20 bg-verde-profundo p-7 text-branco sm:flex-row sm:items-center sm:p-8">
            <div className="max-w-2xl">
              <h3 className="text-xl font-bold text-branco sm:text-2xl">
                Não sabe qual faz mais sentido para você? A gente compara com
                você.
              </h3>
              <p className="mt-1.5 text-sm text-creme/90">
                Simulamos parcelas, prazos e cenários lado a lado pelo WhatsApp ou
                presencialmente em Itajaí.
              </p>
            </div>
            <a
              href={buildWhatsAppUrl(WHATSAPP_CONSORCIO)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-dourado-areia px-6 py-3.5 text-sm font-bold text-verde-escuro shadow-sm transition-colors hover:bg-creme"
            >
              <MessageCircle className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
              <span>Comparar opções no WhatsApp</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* DÚVIDAS FREQUENTES */}
      <section className="bg-creme-suave py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 text-center">
            <span className="text-xs font-semibold tracking-widest text-verde-profundo uppercase">
              Dúvidas frequentes
            </span>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-verde-profundo">
              Perguntas comuns sobre consórcios e financiamentos
            </h2>
          </div>

          <FAQ items={FAQS_CONSORCIO} />
        </div>
      </section>

      <CTASection
        title="Quer simular seu próximo objetivo com tranquilidade?"
        subtitle="Conversamos sobre prazo, parcela e estratégia para você decidir com segurança."
        whatsappMessage={WHATSAPP_CONSORCIO}
      />
    </>
  );
}
