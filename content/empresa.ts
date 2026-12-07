export const FOUNDING_YEAR = 1992;

export function getAnosMercado(): number {
  return new Date().getFullYear() - FOUNDING_YEAR;
}

export const EMPRESA = {
  nome: "Zanella Seguros",
  // TODO: confirmar razão social e CNPJ com a Zanella
  razaoSocial: "Zanella Seguros",
  // TODO: confirmar número SUSEP com a Zanella, se voltar a exibir
  susep: "",
  anoFundacao: FOUNDING_YEAR,
  get anosMercado(): number {
    return getAnosMercado();
  },
  cidadeSede: "Itajaí/SC",
  regiaoAtuacao:
    "Itajaí, Balneário Camboriú, Itapema, toda Santa Catarina e atendimento em todo o Brasil",
  redeParceira: "Lojacorr Seguros",
  anoLojacorr: 2010,
  telefone: "(47) 3348-4358",
  telefoneHref: "tel:+554733484358",
  whatsappDisplay: "(47) 99983-8315",
  whatsappNumero: "5547999838315",
  email: "zanellaseguros@zanellaseguros.com",
  endereco: {
    logradouro: "Av. Getúlio Vargas, 193, Sala 07",
    bairro: "Vila Operária",
    cidade: "Itajaí",
    estado: "SC",
    cep: "88303-220",
    completo:
      "Av. Getúlio Vargas, 193, Sala 07, Vila Operária, Itajaí/SC, CEP 88303-220",
    mapsEmbedUrl:
      "https://maps.google.com/maps?hl=pt-BR&q=Av.+Get%C3%BAlio+Vargas,+193,+Vila+Oper%C3%A1ria,+Itaja%C3%AD+-+SC,+88303-220+(Zanella+Seguros)&t=m&z=17&ie=UTF8&iwloc=B&output=embed",
    mapsLink:
      "https://www.google.com/maps/search/?api=1&query=Zanella+Seguros,+Av.+Get%C3%BAlio+Vargas,+193,+Sala+07,+Vila+Oper%C3%A1ria,+Itaja%C3%AD,+SC,+88303-220",
  },
  horarioAtendimento:
    "Segunda a sexta-feira, das 08:00 às 18:00 (sábado e domingo: fechado)",
  horarioResumo: "Segunda a sexta-feira: 08:00 às 18:00",
  horarioFimDeSemana: "Sábado e domingo: fechado",
  horarioSchema: "Mo-Fr 08:00-18:00",
  redes: {
    instagram: "https://www.instagram.com/zanellaseguros",
    instagramLabel: "@zanellaseguros",
    facebook: "https://www.facebook.com/zanellaseguross",
    blogAntigo: "https://zanellaseguros.blogspot.com",
  },
  siteUrl: "https://www.zanellaseguros.com",
  frasesMarca: {
    heroEtiqueta: "Corretora de seguros em Itajaí desde 1992",
    heroTitulo: "Proteger não é pensar no pior. É cuidar do que importa.",
    heroApoio:
      "Cuidamos da sua casa, dos seus negócios e das pessoas que você ama.",
    fraseOuvir: "Antes de falar sobre seguros, a gente prefere ouvir você.",
    fraseFuturo:
      "Não podemos prever o futuro, mas te ajudamos a se preparar para ele.",
  },
  missao:
    "Oferecer as melhores soluções em seguros, com confiança, proteção e tranquilidade.",
  visao:
    "Ser reconhecida como a melhor opção em seguros, com profissionais qualificados e excelência no atendimento.",
  valores: [
    {
      titulo: "Ética",
      descricao:
        "Relações conduzidas com respeito, responsabilidade e compromisso em cada orientação.",
    },
    {
      titulo: "Transparência",
      descricao:
        "Explicamos coberturas, limites e condições de forma clara, sem letras miúdas no discurso.",
    },
    {
      titulo: "Confiabilidade",
      descricao:
        "Uma história construída desde 1992 em Itajaí, baseada em presença contínua e palavra cumprida.",
    },
    {
      titulo: "Espírito de equipe",
      descricao:
        "Trabalho próximo entre família, equipe e como Corretora Parceira da Lojacorr Seguros para encontrar o caminho mais adequado.",
    },
    {
      titulo: "Satisfação do cliente",
      descricao:
        "O atendimento não termina quando a apólice é emitida. Seguimos juntos ao longo de toda a vigência.",
    },
  ],
  linhaDoTempo: [
    {
      ano: "1992",
      titulo: "Fundação em Itajaí",
      descricao:
        "A Zanella Seguros inicia sua história em Itajaí/SC, construindo relacionamentos próximos com famílias e empresas do litoral catarinense.",
    },
    {
      ano: "2010",
      titulo: "Torna-se Corretora Parceira da Lojacorr Seguros",
      descricao:
        "A corretora passa a atuar como Corretora Parceira da Lojacorr Seguros, ampliando o portfólio para todos os tipos de seguros e consórcios com as principais seguradoras do país.",
    },
    {
      ano: "2011",
      titulo: "Segunda geração na corretagem",
      descricao:
        "Amanda Zanella passa a atuar como corretora, iniciando jovem na empresa tendo o pai, Valcir Zanella, como mentor.",
    },
  ],
  // TODO: confirmar com a Zanella se algum nome também precisa sair.
  corretores: [
    {
      nome: "Valcir Zanella",
      cargo: "Corretor de Seguros",
      frase:
        "Mais do que apresentar uma apólice, nosso papel é ouvir com atenção para proteger o que cada pessoa construiu.",
    },
    {
      nome: "Amanda Zanella",
      cargo: "Corretora de Seguros (atua desde 2011)",
      frase:
        "Cresci acompanhando o cuidado do meu pai com cada cliente e trago esse mesmo olhar próximo para os novos desafios de proteção.",
    },
  ],
  seguradorasParceiras: [
    {
      nome: "HDI",
      logo: "/seguradoras/hdi.png",
      width: 662,
      height: 422,
    },
    {
      nome: "Yelum",
      logo: "/seguradoras/yelum.svg",
      width: 1000,
      height: 393,
    },
    {
      nome: "Porto Seguro",
      logo: "/seguradoras/porto-seguro.svg",
      width: 138,
      height: 32,
    },
    {
      nome: "Tokio Marine",
      logo: "/seguradoras/tokio-marine.png",
      width: 760,
      height: 620,
    },
    {
      nome: "Bradesco Seguros",
      logo: "/seguradoras/bradesco-seguros.svg",
      width: 500,
      height: 80,
    },
    {
      nome: "Allianz",
      logo: "/seguradoras/allianz.svg",
      width: 400,
      height: 99,
    },
    {
      nome: "Mapfre",
      logo: "/seguradoras/mapfre.svg",
      width: 400,
      height: 200,
    },
    {
      nome: "Zurich",
      logo: "/seguradoras/zurich.svg",
      width: 604,
      height: 143,
    },
  ],
  // TODO: inserir depoimentos reais com nome/autorização da Zanella e reativar SHOW_TESTIMONIALS
  depoimentosPlaceholders: [] as ReadonlyArray<{
    id: string;
    texto: string;
    autor: string;
    contexto: string;
  }>,
} as const;

export function buildWhatsAppUrl(message?: string): string {
  const defaultMsg =
    "Olá! Vim pelo site da Zanella Seguros e gostaria de conversar com um corretor.";
  const text = encodeURIComponent(message ?? defaultMsg);
  return `https://wa.me/${EMPRESA.whatsappNumero}?text=${text}`;
}
