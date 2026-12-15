/**
 * Fonte única de conteúdo da landing. Todo texto editável vive aqui —
 * os componentes só fazem layout. Para trocar copy, preço ou contato,
 * mexa neste arquivo e rode `npm run build`.
 */

export const contact = {
  email: 'contato@fbtech.ia.br',
  // Mesmo contato comercial da landing apuracaoassistida.ia.br
  phone: '(62) 98346-2443',
  phoneRaw: '5562983462443',
  whatsapp:
    'https://wa.me/5562983462443?text=Ol%C3%A1%21%20Vim%20pelo%20site%20da%20FBTECHIA%20e%20quero%20saber%20mais.',
  city: 'Goiânia, GO — Brasil',
  legalName: 'FBTECHIA',
  cnpj: '38.149.716/0001-28',
  site: 'fbtech.ia.br',
}

// Administrativo da FBTECHIA (sistema FB_FBTAX_CLOUD): login da equipe.
export const adminUrl = 'https://app.fbtech.ia.br'

export const social = [
  { label: 'YouTube', handle: '@FbTechIA', url: 'https://www.youtube.com/@FbTechIA', icon: 'youtube' as const },
  { label: 'Instagram', handle: '@fbtechia', url: 'https://www.instagram.com/fbtechia/', icon: 'instagram' as const },
]

