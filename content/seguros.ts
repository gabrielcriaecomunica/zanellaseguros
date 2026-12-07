export const SHOW_PETLOVE = false; // TODO: a Zanella vai confirmar com a Petlove.

export type PerfilSeguro =
  | "familia"
  | "empresa"
  | "mar"
  | "planejamento";

export type IconeModalidade =
  | "car"
  | "home"
  | "heart-handshake"
  | "heart-pulse"
  | "plane"
  | "bike"
  | "smartphone"
  | "paw-print"
  | "building-2"
  | "building"
  | "briefcase"
  | "shield-check"
  | "file-check-2"
  | "users"
  | "calendar-check"
  | "anchor"
  | "compass";

export interface PerguntaFrequente {
  pergunta: string;
  resposta: string;
}

export interface ModalidadeSeguro {
  slug: string;
  nome: string;
  nomeCurto: string;
  perfil: PerfilSeguro;
  perfilLabel: string;
  icone: IconeModalidade;
  resumoCard: string;
  aberturaCotidiano: string;
  subtitulo: string;
  paraQuem: string[];
  oQueProtege: string[];
  ressalvaCoberturas: string;
  porqueCorretora: string[];
  faqs: PerguntaFrequente[];
  whatsappMensagem: string;
  relacionadas: string[];
  heroImage: string;
  heroImageAlt: string;
  destaqueLitoral?: string;
}

export const PERFIS_SEGURO: {
  id: PerfilSeguro;
  titulo: string;
  subtitulo: string;
}[] = [
  {
    id: "familia",
    titulo: "Para você e sua família",
    subtitulo:
      "Cuidado pensado para a rotina da casa, os deslocamentos diários, a saúde e os planos de quem você ama.",
  },
  {
    id: "empresa",
    titulo: "Para sua empresa",
    subtitulo:
      "Proteção estruturada para patrimônio, operações comerciais, condomínios, contratos e responsabilidade profissional.",
  },
  {
    id: "mar",
    titulo: "Para o mar",
    subtitulo:
      "Atenção dedicada à cultura náutica do litoral catarinense, de embarcações de lazer a operações no litoral.",
  },
  {
    id: "planejamento",
    titulo: "Planejamento e conquistas",
    subtitulo:
      "Caminhos organizados para adquirir ou renovar bens sem comprometer o equilíbrio financeiro.",
  },
];

export const RESSALVA_PADRAO =
  "As coberturas variam conforme o produto, a seguradora e as condições contratadas.";

