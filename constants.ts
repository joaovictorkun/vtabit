import { ServiceItem, PricingPackage, Testimonial } from './types';

export const WHATSAPP_NUMBER = "5528999328644";
export const WHATSAPP_MSG = "Olá VTAbit, vim pelo site e gostaria de saber mais sobre seus serviços.";

export const SERVICES: ServiceItem[] = [
  {
    id: 'traffic',
    title: 'Gestão de Tráfego Pago',
    subtitle: 'O Fim do "Achismo" e o Início da Escalada',
    description: 'Sua verba de marketing merece decisões inteligentes. Aplicamos a Gestão de Tráfego com base em Dados para eliminar gastos desnecessários e direcionar cada centavo ao público que realmente compra.',
    fullDescription: 'O tráfego pago não é sobre gastar dinheiro, é sobre comprar dados e vendas. Na VTAbit, nossa metodologia proprietária analisa o comportamento do seu consumidor para colocar sua oferta na frente de quem já está com o cartão na mão. Não esperamos a sorte; criamos a demanda.',
    benefits: [
      'Segmentação Laser: Atingimos exatamente seu público-alvo.',
      'Otimização Diária: Monitoramos suas campanhas todos os dias.',
      'Dashboard Transparente: Você vê para onde vai cada centavo.',
      'Escalabilidade: Estratégias prontas para aumentar o investimento conforme o retorno cresce.'
    ],
    process: [
      '1. Análise de Mercado e Concorrência',
      '2. Configuração de Tags e Pixel (Rastreamento)',
      '3. Criação de Anúncios Persuasivos (Copy + Design)',
      '4. Lançamento e Otimização Contínua'
    ],
    ctaMessage: 'Olá! Gostaria de escalar minhas vendas com Tráfego Pago.',
    price: 'R$397/mês',
    deliveryTime: '4 dias',
    features: ['Google Ads & Social Ads', 'Foco em Performance', 'Relatórios de Dados'],
    iconType: 'chart'
  },
  {
    id: 'sites',
    title: 'Sites Profissionais',
    subtitle: 'Seu Vendedor Digital 24 Horas por Dia',
    description: 'Não criamos apenas páginas bonitas. Desenvolvemos Sites com foco em Vendas e conversão. Cada elemento é pensado para guiar o visitante rumo à compra.',
    fullDescription: 'Ter um site lento ou confuso é o mesmo que fechar a porta na cara do cliente. Nossos sites são desenvolvidos com tecnologia de ponta para carregar instantaneamente e persuadir o visitante. Utilizamos gatilhos mentais visuais e uma arquitetura de informação que transforma curiosos em compradores.',
    benefits: [
      'Velocidade Extrema: Carregamento otimizado para não perder visitas.',
      'Design Responsivo: Perfeito em celulares, tablets e desktops.',
      'SEO Friendly: Estrutura preparada para ser encontrada no Google.',
      'Sem Mensalidade: O site é seu, sem taxas escondidas.'
    ],
    process: [
      '1. Briefing e Identidade Visual',
      '2. Estruturação e Wireframe',
      '3. Desenvolvimento e Otimização',
      '4. Entrega e Treinamento Básico'
    ],
    ctaMessage: 'Olá! Preciso de um Site Profissional que venda por mim.',
    price: 'R$597 (Único)',
    deliveryTime: '4 dias',
    features: ['Design Focado em Vendas', 'Sem Mensalidade (R$0)', 'Otimizado para Mobile'],
    iconType: 'code'
  },
  {
    id: 'automation',
    title: 'Automação de Atendimento (IA)',
    subtitle: 'Vendas no Piloto Automático',
    description: 'Chega de perder vendas por demora no WhatsApp! Nossa IA agiliza o atendimento, qualifica leads, responde dúvidas frequentes e direciona vendas.',
    fullDescription: 'O consumidor moderno não espera. Se você demora 10 minutos para responder, ele compra do concorrente. Nossa Automação com Inteligência Artificial atende instantaneamente, entende o contexto, tira dúvidas e até agenda reuniões ou fecha vendas simples, funcionando 24 horas por dia, 7 dias por semana.',
    benefits: [
      'Atendimento Imediato: Resposta em segundos, 24/7.',
      'Qualificação Automática: Filtra curiosos de compradores reais.',
      'Recuperação de Vendas: Envia mensagens automáticas para quem sumiu.',
      'Redução de Custo: Diminua a necessidade de uma equipe de suporte gigante.'
    ],
    process: [
      '1. Mapeamento de Fluxo de Conversa',
      '2. Configuração da IA e Respostas',
      '3. Testes de Cenários',
      '4. Implementação e Acompanhamento'
    ],
    ctaMessage: 'Olá! Quero automatizar meu WhatsApp com IA.',
    price: 'R$1.349,99 (Único)',
    maintenance: 'Manutenção: R$200/mês',
    deliveryTime: '4 dias',
    features: ['Atendimento 24/7', 'Qualificação de Leads', 'IA Avançada'],
    iconType: 'brain'
  },
  {
    id: 'funnel',
    title: 'Funil de Vendas',
    subtitle: 'O Mapeamento da Jornada de Compra',
    description: 'O funil é o caminho desenhado para o lucro. Mapeamos a jornada completa do seu cliente. Você saberá exatamente onde seu cliente está e qual a mensagem certa.',
    fullDescription: 'Vender não é sorte, é processo. O Funil de Vendas organiza a jornada do seu cliente desde o momento que ele "descobre" sua marca até o pós-venda. Criamos etapas lógicas e previsíveis para aumentar sua taxa de conversão e o LTV (Lifetime Value) do cliente.',
    benefits: [
      'Previsibilidade de Receita: Saiba quanto vai entrar no caixa.',
      'Maior Taxa de Conversão: Abordagem certa na hora certa.',
      'Automação de Processos: Menos trabalho manual, mais estratégia.',
      'Fidelização: Estratégias para fazer o cliente comprar de novo.'
    ],
    process: [
      '1. Diagnóstico do Negócio',
      '2. Desenho da Jornada do Cliente',
      '3. Definição de Canais e Mensagens',
      '4. Implementação da Estrutura'
    ],
    ctaMessage: 'Olá! Gostaria de estruturar meu Funil de Vendas.',
    price: 'R$600,90 (Único)',
    deliveryTime: '4 dias',
    features: ['Estratégia Clara', 'Previsibilidade', 'Maximização de Leads'],
    iconType: 'funnel'
  }
];