export const nav = [
  { label: 'Soluções', href: '#solucoes' },
  { label: 'Clientes', href: '#clientes' },
  { label: 'Reforma Tributária', href: '#reforma' },
  { label: 'Como trabalhamos', href: '#abordagem' },
  { label: 'Planos', href: '#planos' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Portfólio', href: '/portfolio/' },
]

export const hero = {
  title: 'Tecnologia e IA que resolvem',
  titleAccent: 'problemas reais de operação',
  subtitle:
    'Construímos soluções sob medida. Entregamos uma plataforma inteligente que processa o volume real da sua empresa e entrega decisão — não relatório. Adeus, planilhas.',
  primaryCta: { label: 'Falar com um especialista', href: '#contato' },
  secondaryCta: { label: 'Ver nossas soluções', href: '#solucoes' },
}

// Números conferidos contra os repositórios dos produtos. Ao alterar,
// confirme que o dado continua verdadeiro — é a parte do site que mais
// rápido envelhece.
export const stats = [
  { value: '6', label: 'módulos próprios em operação' },
  { value: '3', label: 'ERPs integrados: Winthor, Oracle e SAP' },
  { value: '9', label: 'centros de distribuição atendidos' },
  { value: '2026', label: 'prontos para a Reforma Tributária' },
]

export type Product = {
  name: string
  tagline: string
  description: string
  bullets: string[]
  status: 'Em produção' | 'Em desenvolvimento' | 'Piloto'
  icon: 'receipt' | 'gauge' | 'boxes' | 'chartPie' | 'fileCheck' | 'calculator' | 'settings' | 'package'
  url?: string
  /** Texto do link do card. Padrão: "Acessar módulo" (ou "Abrir painel" nos subtle). */
  linkLabel?: string
  /** Card de menor destaque: sem selo de status e sem lista de recursos. */
  subtle?: boolean
}

// A plataforma que hospeda os módulos. Deixou de ser um card próprio porque
// duplicava o que os módulos já dizem — virou o guarda-chuva da seção.
export const platform = {
  name: 'FbTech',
  url: 'https://app.fbtech.ia.br',
}

export const products: Product[] = [
  {
    name: 'FB Apuração',
    tagline: 'Apuração assistida de CBS e IBS',
    description:
      'Apuração assistida da Reforma Tributária integrada à Receita Federal. Importa os XMLs de NF-e de entrada e saída em lote, apura CBS e IBS na regra vigente da transição e simula o efeito da nova carga antes que ele apareça no resultado.',
    bullets: [
      'Importação em lote de XMLs de NF-e (entradas e saídas)',
      'Apuração de CBS/IBS integrada à API da Receita Federal',
      'Leitura de SPED de gigabytes em segundos',
      'Consulta por linguagem natural sobre a base apurada',
    ],
    status: 'Piloto',
    icon: 'fileCheck',
    // Site do produto (landing comercial); o sistema em si fica em apuracao.fbtech.ia.br.
    url: 'https://apuracaoassistida.ia.br',
    linkLabel: 'Conhecer o produto',
  },
  {
    name: 'FB Simulador',
    tagline: 'Simulação fiscal da Reforma Tributária',
    description:
      'Mostra o efeito da nova carga sobre a operação antes que ele apareça no resultado: simula CBS e IBS por produto, por filial e por cliente, e aponta onde a margem aperta e onde abre crédito.',
    bullets: [
      'Simulação de CBS/IBS por produto e por filial',
      'Impacto na margem antes da mudança entrar em vigor',
      'Identificação de créditos que o regime antigo travava',
      'Comparativo entre o regime atual e o da transição',
    ],
    status: 'Em produção',
    icon: 'calculator',
    url: 'https://simulador.fbtech.ia.br',
  },
  {
    name: 'FB Farol',
    tagline: 'Semáforo de metas para força de vendas',
    description:
      'Farol de vendas para distribuidoras que operam com força de vendas em campo. Mostra ao gestor, em segundos, quem está batendo meta e quem não está — com drill-down de Diretoria até cliente e produto.',
    bullets: [
      'Hierarquia Diretoria → GGV → Supervisor → RCA → Cliente → Produto',
      'Indicadores de positivação, mix de itens e faturado vs transmitido',
      'Clientes sem venda aparecem no painel — não somem da conta',
      'Acesso web autenticado e URL pública para o RCA em campo',
    ],
    status: 'Em produção',
    icon: 'gauge',
    url: 'https://faroljc.fbtech.ia.br',
  },
  {
    name: 'FB SmartPick',
    tagline: 'Recalibração de picking em centros de distribuição',
    description:
      'Automatiza a recalibração de endereços de picking em CDs que operam com WMS Winthor (Totvs) ou SAP S/4HANA, eliminando parada de separador por endereço subcalibrado e desperdício de área por supercalibração.',
    bullets: [
      'Importação de dados do WMS via CSV',
      'Cálculo de calibragem por giro real do item',
      'Fim da espera por resuprimento no meio da separação',
      'Recuperação de área útil no CD',
    ],
    status: 'Em produção',
    icon: 'boxes',
    url: 'https://smartpick.fbtech.ia.br',
  },
  {
    name: 'Suprimentools',
    tagline: 'Gestão de estoque e suprimentos pelo celular',
    description:
      'Substitui a planilha de almoxarifado por um sistema que toda a equipe usa: catálogo com foto tirada no celular, pedidos como num e-commerce e movimentações sempre com documento e aprovação. Atende obras, indústria, facilities e qualquer operação com estoque.',
    bullets: [
      'Pedidos com carrinho, aprovação do almoxarife e baixa automática',
      'Toda entrada, saída e transferência com documento e histórico auditável',
      'Cadastro com foto pelo celular, sem app para instalar',
      'Importação do catálogo por planilha Excel',
    ],
    status: 'Em produção',
    icon: 'package',
    url: 'https://suprimentools.com',
    linkLabel: 'Conhecer o produto',
  },
  {
    name: 'FB Controladoria',
    tagline: 'Automação dos processos de controladoria',
    description:
      'Substitui a controladoria operada em Excel por processo automatizado: montagem de DRE gerencial, auditoria de ações de rebaixa de preço e conferências recorrentes, direto das extrações do ERP.',
    bullets: [
      'DRE gerencial montada automaticamente',
      'Auditoria de Ação 201 (rebaixa de preço)',
      'Trilha de carga que aponta divergências na base',
      'Comparativo entre exercícios',
    ],
    status: 'Em desenvolvimento',
    icon: 'chartPie',
  },
  {
    name: 'Administrativo',
    tagline: 'Gestão da plataforma',
    description:
      'Painel de administração da plataforma: cadastro de empresas e filiais, licenças, usuários e comunicados. Acesso restrito — não é módulo comercializado à parte.',
    bullets: [],
    status: 'Em produção',
    icon: 'settings',
    url: 'https://app.fbtech.ia.br/admin',
    subtle: true,
  },
]

export type Client = {
  name: string
  url: string
  domain: string
  scopeLabel: string
  description: string
  solutions: string[]
}

// Clientes reais em produção. Só entra aqui quem está no ar — e só com o
// escopo que de fato usa. Nada de logo decorativo.
export const clients: Client[] = [
  {
    name: 'JC Distribuição',
    url: 'https://www.jcdistribuicao.com.br',
    domain: 'jcdistribuicao.com.br',
    scopeLabel: 'Operação completa',
    description:
      'Atendida ponta a ponta: fiscal, força de vendas, centro de distribuição e controladoria rodam sobre plataformas nossas, integradas ao ERP que a operação já usava. O FB SmartPick foi implantado em 2 meses e melhorou muito a operação de picking; agora o FB Farol está sendo configurado junto com o IOVENDAS, no mesmo aparelho do RCA.',
    solutions: [
      'FB Farol',
      'FB SmartPick',
      'FB Simulador',
      'FB Controladoria',
      'FB Apuração (piloto)',
    ],
  },
  {
    name: 'Ferreira Costa',
    url: 'https://www.ferreiracosta.com',
    domain: 'ferreiracosta.com',
    scopeLabel: 'Reforma Tributária',
    description:
      'Piloto do FB Apuração para a Reforma Tributária: CBS e IBS apurados na regra vigente da transição, a partir dos XMLs de NF-e da operação e integrados à Receita Federal.',
    solutions: ['FB Apuração (piloto)'],
  },
]

export const clientsSection = {
  eyebrow: 'Clientes',
  title: 'Quem já opera',
  titleAccent: 'com a gente',
  description:
    'Operações reais, em produção, com volume de verdade passando pelas plataformas.',
}

export const approach = [
  {
    title: 'Domínio antes de código',
    description:
      'Antes de escrever qualquer linha, mapeamos o processo real — as planilhas, as rotinas do ERP, os contornos que a equipe já inventou. Software que ignora o processo vira mais um sistema abandonado.',
  },
  {
    title: 'IA onde ela ganha',
    description:
      'Usamos inteligência artificial onde ela realmente reduz trabalho: classificação fiscal, leitura de documento, detecção de divergência e apoio à decisão. Não colamos um chat na tela para dizer que temos IA.',
  },
  {
    title: 'Performance como requisito',
    description:
      'Nossos motores são escritos em Go e processam arquivos de gigabytes em segundos. Se o analista espera, a ferramenta perdeu. Volume real da sua empresa, não volume de demonstração.',
  },
  {
    title: 'Entrega em dias, não meses',
    description:
      'Plataformas em produção com infraestrutura pronta — autenticação, multi-tenant, integrações de ERP. Você começa a operar rápido e evolui a partir do que já funciona.',
  },
]

export const reforma = {
  eyebrow: 'Reforma Tributária',
  title: 'A maior mudança fiscal em décadas já começou',
  description:
    'O período de transição exige apuração paralela, revisão de cadastro e recálculo de preço. Empresas que se adaptam primeiro conquistam vantagem; as que deixam para depois pagam em multa e retrabalho.',
  highlights: [
    {
      title: 'Conformidade contínua',
      description:
        'Sua apuração acompanha a legislação conforme ela muda ao longo da transição, sem depender de planilha atualizada na mão.',
    },
    {
      title: 'Oportunidade de crédito',
      description:
        'O novo modelo de não cumulatividade abre créditos que o regime antigo travava. Identificamos onde eles estão na sua operação.',
    },
    {
      title: 'Impacto no preço',
      description:
        'Simulamos o efeito da nova carga sobre a sua margem por produto e por cliente, antes que ele apareça no resultado.',
    },
  ],
}

export const plan = {
  eyebrow: 'Planos',
  title: 'Comece pelo que dói mais',
  description:
    'Contratação por empresa. Escopo e preço se ajustam ao porte da operação e ao número de CNPJs do grupo.',
  // Preço saiu da vitrine: o valor varia com porte e número de CNPJs, e o
  // número cru sem contexto ancorava a conversa antes do diagnóstico.
  pitch: 'Faça como os maiores',
  pitchAccent: 'em seu segmento',
  pitchNote:
    'Os nomes logo acima já operam com as nossas plataformas. Uma conversa costuma ser suficiente para saber se faz sentido para a sua operação.',
  includes: [
    'Acesso completo à plataforma contratada',
    'Atualizações automáticas de legislação',
    'Dashboards e relatórios personalizados',
    'Integração com o ERP que você já usa',
    'Suporte por WhatsApp, e-mail e telefone',
    'Treinamento da sua equipe',
    'Backup automático e segurança de dados',
    'Consultoria mensal de acompanhamento',
  ],
  guarantee:
    'Sem fidelidade forçada. As condições de aviso prévio ficam explícitas em contrato, antes da assinatura.',
  cta: { label: 'Solicitar proposta', href: '#contato' },
}

export const faq = [
  {
    q: 'Vocês vendem software pronto ou desenvolvem sob medida?',
    a: 'Os dois. A plataforma FbTech reúne módulos em produção — FB Apuração, FB Simulador, FB Farol, FB SmartPick e Suprimentools — que atendem casos recorrentes, e desenvolvemos módulos específicos quando o processo do cliente exige. A maior parte dos nossos projetos começa com um módulo existente e cresce com o que é próprio daquela operação.',
  },
  {
    q: 'Integram com qual ERP?',
    a: 'Já operamos integrados a Winthor (Totvs/PC Sistemas), Oracle e SAP S/4HANA. Para outros ERPs, avaliamos a integração na fase de diagnóstico — o padrão é uma ponte que lê o ERP sem interferir na operação dele.',
  },
  {
    q: 'Qual o prazo de implementação?',
    a: 'Dias, não meses. A infraestrutura já existe — autenticação, multi-tenant, integrações. O que leva tempo é entender o seu processo e mapear os dados, e isso corre em paralelo à implantação.',
  },
  {
    q: 'Onde ficam hospedados os dados?',
    a: 'Em infraestrutura em nuvem sob nossa gestão, com backup automático e isolamento por cliente (multi-tenant). Para clientes que exigem, avaliamos deploy on-premise — os sistemas são containerizados justamente para permitir isso.',
  },
  {
    q: 'Posso cancelar quando quiser?',
    a: 'Pode. Não trabalhamos com fidelidade forçada. As condições de aviso prévio ficam explícitas em contrato antes da assinatura.',
  },
]

export const finalCta = {
  title: 'Vamos olhar a sua operação',
  description:
    'Uma conversa de 30 minutos costuma ser suficiente para saber se temos algo que resolve o seu problema — e para dizer com franqueza quando não temos.',
}