export const MODALIDADES_SEGURO: ModalidadeSeguro[] = [
  {
    slug: "automovel",
    nome: "Seguro Automóvel",
    nomeCurto: "Automóvel",
    perfil: "familia",
    perfilLabel: "Para você e sua família",
    icone: "car",
    resumoCard:
      "Tranquilidade para dirigir na cidade, na estrada e na alta temporada do litoral.",
    aberturaCotidiano:
      "Quem circula entre Itajaí, Balneário Camboriú, Itapema e o litoral catarinense sabe como o trânsito muda ao longo do ano, principalmente na alta temporada e nos acessos portuários. Mais do que proteger o veículo, o Seguro Automóvel cuida da sua mobilidade e da relação com terceiros no dia a dia.",
    subtitulo:
      "Orientação clara para escolher franquia, limites para terceiros e assistências que realmente fazem sentido para o seu uso.",
    paraQuem: [
      "Motoristas que usam o carro diariamente para trabalho, escola dos filhos ou deslocamentos entre cidades da região.",
      "Famílias que compartilham o veículo entre mais de um condutor e precisam de clareza sobre o perfil na apólice.",
      "Quem busca assistência 24 horas confiável em viagens pelo litoral e pelo país.",
      "Proprietários de veículos novos, seminovos ou utilitários de uso particular.",
    ],
    oQueProtege: [
      "Proteção para o próprio veículo em situações previstas na apólice, como colisão, incêndio, furto ou roubo, conforme as condições contratadas.",
      "Responsabilidade Civil Facultativa de Veículos (RCF-V), voltada a danos materiais e corporais causados a terceiros.",
      "Assistência 24 horas para guincho, troca de pneus, pane elétrica ou mecânica e apoio em deslocamento, de acordo com o plano escolhido.",
      "Coberturas opcionais para vidros, faróis, retrovisores e carro reserva, segundo a modalidade selecionada.",
    ],
    ressalvaCoberturas: RESSALVA_PADRAO,
    porqueCorretora: [
      "Comparamos condições entre diferentes seguradoras como Corretora Parceira da Lojacorr Seguros, equilibrando prêmio, franquia e cobertura para terceiros.",
      "Ajudamos a preencher o perfil de uso corretamente, evitando divergências que possam gerar dúvidas no futuro.",
      "Acompanhamos renovações anuais para ajustar valores e coberturas quando sua rotina muda.",
    ],
    faqs: [
      {
        pergunta: "O valor para danos a terceiros realmente faz diferença na apólice?",
        resposta:
          "Sim. Muitas vezes o foco fica apenas no valor do próprio carro, mas um limite bem dimensionado para terceiros traz tranquilidade diante dos custos atuais de reparos e responsabilidades civis, conforme as condições contratadas.",
      },
      {
        pergunta: "Como escolher entre franquia normal e reduzida?",
        resposta:
          "A decisão depende da diferença no valor do seguro e do quanto você prefere assumir em um eventual reparo parcial. Na conversa consultiva, mostramos os dois cenários lado a lado para você decidir com clareza.",
      },
      {
        pergunta: "Posso revisar um seguro que já tenho em outra corretora?",
        resposta:
          "Sim. Analisamos sua apólice atual para verificar se as coberturas ainda acompanham sua realidade e apresentamos alternativas na época da renovação.",
      },
    ],
    whatsappMensagem:
      "Olá! Vim pelo site da Zanella Seguros e quero conversar sobre Seguro Automóvel.",
    relacionadas: ["residencial", "vida", "viagem"],
    heroImage: "/images/seguros/automovel.jpg",
    heroImageAlt:
      "Automóvel estacionado em avenida litorânea arborizada ao entardecer",
  },
  {
    slug: "residencial",
    nome: "Seguro Residencial",
    nomeCurto: "Residencial",
    perfil: "familia",
    perfilLabel: "Para você e sua família",
    icone: "home",
    resumoCard:
      "Cuidado para o lar, móveis, equipamentos e serviços práticos de manutenção do dia a dia.",
    aberturaCotidiano:
      "Você provavelmente sabe quanto custou mobiliar sua casa. Mas já parou para pensar quanto custaria recomeçar depois de um imprevisto? Entre móveis, eletrodomésticos, trabalho remoto e a rotina do litoral, sua casa guarda conquistas que merecem cuidado simples e acessível.",
    subtitulo:
      "Proteção para casas e apartamentos, próprios ou alugados, com assistências úteis para o cotidiano.",
    paraQuem: [
      "Proprietários de casas ou apartamentos que desejam preservar o imóvel e o conteúdo construído ao longo dos anos.",
      "Inquilinos que precisam atender às exigências do contrato de locação e proteger seus próprios bens dentro do imóvel.",
      "Moradores de cidades litorâneas que buscam respaldo diante de variações climáticas e oscilações de energia elétrica.",
      "Quem trabalha em home office e mantém equipamentos de uso diário na residência.",
    ],
    oQueProtege: [
      "Cobertura básica para estrutura e conteúdo em eventos previstos na apólice, como incêndio, queda de raio e explosão.",
      "Coberturas opcionais para danos elétricos, vendaval, subtração de bens, vidros e responsabilidade civil familiar, conforme as condições contratadas.",
      "Serviços de assistência residencial para pequenos reparos emergenciais, como chaveiro, encanador e eletricista, dentro dos limites do plano.",
      "Alternativas para imóveis de moradia habitual ou de veraneio, conforme aceitação da seguradora.",
    ],
    ressalvaCoberturas: RESSALVA_PADRAO,
    porqueCorretora: [
      "Ajudamos a estimar o valor de reconstrução do imóvel e o valor dos bens internos, evitando contratar coberturas abaixo ou acima do necessário.",
      "Explicamos em linguagem simples quais assistências estão incluídas e como acioná-las no dia a dia.",
      "Avaliamos opções entre várias seguradoras para encontrar bom equilíbrio entre custo anual e proteção real.",
    ],
    faqs: [
      {
        pergunta: "Quem mora em apartamento precisa de Seguro Residencial mesmo com o seguro do condomínio?",
        resposta:
          "Sim, eles são complementares. O seguro do condomínio costuma olhar para a estrutura comum do prédio, enquanto o residencial protege o interior da sua unidade, seus móveis, eletrônicos e responsabilidades particulares, conforme as condições contratadas.",
      },
      {
        pergunta: "O seguro residencial serve também para imóvel alugado?",
        resposta:
          "Sim. É possível contratar tanto para atender à exigência do contrato de aluguel quanto para incluir coberturas voltadas aos bens do inquilino.",
      },
      {
        pergunta: "Imóveis na praia ou de temporada podem ser segurados?",
        resposta:
          "Muitas seguradoras oferecem planos específicos para residências de veraneio, respeitando critérios próprios de ocupação e aceitação.",
      },
    ],
    whatsappMensagem:
      "Olá! Vim pelo site da Zanella Seguros e quero conversar sobre Seguro Residencial.",
    relacionadas: ["automovel", "condominio", "vida"],
    heroImage: "/images/seguros/residencial.jpg",
    heroImageAlt:
      "Sala de estar brasileira iluminada pela luz natural com vista para jardim",
  },
  {
    slug: "vida",
    nome: "Seguro de Vida",
    nomeCurto: "Vida",
    perfil: "familia",
    perfilLabel: "Para você e sua família",
    icone: "heart-handshake",
    resumoCard:
      "Planejamento financeiro para cuidar de quem você ama e preservar seus projetos em vida.",
    aberturaCotidiano:
      "Falar sobre Seguro de Vida é falar sobre tranquilidade no presente. Seja na formação de uma família, na compra de um imóvel ou na condução de uma empresa, ter um planejamento de proteção permite viver os planos de hoje sabendo que as pessoas importantes contam com amparo.",
    subtitulo:
      "Soluções individuais ou familiares que também oferecem benefícios utilizáveis em vida, conforme o plano contratado.",
    paraQuem: [
      "Pessoas que desejam garantir estabilidade financeira para cônjuge, filhos ou dependentes.",
      "Profissionais autônomos e empreendedores cuja renda depende diretamente da própria capacidade de trabalho.",
      "Sócios de empresas que buscam proteção sucessória para continuidade do negócio.",
      "Quem deseja incluir coberturas utilizáveis em vida no seu planejamento patrimonial.",
    ],
    oQueProtege: [
      "Cobertura para amparo financeiro aos beneficiários escolhidos, conforme as condições contratadas.",
      "Coberturas em vida, como diagnóstico de doenças graves, invalidez ou diárias por incapacidade temporária, quando previstas no produto escolhido.",
      "Assistência funeral individual ou familiar, de acordo com o plano selecionado.",
      "Flexibilidade para revisar capitais segurados conforme novas fases da vida, como casamento, nascimento de filhos ou novos compromissos financeiros.",
    ],
    ressalvaCoberturas: RESSALVA_PADRAO,
    porqueCorretora: [
      "Conversamos com sensibilidade e clareza para desenhar capitais compatíveis com sua fase de vida e orçamento.",
      "Mostramos as diferenças entre seguros temporários, tradicionais e resgatáveis sem jargão complicado.",
      "Acompanhamos atualizações de beneficiários e revisões de capital ao longo dos anos.",
    ],
    faqs: [
      {
        pergunta: "O Seguro de Vida só funciona em caso de falecimento?",
        resposta:
          "Não necessariamente. Hoje existem diversas opções com coberturas pensadas para uso em vida, como apoio financeiro em afastamentos temporários ou diagnósticos previstos em contrato, conforme o produto escolhido.",
      },
      {
        pergunta: "Quem não tem filhos precisa pensar em Seguro de Vida?",
        resposta:
          "Pode fazer muito sentido, especialmente para autônomos ou pessoas que sustentam a si mesmas e querem manter sua autonomia financeira diante de períodos sem poder trabalhar.",
      },
      {
        pergunta: "Posso alterar os beneficiários depois de contratar?",
        resposta:
          "Sim. A indicação de beneficiários pode ser atualizada sempre que sua realidade familiar ou patrimonial mudar.",
      },
    ],
    whatsappMensagem:
      "Olá! Vim pelo site da Zanella Seguros e quero conversar sobre Seguro de Vida.",
    relacionadas: ["saude", "residencial", "empresarial"],
    heroImage: "/images/seguros/vida.jpg",
    heroImageAlt:
      "Família brasileira caminhando junta em passarela no litoral ao entardecer",
  },
  {
    slug: "saude",
    nome: "Seguro Saúde",
    nomeCurto: "Saúde",
    perfil: "familia",
    perfilLabel: "Para você e sua família",
    icone: "heart-pulse",
    resumoCard:
      "Liberdade para escolher médicos, clínicas e hospitais por rede referenciada ou reembolso.",
    aberturaCotidiano:
      "Quando você precisa de um médico ou especialista de confiança, nem sempre quer ficar limitado apenas a uma lista fechada. É exatamente aí que o Seguro Saúde se diferencia do plano de saúde tradicional: ele oferece a liberdade de escolher profissionais, clínicas, hospitais e laboratórios fora da rede referenciada, com reembolso conforme a tabela e as condições contratadas.",
    subtitulo:
      "Mais autonomia no cuidado com a saúde: além da rede referenciada, você conta com a opção de livre escolha de profissionais pelo sistema de reembolso.",
    paraQuem: [
      "Famílias que valorizam poder consultar com seus médicos de confiança e ter acesso à rede hospitalar de referência.",
      "Empresas que desejam oferecer um benefício diferenciado em saúde com mais flexibilidade de atendimento para sócios e colaboradores.",
      "Profissionais liberais e pessoas jurídicas (CNPJ) que buscam opções com abrangência regional ou nacional.",
      "Quem já tem um plano de saúde tradicional e quer entender se a livre escolha com reembolso faz mais sentido para a sua rotina.",
    ],
    oQueProtege: [
      "Atendimento em consultas, exames, internações e procedimentos médicos previstos nas condições contratadas.",
      "Rede referenciada de clínicas, laboratórios e hospitais credenciados pela seguradora.",
      "Sistema de livre escolha com reembolso: você escolhe o profissional de preferência, realiza o pagamento e recebe o reembolso conforme a tabela do produto contratado.",
      "Opções com abrangência regional ou nacional, diferentes padrões de acomodação e alternativas com ou sem coparticipação, conforme a seguradora.",
    ],
    ressalvaCoberturas: RESSALVA_PADRAO,
    porqueCorretora: [
      "Explicamos na prática a diferença entre Plano de Saúde e Seguro Saúde para que você escolha com consciência.",
      "Mapeamos os hospitais de referência, os limites de reembolso e a tabela de cada seguradora antes da contratação.",
      "Acompanhamos empresas e famílias na escolha da apólice e na gestão cadastral durante a vigência.",
    ],
    faqs: [
      {
        pergunta: "Qual a diferença entre Plano de Saúde e Seguro Saúde?",
        resposta:
          "A grande diferença está na amplitude do contrato. No Seguro Saúde, você não fica limitado apenas à rede de profissionais, clínicas, hospitais e laboratórios imposta por uma operadora. Além da rede referenciada, o segurado tem a opção de livre escolha pelo sistema de reembolso: realiza o pagamento ao profissional e é reembolsado de acordo com a tabela e as condições contratadas.",
      },
      {
        pergunta: "Como funciona o sistema de reembolso na prática?",
        resposta:
          "Quando você opta por um médico, clínica ou laboratório fora da rede referenciada, realiza o pagamento diretamente pelo atendimento e envia a documentação solicitada à seguradora. O reembolso ocorre dentro dos limites da tabela prevista na apólice contratada.",
      },
      {
        pergunta: "O Seguro Saúde também conta com rede referenciada?",
        resposta:
          "Sim. Além da livre escolha por reembolso, você pode utilizar clínicas, laboratórios e hospitais da rede referenciada da seguradora para atendimento direto, conforme o produto contratado.",
      },
      {
        pergunta: "Empresas podem contratar Seguro Saúde para sócios e equipes?",
        resposta:
          "Sim. Existem opções empresariais a partir do CNPJ com critérios próprios de quantidade mínima de vidas, elegibilidade e limites de reembolso conforme cada seguradora.",
      },
    ],
    whatsappMensagem:
      "Olá! Vim pelo site da Zanella Seguros e quero conversar sobre Seguro Saúde.",
    relacionadas: ["vida", "viagem", "empresarial"],
    heroImage: "/images/seguros/saude.jpg",
    heroImageAlt:
      "Atendimento acolhedor entre médica e paciente em consultório iluminado",
  },
  {
    slug: "viagem",
    nome: "Seguro Viagem",
    nomeCurto: "Viagem",
    perfil: "familia",
    perfilLabel: "Para você e sua família",
    icone: "plane",
    resumoCard:
      "Amparo para viagens de lazer, estudo ou trabalho dentro do Brasil e no exterior.",
    aberturaCotidiano:
      "Você passa meses organizando passagens, hospedagem e roteiro. Quando chega a hora de embarcar, ninguém quer se preocupar com idioma diferente em um atendimento médico ou com uma mala que não chegou no destino. O Seguro Viagem acompanha você do embarque à volta para casa.",
    subtitulo:
      "Coberturas ajustadas ao destino, à duração da viagem e ao perfil de cada viajante.",
    paraQuem: [
      "Viajantes em férias pelo Brasil ou para destinos internacionais, incluindo países com seguro obrigatório.",
      "Famílias viajando com crianças ou idosos que exigem atenção especial na escolha dos limites.",
      "Profissionais em viagens corporativas, feiras ou treinamentos fora da cidade.",
      "Estudantes em intercâmbio e praticantes de esportes durante viagens de lazer.",
    ],
    oQueProtege: [
      "Despesas médicas, hospitalares e odontológicas durante a viagem, conforme as condições contratadas.",
      "Orientação e cobertura para extravio de bagagem, atraso de voo ou cancelamento de viagem, de acordo com o plano selecionado.",
      "Atendimento com suporte em português para orientar onde buscar cuidado médico no destino.",
      "Opções específicas para viagens marítimas, esportes de inverno ou gestantes, conforme regras do produto.",
    ],
    ressalvaCoberturas: RESSALVA_PADRAO,
    porqueCorretora: [
      "Verificamos exigências específicas do país de destino, como valores mínimos exigidos na Europa ou em outros territórios.",
      "Ajudamos a comparar o seguro contratado diretamente com eventuais coberturas oferecidas por cartões de crédito.",
      "Emitimos a apólice com agilidade para você viajar com documentação organizada.",
    ],
    faqs: [
      {
        pergunta: "Vale a pena contratar Seguro Viagem para viagens dentro do Brasil?",
        resposta:
          "Sim. Mesmo dentro do país, um seguro viagem pode oferecer suporte ágil caso o seu plano de saúde não tenha cobertura no estado visitado, além de assistências para bagagem e deslocamento, conforme o plano contratado.",
      },
      {
        pergunta: "O seguro do cartão de crédito substitui o Seguro Viagem?",
        resposta:
          "Depende das regras do cartão, dos limites oferecidos e de como a passagem foi paga. Ajudamos você a conferir esses pontos para decidir se precisa complementar ou contratar uma apólice dedicada.",
      },
      {
        pergunta: "Posso contratar para uma viagem já próxima da data de embarque?",
        resposta:
          "Na maioria dos casos é possível contratar até pouco antes do embarque, respeitando o início de vigência e as regras de cada seguradora.",
      },
    ],
    whatsappMensagem:
      "Olá! Vim pelo site da Zanella Seguros e quero conversar sobre Seguro Viagem.",
    relacionadas: ["saude", "vida", "bike"],
    heroImage: "/images/seguros/viagem.jpg",
    heroImageAlt:
      "Viajante brasileira com mala de bordo em saguão de aeroporto ao entardecer",
  },
  {
    slug: "bike",
    nome: "Seguro Bike",
    nomeCurto: "Bike",
    perfil: "familia",
    perfilLabel: "Para você e sua família",
    icone: "bike",
    resumoCard:
      "Proteção para bicicletas urbanas, de estrada, mountain bike ou elétricas.",
    aberturaCotidiano:
      "Pedalar pela Beira-Rio em Itajaí, pela orla de Balneário Camboriú, por Itapema ou pelas trilhas da região faz parte da rotina de muita gente. Hoje uma bicicleta de qualidade representa um investimento importante, seja para esporte, lazer ou mobilidade diária.",
    subtitulo:
      "Coberturas pensadas para o equipamento, transporte e pedaladas em treinos, lazer ou provas.",
    paraQuem: [
      "Ciclistas amadores e atletas que pedalam em rodovias, trilhas ou ciclovias da região.",
      "Usuários de bicicletas elétricas e urbanas no deslocamento diário para o trabalho.",
      "Proprietários de bicicletas de maior valor que levam o equipamento em viagens e competições.",
    ],
    oQueProtege: [
      "Proteção para a bicicleta em situações de roubo, furto qualificado ou danos físicos previstos na apólice, conforme as condições contratadas.",
      "Cobertura durante o transporte da bike em veículos e, em determinados planos, em viagens nacionais ou internacionais.",
      "Opções para danos causados a terceiros durante a pedalada e acessórios instalados, conforme aceitação do produto.",
    ],
    ressalvaCoberturas: RESSALVA_PADRAO,
    porqueCorretora: [
      "Conferimos a documentação aceita pelas seguradoras, como nota fiscal ou comprovação de propriedade e avaliação do equipamento.",
      "Esclarecemos a diferença entre planos voltados a bicicletas urbanas, elétricas e esportivas.",
      "Orientamos sobre os cuidados e critérios previstos em apólice para guarda e transporte.",
    ],
    faqs: [
      {
        pergunta: "Bicicletas compradas usadas ou montadas peça por peça podem ter seguro?",
        resposta:
          "Muitas seguradoras aceitam bicicletas usadas ou montadas, desde que atendam aos critérios de comprovação de propriedade, número de série e faixa de valor definidos no produto.",
      },
      {
        pergunta: "Bicicleta elétrica entra no Seguro Bike?",
        resposta:
          "Sim, desde que se enquadre nas especificações de potência e categoria previstas pela seguradora escolhida.",
      },
      {
        pergunta: "A bike fica coberta quando está no rack do carro?",
        resposta:
          "Existem coberturas específicas para transporte em rack ou dentro do veículo, conforme as condições contratadas em cada seguradora.",
      },
    ],
    whatsappMensagem:
      "Olá! Vim pelo site da Zanella Seguros e quero conversar sobre Seguro Bike.",
    relacionadas: ["automovel", "vida", "viagem"],
    heroImage: "/images/seguros/bike.jpg",
    heroImageAlt:
      "Ciclista pedalando em ciclovia litorânea brasileira ao amanhecer",
  },
  {
    slug: "celular",
    nome: "Seguro Celular / Smartphone",
    nomeCurto: "Celular",
    perfil: "familia",
    perfilLabel: "Para você e sua família",
    icone: "smartphone",
    resumoCard:
      "Cobertura para roubo, furto e danos acidentais, como quebra de tela e contato com líquidos, conforme o plano contratado. Assim você não fica sem o aparelho que usa todo dia.",
    aberturaCotidiano:
      "O celular concentra banco, trabalho, fotos da família, rotas e contato com quem você precisa. Um descuido no dia a dia, uma queda ou um furto podem interromper sua rotina de trabalho e gerar um gasto inesperado alto.",
    subtitulo:
      "Proteção para smartphones novos ou usados contra roubo, furto e danos físicos, com atendimento prático.",
    paraQuem: [
      "Quem utiliza o smartphone como ferramenta diária de trabalho, atendimento e gestão financeira.",
      "Pessoas que circulam com frequência em viagens, transporte, praia ou eventos.",
      "Famílias que desejam proteger aparelhos de alto valor contra quedas, quebra de tela e contato com líquidos.",
    ],
    oQueProtege: [
      "Cobertura para roubo e furto qualificado do aparelho, conforme os critérios do plano contratado.",
      "Proteção para danos físicos acidentais, incluindo quebra de tela e contato com líquidos, nas modalidades que oferecem essa cobertura.",
      "Cobertura para danos elétricos e oscilação de energia durante o carregamento, conforme condições da apólice.",
      "Opções com extensão de cobertura em viagens internacionais, de acordo com a seguradora.",
    ],
    ressalvaCoberturas: RESSALVA_PADRAO,
    porqueCorretora: [
      "Explicamos claramente as diferenças entre planos que cobrem apenas roubo e furto e planos completos com danos acidentais e líquidos.",
      "Conferimos documentação aceita na contratação (nota fiscal nacional ou internacional e critérios de tempo de uso do aparelho).",
      "Esclarecemos franquias, regras de acionamento e prazos de reposição antes de você contratar.",
    ],
    faqs: [
      {
        pergunta: "O seguro cobre furto simples ou apenas roubo e furto qualificado?",
        resposta:
          "Isso varia conforme a seguradora e o plano escolhido. Apresentamos os limites exatos de cada modalidade na cotação para evitar surpresas na hora de acionar o seguro.",
      },
      {
        pergunta: "Aparelhos comprados há algum tempo também podem ser segurados?",
        resposta:
          "Sim, muitas seguradoras aceitam aparelhos com até 12 ou 24 meses de compra mediante apresentação de nota fiscal ou comprovação de origem, conforme critério de aceitação.",
      },
      {
        pergunta: "Quebra de tela por queda está sempre incluída?",
        resposta:
          "Não necessariamente nos planos básicos. Para incluir quebra acidental e contato com líquidos, avaliamos planos com cobertura para danos físicos.",
      },
    ],
    whatsappMensagem:
      "Olá! Vim pelo site da Zanella Seguros e quero conversar sobre Seguro Celular / Smartphone.",
    relacionadas: ["residencial", "viagem", "automovel"],
    heroImage: "/images/seguros/celular.jpg",
    heroImageAlt:
      "Smartphone sobre mesa de madeira em ambiente residencial iluminado pela manhã",
  },
  {
    slug: "pet",
    nome: "Plano de Saúde Pet",
    nomeCurto: "Saúde Pet",
    perfil: "familia",
    perfilLabel: "Para você e sua família",
    icone: "paw-print",
    resumoCard:
      "Consultas, vacinas, exames e atendimento de urgência para cães e gatos, numa rede credenciada em todo o Brasil.",
    aberturaCotidiano:
      "Cães e gatos fazem parte da família e merecem cuidado preventivo e suporte rápido quando surge uma emergência veterinária. Contar com um plano de saúde pet traz tranquilidade para cuidar do bem-estar do seu companheiro sem sustos no orçamento.",
    subtitulo:
      "Atendimento veterinário preventivo e de urgência para cães e gatos, com opções de cobertura conforme a idade e a necessidade do seu pet.",
    paraQuem: [
      "Tutores de cães e gatos que querem manter consultas de rotina, exames e vacinas em dia com previsibilidade.",
      "Famílias que buscam tranquilidade financeira diante de imprevistos, urgências clínicas ou procedimentos cirúrgicos.",
      "Quem mora ou viaja pelo litoral catarinense e outras regiões do Brasil e deseja acesso à rede credenciada.",
    ],
    oQueProtege: [
      "Consultas veterinárias em horário comercial e atendimentos de urgência e emergência, conforme o plano escolhido.",
      "Vacinas essenciais e exames laboratoriais ou de imagem para acompanhamento preventivo, segundo a categoria contratada.",
      "Procedimentos clínicos, cirúrgicos e internações na rede credenciada em todo o Brasil, respeitando carências e limites da apólice ou contrato.",
      "Orientação para escolha de cobertura adequada para filhotes, adultos ou pets seniores.",
    ],
    ressalvaCoberturas:
      "As coberturas, prazos de carência, limites e disponibilidade de rede credenciada variam conforme o plano e as condições contratadas.",
    porqueCorretora: [
      "Comparação clara de carências, abrangência de exames, cirurgias e mensalidade para cada fase de vida do pet.",
      "Atendimento próximo para tirar dúvidas sobre aceitação por idade, microchipagem e inclusão de mais de um pet.",
      "Acompanhamento contínuo da Zanella Seguros para apoiar você e sua família sempre que precisar.",
    ],
    faqs: [
      {
        pergunta: "Existe limite de idade para contratar o Plano de Saúde Pet?",
        resposta:
          "Depende do plano escolhido. Existem opções voltadas desde filhotes a partir de poucos meses de vida até planos que aceitam cães e gatos seniores, respeitando regras específicas de carência.",
      },
      {
        pergunta: "O plano cobre atendimento de emergência à noite ou fins de semana?",
        resposta:
          "Vários planos incluem atendimento em plantão 24 horas para urgências e emergências dentro da rede credenciada. Verificamos esse ponto com você antes da contratação.",
      },
      {
        pergunta: "Posso usar o plano em outras cidades durante viagens?",
        resposta:
          "Sim, planos com rede credenciada nacional permitem atendimento em clínicas e hospitais parceiros em diversas cidades do Brasil, conforme a abrangência contratada.",
      },
    ],
    whatsappMensagem:
      "Olá! Vim pelo site da Zanella Seguros e quero conversar sobre Plano de Saúde Pet.",
    relacionadas: ["residencial", "vida", "saude"],
    heroImage: "/images/seguros/pet.jpg",
    heroImageAlt:
      "Cão golden retriever e gato em sala iluminada de residência brasileira com sua tutora",
  },
  {
    slug: "empresarial",
    nome: "Seguro Empresarial",
    nomeCurto: "Empresarial",
    perfil: "empresa",
    perfilLabel: "Para sua empresa",
    icone: "building-2",
    resumoCard:
      "Continuidade operacional e proteção patrimonial para comércios, serviços e indústrias.",
    aberturaCotidiano:
      "Quem empreende constrói mais do que paredes e estoque: constrói empregos, reputação e compromisso com clientes. Em uma região dinâmica como o Vale do Itajaí, marcada por comércio, serviços, logística e atividade portuária, proteger a estrutura do negócio é manter o foco no que faz a empresa crescer.",
    subtitulo:
      "Análise de riscos sob medida para escritórios, lojas, clínicas, galpões e operações industriais.",
    paraQuem: [
      "Comércios de rua, lojas em shoppings, restaurantes e negócios ligados ao turismo e ao varejo.",
      "Escritórios, clínicas médicas e empresas de prestação de serviços.",
      "Galpões logísticos, transportadoras e pequenas ou médias indústrias.",
      "Empresas que ocupam imóvel alugado e precisam cumprir cláusulas contratuais de locação.",
    ],
    oQueProtege: [
      "Proteção para prédio, máquinas, equipamentos, móveis, utensílios e mercadorias em estoque, conforme as condições contratadas.",
      "Coberturas opcionais para danos elétricos, vendaval, quebra de vidros, equipamentos eletrônicos e responsabilidade civil operações.",
      "Possibilidade de incluir lucros cessantes ou despesas fixas para apoiar a continuidade do negócio em caso de paralisação prevista em apólice.",
      "Assistências empresariais para manutenção emergencial da estrutura física.",
    ],
    ressalvaCoberturas: RESSALVA_PADRAO,
    porqueCorretora: [
      "Visitamos ou analisamos a operação da empresa para evitar lacunas comuns, como subseguro de estoque ou equipamentos não declarados.",
      "Revisamos apólices vigentes para verificar se reformas, ampliações ou novos equipamentos já estão contemplados.",
      "Buscamos equilíbrio de condições entre diferentes seguradoras como Corretora Parceira da Lojacorr Seguros.",
    ],
    faqs: [
      {
        pergunta: "O seguro exigido no contrato de aluguel comercial já protege meu estoque e equipamentos?",
        resposta:
          "Em muitos contratos, a exigência básica cobre apenas o prédio contra incêndio. Para proteger estoque, máquinas, equipamentos e responsabilidade perante clientes, é preciso incluir coberturas específicas na apólice.",
      },
      {
        pergunta: "Como definir o valor correto para segurar minha empresa?",
        resposta:
          "Fazemos esse levantamento junto com você, considerando custo de reposição do imóvel, mobiliário, maquinário e giro de estoque.",
      },
      {
        pergunta: "Empresas de pequeno porte também podem contratar?",
        resposta:
          "Sim. Existem produtos adaptados desde pequenos escritórios e consultórios até operações comerciais e industriais maiores.",
      },
    ],
    whatsappMensagem:
      "Olá! Vim pelo site da Zanella Seguros e quero conversar sobre Seguro Empresarial.",
    relacionadas: ["rc-profissional", "cyber-lgpd", "garantia"],
    heroImage: "/images/seguros/empresarial.jpg",
    heroImageAlt:
      "Fachada comercial e escritório brasileiro contemporâneo iluminado pela manhã",
  },
  {
    slug: "condominio",
    nome: "Seguro Condomínio",
    nomeCurto: "Condomínio",
    perfil: "empresa",
    perfilLabel: "Para sua empresa",
    icone: "building",
    resumoCard:
      "Segurança jurídica e patrimonial para síndicos, administradoras e condomínios residenciais ou comerciais.",
    aberturaCotidiano:
      "Administrar um condomínio no litoral catarinense, em cidades verticalizadas como Balneário Camboriú, Itapema e Itajaí, exige equilíbrio entre manutenção, convivência e cumprimento da lei. Um Seguro Condomínio bem estruturado protege o patrimônio coletivo e apoia a gestão do síndico.",
    subtitulo:
      "Coberturas obrigatórias por lei e proteções complementares para áreas comuns, equipamentos e responsabilidade do síndico.",
    paraQuem: [
      "Condomínios residenciais verticais e horizontais.",
      "Condomínios comerciais, empresariais e mistos.",
      "Síndicos profissionais, síndicos moradores e administradoras que buscam revisão técnica anual da apólice.",
    ],
    oQueProtege: [
      "Cobertura básica obrigatória para a edificação e áreas comuns contra eventos previstos em lei e na apólice, conforme as condições contratadas.",
      "Coberturas adicionais para portões, elevadores, danos elétricos, vendaval, alagamento e vidros das áreas comuns.",
      "Responsabilidade civil do condomínio e do síndico, além de cobertura para funcionários e vida em grupo quando contratados.",
      "Assistências emergenciais voltadas às áreas comuns do prédio.",
    ],
    ressalvaCoberturas: RESSALVA_PADRAO,
    porqueCorretora: [
      "Analisamos a convenção do condomínio e o valor real de reconstrução para evitar que a apólice fique defasada.",
      "Apresentamos quadros comparativos claros para facilitar a aprovação em assembleia ou conselho fiscal.",
      "Acompanhamos renovações anuais e atualizações após obras ou melhorias nas áreas comuns.",
    ],
    faqs: [
      {
        pergunta: "O Seguro Condomínio é obrigatório?",
        resposta:
          "Sim, o Código Civil prevê a obrigatoriedade do seguro de toda a edificação contra risco de incêndio ou destruição, total ou parcial, cabendo ao síndico providenciar a contratação e renovação.",
      },
      {
        pergunta: "O seguro do condomínio dispensa o seguro residencial de cada apartamento?",
        resposta:
          "Não. O seguro do condomínio protege a estrutura e as áreas comuns da edificação. O conteúdo particular de cada unidade e eventuais responsabilidades internas do morador são tratados no Seguro Residencial.",
      },
      {
        pergunta: "A corretora pode apresentar comparativo para a reunião do conselho?",
        resposta:
          "Sim. Preparamos um resumo objetivo com as opções das seguradoras para apoiar a decisão do síndico e dos condôminos.",
      },
    ],
    whatsappMensagem:
      "Olá! Vim pelo site da Zanella Seguros e quero conversar sobre Seguro Condomínio.",
    relacionadas: ["empresarial", "residencial", "rc-profissional"],
    heroImage: "/images/seguros/condominio.jpg",
    heroImageAlt:
      "Edifício residencial brasileiro no litoral com área externa iluminada ao entardecer",
  },
  {
    slug: "rc-profissional",
    nome: "Responsabilidade Civil Profissional",
    nomeCurto: "RC Profissional",
    perfil: "empresa",
    perfilLabel: "Para sua empresa",
    icone: "briefcase",
    resumoCard:
      "Respaldo para médicos, advogados, engenheiros, arquitetos, contadores e outros profissionais.",
    aberturaCotidiano:
      "Mesmo com formação sólida, experiência e cuidado técnico, qualquer profissional liberal ou empresa prestadora de serviços pode enfrentar questionamentos de clientes sobre um projeto, parecer, diagnóstico ou entrega. O Seguro de Responsabilidade Civil Profissional protege sua carreira, sua reputação e seu patrimônio pessoal.",
    subtitulo:
      "Proteção pensada para falhas ou omissões involuntárias no exercício da atividade profissional.",
    paraQuem: [
      "Médicos, dentistas, clínicas e outros profissionais da área da saúde.",
      "Advogados, escritórios de advocacia, contadores e consultores.",
      "Engenheiros, arquitetos e empresas de projetos ou obras.",
      "Empresas de tecnologia, agências e prestadores de serviços especializados.",
    ],
    oQueProtege: [
      "Custos de defesa judicial ou administrativa em questionamentos relacionados à prestação do serviço profissional, conforme as condições contratadas.",
      "Indenizações ou acordos judicialmente ou contratualmente aprovados pela seguradora dentro do limite contratado.",
      "Opções para danos morais, extravio de documentos de clientes e proteção de imagem, conforme o produto específico da profissão.",
    ],
    ressalvaCoberturas: RESSALVA_PADRAO,
    porqueCorretora: [
      "Cada profissão possui cláusulas e limites próprios; ajudamos a identificar o produto desenhado para a sua área de atuação.",
      "Explicamos conceitos importantes desse ramo, como base de reclamação e retroatividade de cobertura, sem linguagem confusa.",
      "Avaliamos contratação individual ou para toda a sociedade ou clínica.",
    ],
    faqs: [
      {
        pergunta: "Quem atua como pessoa física ou apenas como PJ pode contratar?",
        resposta:
          "Existem modalidades tanto para profissionais autônomos (pessoa física) quanto para sociedades e clínicas (pessoa jurídica), conforme a categoria profissional e a seguradora.",
      },
      {
        pergunta: "O que significa data retroativa no Seguro RC Profissional?",
        resposta:
          "É a data a partir da qual atos profissionais anteriores ao início da apólice podem ter amparo caso sejam reclamados durante a vigência, sempre conforme as regras e condições contratadas.",
      },
      {
        pergunta: "Esse seguro substitui a ética ou o cuidado no atendimento?",
        resposta:
          "De forma alguma. Ele atua como respaldo financeiro e jurídico para erros ou omissões involuntários no exercício regular da profissão, nunca para atos dolosos.",
      },
    ],
    whatsappMensagem:
      "Olá! Vim pelo site da Zanella Seguros e quero conversar sobre Responsabilidade Civil Profissional.",
    relacionadas: ["empresarial", "cyber-lgpd", "vida"],
    heroImage: "/images/seguros/rc-profissional.jpg",
    heroImageAlt:
      "Profissional brasileiro em estúdio revisando projetos e documentos técnicos",
  },
  {
    slug: "cyber-lgpd",
    nome: "Seguro Cyber e LGPD",
    nomeCurto: "Cyber / LGPD",
    perfil: "empresa",
    perfilLabel: "Para sua empresa",
    icone: "shield-check",
    resumoCard:
      "Apoio técnico, jurídico e financeiro diante de incidentes digitais e proteção de dados.",
    aberturaCotidiano:
      "Hoje quase toda empresa depende de sistemas na nuvem, e-mails, cadastros de clientes e pagamentos digitais. Basta uma invasão ou um vazamento de dados para travar a rotina do escritório e gerar obrigações previstas na Lei Geral de Proteção de Dados (LGPD).",
    subtitulo:
      "Proteção moderna para empresas de pequeno, médio e grande porte que lidam com informações digitais.",
    paraQuem: [
      "Empresas que armazenam dados pessoais ou financeiros de clientes, pacientes ou colaboradores.",
      "Clínicas, escritórios contábeis, advocacias, imobiliárias e comércios eletrônicos.",
      "Negócios que dependem de sistemas digitais para faturamento, atendimento e operação diária.",
    ],
    oQueProtege: [
      "Suporte especializado de resposta a incidentes para investigar e conter ataques cibernéticos, conforme as condições contratadas.",
      "Custos com recuperação de dados e apoio jurídico ou regulatório relacionado à LGPD, dentro dos limites da apólice.",
      "Coberturas opcionais para interrupção de negócios por falha de rede, responsabilidade perante terceiros e comunicação de crise, conforme o produto escolhido.",
    ],
    ressalvaCoberturas: RESSALVA_PADRAO,
    porqueCorretora: [
      "Traduzimos um tema técnico para a realidade da sua empresa, mostrando o que o seguro cobre e quais boas práticas de segurança costumam ser solicitadas.",
      "Ajudamos a preencher o questionário de risco digital com clareza junto à sua equipe de TI ou fornecedor.",
      "Comparamos limites e serviços de resposta rápida disponíveis no mercado.",
    ],
    faqs: [
      {
        pergunta: "Seguro Cyber é apenas para grandes empresas de tecnologia?",
        resposta:
          "Não. Pequenas e médias empresas de qualquer setor que utilizam sistemas digitais e mantêm cadastro de clientes estão expostas e podem contar com apólices proporcionais ao seu porte.",
      },
      {
        pergunta: "O seguro dispensa investimentos em segurança da informação e adequação à LGPD?",
        resposta:
          "Não. Boas práticas como backup, autenticação em dois fatores e políticas de privacidade caminham junto com o seguro e costumam fazer parte dos critérios de aceitação.",
      },
      {
        pergunta: "Como saber qual limite de cobertura minha empresa precisa?",
        resposta:
          "Avaliamos o faturamento, o volume de dados tratados e a dependência operacional dos sistemas para apresentar alternativas adequadas.",
      },
    ],
    whatsappMensagem:
      "Olá! Vim pelo site da Zanella Seguros e quero conversar sobre Seguro Cyber e LGPD.",
    relacionadas: ["empresarial", "rc-profissional", "garantia"],
    heroImage: "/images/seguros/cyber-lgpd.jpg",
    heroImageAlt:
      "Profissionais brasileiros trabalhando em equipe com notebooks em escritório moderno",
  },
  {
    slug: "garantia",
    nome: "Seguro Garantia",
    nomeCurto: "Seguro Garantia",
    perfil: "empresa",
    perfilLabel: "Para sua empresa",
    icone: "file-check-2",
    resumoCard:
      "Alternativa ágil à caução ou fiança bancária para contratos privados, licitações e processos.",
    aberturaCotidiano:
      "Quando uma empresa participa de uma licitação, assina um contrato de obra ou prestação de serviços ou precisa apresentar garantia em um processo judicial, imobilizar dinheiro em caixa ou comprometer limite bancário pode frear outros projetos.",
    subtitulo:
      "Instrumento reconhecido para garantir o cumprimento de obrigações contratuais sem comprometer o capital de giro.",
    paraQuem: [
      "Empresas que participam de licitações públicas ou concorrências privadas.",
      "Construtoras, prestadores de serviços, fornecedores de equipamentos e empresas de engenharia.",
      "Empresas que precisam substituir depósitos judiciais ou fianças bancárias por seguro garantia judicial.",
    ],
    oQueProtege: [
      "Garantia do licitante (Bid Bond) para participação em processos de licitação, conforme as condições contratadas.",
      "Garantia de execução de contrato, fornecimento, adiantamento de pagamento ou retenção de pagamentos.",
      "Seguro Garantia Judicial e Administrativo para discussões cíveis, trabalhistas ou fiscais, de acordo com aceitação e análise técnica.",
    ],
    ressalvaCoberturas: RESSALVA_PADRAO,
    porqueCorretora: [
      "Acompanhamos o cadastro prévio da sua empresa junto às seguradoras para que a emissão de apólices ocorra com agilidade quando surgir um edital ou contrato.",
      "Conferimos minuciosamente as exigências do edital ou do contrato privado para garantir aderência da minuta.",
      "Estruturamos linhas de crédito junto a diferentes seguradoras como Corretora Parceira da Lojacorr Seguros.",
    ],
    faqs: [
      {
        pergunta: "Qual a vantagem do Seguro Garantia em relação à fiança bancária?",
        resposta:
          "Em geral, o Seguro Garantia ajuda a preservar a linha de crédito bancária da empresa para capital de giro e investimentos, além de apresentar custos competitivos conforme o perfil cadastral.",
      },
      {
        pergunta: "Preciso esperar sair um contrato para cadastrar minha empresa?",
        resposta:
          "O ideal é preparar o cadastro previamente. Com o limite aprovado antes da necessidade imediata, sua empresa ganha rapidez na entrega da apólice.",
      },
      {
        pergunta: "O Seguro Garantia cobre danos físicos em uma obra?",
        resposta:
          "Não. O Seguro Garantia assegura o cumprimento de obrigações contratuais. Para danos físicos na obra, utiliza-se o Seguro de Riscos de Engenharia ou Empresarial.",
      },
    ],
    whatsappMensagem:
      "Olá! Vim pelo site da Zanella Seguros e quero conversar sobre Seguro Garantia.",
    relacionadas: ["empresarial", "rc-profissional", "vida-empresarial"],
    heroImage: "/images/empresas-reuniao-itajai.jpg",
    heroImageAlt:
      "Gestores e consultor analisando contratos empresariais em escritório com vista para o porto de Itajaí",
  },
  {
    slug: "vida-empresarial",
    nome: "Seguro de Vida Empresarial",
    nomeCurto: "Vida Empresarial",
    perfil: "empresa",
    perfilLabel: "Para sua empresa",
    icone: "users",
    resumoCard:
      "Proteção para seus colaboradores e sócios, com coberturas para morte, invalidez e assistências, conforme a apólice contratada. Um benefício valorizado pela equipe, que também ajuda a cumprir exigências de convenções coletivas, quando aplicável.",
    aberturaCotidiano:
      "Cuidar das pessoas que fazem a empresa acontecer fortalece a cultura do negócio, traz segurança para as famílias da equipe e atende às obrigações trabalhistas de convenções coletivas. Com o Seguro de Vida Empresarial, sua empresa protege colaboradores e sócios com organização e simplicidade.",
    subtitulo:
      "Soluções em vida em grupo para empresas de diferentes portes, com gestão de movimentação cadastral e aderência a acordos sindicais.",
    paraQuem: [
      "Empresas que desejam oferecer um benefício valorizado de proteção para colaboradores e sócios.",
      "Negócios de comércio, serviços, indústria ou construção civil com obrigatoriedade em convenção coletiva de trabalho.",
      "Gestores e áreas de RH que buscam atendimento ágil para inclusões, exclusões e conferência anual de apólice.",
    ],
    oQueProtege: [
      "Coberturas para morte natural ou acidental e invalidez permanente total ou parcial por acidente, conforme a apólice contratada.",
      "Possibilidade de incluir cobertura para doenças graves, diárias por incapacidade temporária ou assistência funeral, conforme a necessidade da empresa.",
      "Adequação de capitais segurados e assistências segundo os critérios previstos em convenções coletivas de trabalho, quando aplicável.",
      "Planos flexíveis para equipes pequenas, médias ou grandes, com inclusão opcional de sócios e familiares de acordo com o contrato.",
    ],
    ressalvaCoberturas: RESSALVA_PADRAO,
    porqueCorretora: [
      "Verificamos a convenção coletiva do sindicato da categoria para garantir que capitais e coberturas atendam corretamente às exigências vigentes.",
      "Comparamos condições entre diferentes seguradoras como Corretora Parceira da Lojacorr Seguros.",
      "Acompanhamos a gestão mensal e o atendimento ao RH para qualquer dúvida durante toda a vigência.",
    ],
    faqs: [
      {
        pergunta: "A partir de quantos colaboradores posso contratar o Seguro de Vida Empresarial?",
        resposta:
          "Existem planos a partir de poucos colaboradores, inclusive para micro e pequenas empresas, variando conforme a quantidade de vidas e a seguradora.",
      },
      {
        pergunta: "Como funciona quando entra ou sai um colaborador na empresa?",
        resposta:
          "A movimentação de vidas é informada periodicamente no cadastro da apólice. Orientamos sua equipe ou contabilidade sobre prazos e envio dos dados para manter tudo regular.",
      },
      {
        pergunta: "O seguro atende exigências de convenção coletiva de sindicato?",
        resposta:
          "Sim. Analisamos a cláusula da convenção coletiva aplicável ao seu segmento e estruturamos uma proposta aderente aos capitais e coberturas exigidos.",
      },
    ],
    whatsappMensagem:
      "Olá! Vim pelo site da Zanella Seguros e quero conversar sobre Seguro de Vida Empresarial.",
    relacionadas: ["empresarial", "vida", "eventos"],
    heroImage: "/images/seguros/vida-empresarial.jpg",
    heroImageAlt:
      "Equipe corporativa brasileira caminhando e conversando em corredor de escritório iluminado",
  },
  {
    slug: "eventos",
    nome: "Seguro de Eventos",
    nomeCurto: "Eventos",
    perfil: "empresa",
    perfilLabel: "Para sua empresa",
    icone: "calendar-check",
    resumoCard:
      "Proteção para festas, feiras, shows, congressos e eventos corporativos: responsabilidade civil com o público e terceiros, danos a equipamentos e cancelamento do evento, conforme as condições contratadas.",
    aberturaCotidiano:
      "Quem organiza ou patrocina um evento coordena fornecedores, público, equipamentos de som, luz e prazos apertados. Um imprevisto climático, estrutural ou um acidente com terceiros pode comprometer o orçamento e a responsabilidade dos organizadores.",
    subtitulo:
      "Coberturas sob medida para produtores, empresas patrocinadoras, casas de eventos e organizadores de congressos, feiras e confraternizações.",
    paraQuem: [
      "Produtoras de festas, shows, festivais, corridas e eventos culturais ou esportivos.",
      "Empresas que promovem feiras, exposições, convenções e confraternizações corporativas.",
      "Organizadores que precisam comprovar apólice de responsabilidade civil para liberação de espaços, municípios ou patrocinadores.",
    ],
    oQueProtege: [
      "Responsabilidade Civil do organizador para danos materiais e corporais causados ao público, participantes e terceiros durante montagem, realização e desmontagem, conforme a apólice contratada.",
      "Proteção para equipamentos de som, iluminação, painéis, cenografia e estruturas temporárias utilizadas no evento.",
      "Possibilidade de contratação de cobertura para cancelamento ou adiamento de evento e acidentes pessoais para equipe e convidados, segundo o plano escolhido.",
      "Adequação de limites para exigências específicas de locais de realização, estandes e contratos com fornecedores.",
    ],
    ressalvaCoberturas: RESSALVA_PADRAO,
    porqueCorretora: [
      "Analisamos cronograma de montagem, realização, desmontagem, estimativa de público e exigências do espaço antes de emitir a cotação.",
      "Explicamos em termos objetivos os limites de responsabilidade civil e regras de aceitação para cancelamento ou equipamentos.",
      "Atendemos com agilidade para não atrasar cronogramas de alvarás, contratos e autorizações.",
    ],
    faqs: [
      {
        pergunta: "Com quanto tempo de antecedência preciso contratar o Seguro de Eventos?",
        resposta:
          "O ideal é iniciar a cotação assim que datas, local e formato do evento estiverem definidos, especialmente quando houver cobertura de cancelamento ou exigência contratual do espaço.",
      },
      {
        pergunta: "Eventos corporativos de um dia também podem ser segurados?",
        resposta:
          "Sim. Existem apólices pontuais para congressos, feiras, palestras e confraternizações de curta duração, incluindo montagem e desmontagem.",
      },
      {
        pergunta: "O seguro cobre equipamentos alugados de terceiros?",
        resposta:
          "Conforme as condições contratadas, é possível incluir cobertura específica para equipamentos móveis ou estacionários declarados durante o evento.",
      },
    ],
    whatsappMensagem:
      "Olá! Vim pelo site da Zanella Seguros e quero conversar sobre Seguro de Eventos.",
    relacionadas: ["empresarial", "rc-profissional", "vida-empresarial"],
    heroImage: "/images/seguros/eventos.jpg",
    heroImageAlt:
      "Montagem elegante de evento corporativo e espaço de conferência iluminado ao entardecer no Brasil",
  },
  {
    slug: "nautico",
    nome: "Seguro Náutico",
    nomeCurto: "Náutico",
    perfil: "mar",
    perfilLabel: "Para o mar",
    icone: "anchor",
    resumoCard:
      "Proteção sob medida para lanchas, veleiros, iates e motos aquáticas no litoral catarinense.",
    aberturaCotidiano:
      "Quem navega entre Itajaí, Balneário Camboriú, Porto Belo e todo o litoral catarinense conhece a beleza do mar e a responsabilidade que acompanha cada saída. Da marina à travessia, proteger uma embarcação pede atenção técnica para o casco, os equipamentos e a navegação.",
    subtitulo:
      "Atendimento próximo de quem vive no polo náutico do Sul do país, para embarcações de lazer e passeios.",
    destaqueLitoral:
      "O litoral catarinense reúne algumas das principais marinas, estaleiros e rotas de navegação do Brasil. Estar aqui desde 1992 nos aproxima da realidade de proprietários, marinheiros e gestores náuticos.",
    paraQuem: [
      "Proprietários de lanchas, iates, veleiros e motos aquáticas (jet skis) de uso particular.",
      "Embarcações atracadas em marinas, iate clubes ou vagas secas de Itajaí, Balneário Camboriú, Itapema e de todo o litoral catarinense.",
      "Quem busca proteção tanto durante a navegação em águas brasileiras quanto em guarda na marina e transporte terrestre.",
    ],
    oQueProtege: [
      "Proteção para casco, máquinas, motores e equipamentos fixos da embarcação, conforme as condições contratadas.",
      "Cobertura para responsabilidade civil do proprietário por danos materiais ou corporais causados a terceiros durante a navegação ou manobras.",
      "Opções para remoção de destroços, assistência e salvamento, transporte terrestre e roubo ou furto qualificado total, conforme o produto contratado.",
      "Adequação dos limites de navegação (águas abrigadas, costeira ou alto-mar) ao uso real da embarcação.",
    ],
    ressalvaCoberturas: RESSALVA_PADRAO,
    porqueCorretora: [
      "Conhecemos a rotina das marinas e do litoral catarinense e analisamos com cuidado o histórico, a vistoria e a área de navegação da embarcação.",
      "Verificamos se equipamentos eletrônicos, bote de apoio e cobertura para terceiros estão contemplados corretamente na apólice.",
      "Comparamos opções entre seguradoras especializadas do mercado nacional.",
    ],
    faqs: [
      {
        pergunta: "O Seguro Náutico cobre a embarcação quando ela está guardada na marina?",
        resposta:
          "Sim, em geral a cobertura contempla tanto a permanência no local de guarda declarado (vaga seca ou molhada) quanto a navegação dentro dos limites previstos na apólice, conforme as condições contratadas.",
      },
      {
        pergunta: "Qualquer condutor habilitado pode pilotar a embarcação segurada?",
        resposta:
          "As seguradoras exigem habilitação náutica compatível com a categoria da embarcação e a área de navegação, além do cumprimento das normas da Marinha do Brasil e das regras específicas do contrato.",
      },
      {
        pergunta: "Motos aquáticas também podem ser seguradas?",
        resposta:
          "Sim, existem coberturas específicas para motos aquáticas, considerando tipo de uso, local de guarda e transporte em carreta, conforme aceitação de cada seguradora.",
      },
      {
        pergunta: "A Zanella atende embarcações fora de Santa Catarina?",
        resposta:
          "Sim. Embora nossa sede seja em Itajaí/SC, atendemos proprietários de embarcações em todo o litoral e águas interiores do Brasil.",
      },
    ],
    whatsappMensagem:
      "Olá! Vim pelo site da Zanella Seguros e quero conversar sobre Seguro Náutico.",
    relacionadas: ["automovel", "residencial", "viagem"],
    heroImage: "/images/marina-itajai-entardecer.jpg",
    heroImageAlt:
      "Marina de Itajaí ao entardecer com lanchas e veleiros atracados em águas calmas",
  },
  {
    slug: "consorcios",
    nomeCurto: "Consórcios",
    nome: "Consórcios",
    perfil: "planejamento",
    perfilLabel: "Planejamento e conquistas",
    icone: "compass",
    resumoCard:
      "Planejamento sem juros para imóveis, veículos, embarcações e projetos empresariais.",
    aberturaCotidiano:
      "Nem toda conquista precisa acontecer com pressa ou juros altos de financiamento. Seja para comprar o próximo imóvel, trocar o carro da família, investir em uma embarcação ou ampliar a frota da empresa, o consórcio permite planejar o patrimônio com previsibilidade.",
    subtitulo:
      "Cartas de crédito para imóveis, automóveis, pesados, náutico e serviços, com orientação consultiva sobre grupos e prazos.",
    paraQuem: [
      "Pessoas e famílias que querem comprar, construir ou reformar um imóvel de forma planejada.",
      "Quem deseja trocar de automóvel ou adquirir uma embarcação sem pagar juros de financiamento.",
      "Empresas que planejam renovação de frota, aquisição de galpão ou equipamentos com visão de médio prazo.",
    ],
    oQueProtege: [
      "Planejamento programado com taxa de administração definida em contrato, sem cobrança de juros bancários.",
      "Possibilidade de contemplação por sorteio ou oferta de lances, conforme as regras do grupo e da administradora.",
      "Poder de compra à vista na hora da utilização da carta de crédito aprovada.",
      "Diversidade de prazos e valores por meio das administradoras parceiras e de nossa atuação como Corretora Parceira da Lojacorr Seguros.",
    ],
    ressalvaCoberturas:
      "As regras de contemplação, lances, reajustes e utilização de crédito variam conforme o grupo, a administradora e as condições contratadas.",
    porqueCorretora: [
      "Analisamos seu objetivo e seu fluxo de caixa antes de sugerir um grupo, prazo ou estratégia de lance.",
      "Mostramos com transparência como funcionam taxa de administração, fundo de reserva e índice de correção da carta.",
      "Acompanhamos você desde a adesão ao grupo até a utilização da carta de crédito.",
    ],
    faqs: [
      {
        pergunta: "Como escolher entre consórcio e financiamento?",
        resposta:
          "Se você tem prazo para planejar e quer fugir dos juros, o consórcio costuma ser muito vantajoso. Se precisa do bem imediatamente e não tem lance disponível, avaliamos juntos qual caminho faz mais sentido para o seu orçamento.",
      },
      {
        pergunta: "Consórcio tem seguro incluído?",
        resposta:
          "Muitos grupos oferecem seguro prestamista opcional ou previsto em regulamento. Explicamos todos os itens da parcela antes da assinatura.",
      },
      {
        pergunta: "Posso usar consórcio para imóveis em Itajaí, Balneário Camboriú, Itapema ou outras cidades?",
        resposta:
          "Sim. A carta de crédito imobiliário pode ser utilizada para aquisição em todo o território nacional, respeitando os critérios da administradora.",
      },
    ],
    whatsappMensagem:
      "Olá! Vim pelo site da Zanella Seguros e quero conversar sobre Consórcios.",
    relacionadas: ["residencial", "automovel", "nautico"],
    heroImage: "/images/seguros/consorcios.jpg",
    heroImageAlt:
      "Casal brasileiro planejando conquistas à mesa com caderno e café em casa",
  },
];

export function getModalidadeBySlug(slug: string): ModalidadeSeguro | undefined {
  return MODALIDADES_SEGURO.find((m) => m.slug === slug);
}

export function getModalidadesByPerfil(
  perfil: PerfilSeguro
): ModalidadeSeguro[] {
  return MODALIDADES_SEGURO.filter((m) => m.perfil === perfil);
}
