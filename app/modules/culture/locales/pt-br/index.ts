import type { CultureItem, CultureItemKey } from '../../types'

// Textos das dicas culturais (ver CultureHint.vue). Uma entrada por elemento da
// ilustração. Curtos de propósito: 2 a 3 frases, em tom de "você sabia?".
const items: Record<CultureItemKey, CultureItem> = {
  sol: {
    title: 'O primeiro sol das Américas',
    text: 'A Ponta do Seixas, em João Pessoa, é o ponto mais oriental da América continental. Por isso a cidade é conhecida como Porta do Sol: é aqui que o continente vê o dia nascer primeiro.',
  },
  farol: {
    title: 'Farol do Cabo Branco',
    text: 'Inaugurado em 1972, fica na falésia do Cabo Branco, perto da Ponta do Seixas, e é um dos símbolos de João Pessoa. Bem ao lado está a Estação Cabo Branco, a única obra de Oscar Niemeyer na cidade.',
  },
  azulejo: {
    title: 'Azulejos de Portugal',
    text: 'Os azulejos portugueses, em tons de azul, enfeitam igrejas e casarões do Centro Histórico de João Pessoa. O conjunto franciscano do Centro Cultural São Francisco é tombado pelo Iphan desde 1952.',
  },
  centroHistorico: {
    title: 'Centro Histórico de 1585',
    text: 'João Pessoa foi fundada em 1585 e nasceu de costas para o mar, ao contrário de outras capitais litorâneas. O centro histórico reúne igrejas barrocas, como a de São Francisco, e casarões coloniais.',
  },
  mandacaru: {
    title: 'Mandacaru, símbolo do sertão',
    text: 'Cacto da caatinga que resiste a longas secas. Uma crença sertaneja diz que, quando o mandacaru floresce, a chuva está chegando, como Luiz Gonzaga cantou em "Xote das Meninas".',
  },
  renda: {
    title: 'Renda renascença',
    text: 'O zigue-zague lembra os bordados do sertão. A renda renascença do Cariri paraibano, feita à mão pelas rendeiras, foi declarada patrimônio cultural imaterial da Paraíba em 2021.',
  },
  agave: {
    title: 'Agave, o sisal',
    text: 'O agave, também chamado de sisal, veio do México e se adaptou ao semiárido nordestino. A Paraíba foi grande produtora da fibra, que chegou a ser chamada de "ouro verde da Paraíba".',
  },
}

export default {
  // Prefixo do rótulo lido por leitores de tela: "Saiba mais: Farol do Cabo Branco".
  learnMore: 'Saiba mais',
  eyebrow: 'Você sabia?',
  items,
}