export const PACKAGES: PricingPackage[] = [
  {
    id: 'marketing_site',
    name: 'Marketing + Site',
    description: 'Tráfego Contínuo + Seu Vendedor Digital 24h',
    price: 'R$749,99',
    features: ['Gestão de Tráfego', 'Criação de Site Profissional', 'Entrega em 4 dias'],
    highlight: false
  },
  {
    id: 'quick_sales',
    name: 'Vendas Rápidas',
    description: 'Site, Funil Estruturado e Marketing Acelerado',
    price: 'R$949',
    features: ['Site Otimizado', 'Funil de Vendas', 'Gestão de Tráfego', 'Entrega em 4 dias'],
    highlight: true
  },
  {
    id: 'premium',
    name: 'Premium Completo',
    description: 'Marketing, Automação de Ponta e Site Profissional',
    price: 'R$1.898,90',
    features: ['Tudo do pacote Vendas Rápidas', 'Automação c/ IA (WhatsApp)', 'Suporte Prioritário'],
    highlight: false
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    name: "Ana S.",
    role: "Empresária - Varejo",
    content: "A consultoria mudou o jogo da minha loja. Antes eu gastava rios de dinheiro no Instagram sem retorno. Com o tráfego da VTAbit, minhas vendas dobraram no primeiro mês!",
    stars: 5
  },
  {
    id: 2,
    name: "Carlos M.",
    role: "Prestador de Serviços",
    content: "O site ficou incrível, muito rápido e profissional. Mas o melhor foi a automação do WhatsApp. Agora não perco mais clientes de madrugada. Recomendo demais!",
    stars: 5
  },
  {
    id: 3,
    name: "Fernanda L.",
    role: "Clínica de Estética",
    content: "Profissionais extremamente qualificados. O funil de vendas que montaram para a clínica trouxe uma previsibilidade que eu nunca tive. Investimento que vale cada centavo.",
    stars: 5
  },
  {
    id: 4,
    name: "Ricardo J.",
    role: "E-commerce",
    content: "Agilidade impressionante. Prometeram 4 dias e cumpriram. O suporte é atencioso e as campanhas de Google Ads estão voando. Parabéns à equipe.",
    stars: 5
  }
];