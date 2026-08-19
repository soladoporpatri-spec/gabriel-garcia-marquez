export interface SlideData {
  id: string;
  section: string;
  sectionIndex: number;
  title: string;
  subtitle?: string;
  content: string[];
  backgroundImage: string;
  overlayColor: string;
  accentColor: string;
  layout: 'hero' | 'left' | 'right' | 'center' | 'split';
}

import marleyDitadura from './imagens/marleyditadura.avif';
import yutaManifestation from './imagens/yuta-complete-manifestation-1280x640.jpg';
import berserkImage from './imagens/Berserk.jpg';
import imageFinal from './imagens/imagefinal.avif';
import mikasaFinal from './imagens/Mikasafinal.avif';
import direitosSimbolo from './imagens/Direitosimbolo.jpg';

export const slides: SlideData[] = [
  // ===== CAPA =====
  {
    id: 'capa',
    section: 'Início',
    sectionIndex: 0,
    title: 'Gabriel García Márquez',
    subtitle: '1927 - 2014',
    content: [
      'O escritor que imbuiu a história de sua nação em suas obras.',
      'Apresentação por Patrício Paulo Sousa Cunha',
    ],
    backgroundImage: 'https://images.pexels.com/photos/11815901/pexels-photo-11815901.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=1920',
    overlayColor: 'from-black/70 via-black/50 to-black/70',
    accentColor: '#c9a94e',
    layout: 'hero',
  },

  // ===== BIOGRAFIA - 4 seções =====
  {
    id: 'bio-1',
    section: 'Biografia',
    sectionIndex: 1,
    title: 'Infância em Aracataca',
    subtitle: '1927 - 1940',
    content: [
      'Gabriel García Márquez nasceu em 6 de março de 1927, em Aracataca, na Colômbia. Durante a infância, foi criado principalmente pelos avós maternos, que tiveram grande influência em sua literatura.',
      'Seu avô contava histórias sobre guerras e política colombiana, enquanto sua avó narrava lendas e acontecimentos sobrenaturais com naturalidade, algo que mais tarde moldaria seu estilo de escrita e daria origem ao chamado realismo mágico.',
    ],
    backgroundImage: 'https://images.pexels.com/photos/18823845/pexels-photo-18823845.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=1920',
    overlayColor: 'from-gabo-green-dark/85 via-gabo-green-dark/60 to-black/70',
    accentColor: '#2d4a3e',
    layout: 'left',
  },
  {
    id: 'bio-2',
    section: 'Biografia',
    sectionIndex: 1,
    title: 'Do Direito ao Jornalismo',
    subtitle: '1947 – 1960',
    content: [
      'Em 1947, começou a estudar Direito na Universidade Nacional da Colômbia, mas não concluiu o curso. Seu verdadeiro interesse era a literatura e o jornalismo.',
      'Trabalhou em importantes jornais colombianos, como El Universal, El Heraldo e El Espectador, além de atuar como correspondente internacional. Essas experiências afiaram sua capacidade narrativa e seu olhar para a realidade social.',
    ],
    backgroundImage: direitosSimbolo,
    overlayColor: 'from-gabo-brown/85 via-gabo-brown/60 to-black/70',
    accentColor: '#5c4a3a',
    layout: 'right',
  },
  {
    id: 'bio-3',
    section: 'Biografia',
    sectionIndex: 1,
    title: 'Consagração Literária',
    subtitle: '1967',
    content: [
      'Sua carreira como escritor ganhou destaque em 1967, com a publicação de Cem Anos de Solidão, obra que alcançou sucesso mundial e o tornou um dos principais escritores da América Latina.',
      'Seu estilo ficou conhecido pelo realismo mágico, que mistura acontecimentos fantásticos com situações da realidade, tratando o extraordinário com a mesma naturalidade que sua avó tratava as lendas de Aracataca.',
    ],
    backgroundImage: '/assets/consagracao-literaria-livros.jpg',
    overlayColor: 'from-gabo-sepia/85 via-gabo-sepia/60 to-black/70',
    accentColor: '#704214',
    layout: 'left',
  },
  {
    id: 'bio-4',
    section: 'Biografia',
    sectionIndex: 1,
    title: 'Nobel e Legado',
    subtitle: '1982 - 2014',
    content: [
      'Na vida pessoal, casou-se com Mercedes Barcha em 1958, com quem teve dois filhos, Rodrigo e Gonzalo. Mercedes acompanhou e apoiou García Márquez durante toda a sua trajetória profissional.',
      'Em 1982, recebeu o Prêmio Nobel de Literatura, o maior reconhecimento de sua carreira. García Márquez passou seus últimos anos na Cidade do México, onde morreu em 17 de abril de 2014, aos 87 anos, deixando um enorme legado para a literatura mundial.',
    ],
    backgroundImage: '/assets/nobel-legado-gabriel.jpg',
    overlayColor: 'from-black/80 via-black/55 to-gabo-gold/20',
    accentColor: '#c9a94e',
    layout: 'right',
  },

  // ===== CONTEXTO HISTÓRICO - 3 seções =====
  {
    id: 'ctx-1',
    section: 'Contexto Histórico',
    sectionIndex: 2,
    title: 'A Guerra dos Mil Dias e o Massacre das Bananeiras',
    subtitle: '1899 - 1928',
    content: [
      'García Márquez viveu em um período marcado por conflitos políticos, violência e desigualdade na Colômbia e na América Latina. A Guerra dos Mil Dias (1899 - 1902), embora anterior ao seu nascimento, foi contada por seu avô, que participou diretamente do conflito. Essas histórias depois inspiraram elementos centrais de Cem Anos de Solidão.',
      'Em 1928, ocorreu o Massacre das Bananeiras, quando trabalhadores de plantações de banana que protestavam por melhores condições foram brutalmente reprimidos pelo Exército colombiano. García Márquez usou esse episódio em sua obra-prima para representar a exploração dos trabalhadores, a violência institucional e o apagamento da memória histórica.',
    ],
    backgroundImage: 'https://images.pexels.com/photos/29795774/pexels-photo-29795774.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=1920',
    overlayColor: 'from-gabo-red/80 via-black/65 to-black/80',
    accentColor: '#8b2500',
    layout: 'left',
  },
  {
    id: 'ctx-2',
    section: 'Contexto Histórico',
    sectionIndex: 2,
    title: 'O Bogotazo e La Violencia',
    subtitle: '1948',
    content: [
      'Em 1948, ocorreu o Bogotazo, uma grande revolta popular após o assassinato do líder político Jorge Eliécer Gaitán. O episódio deu início a um período terrível conhecido como La Violencia, marcado por conflitos sangrentos entre liberais e conservadores.',
      'García Márquez viveu nesse ambiente de instabilidade e levou para suas obras temas como guerras civis, injustiça, violência política e abuso de poder. Elementos assim aparecem de forma recorrente em praticamente toda sua produção literária.',
    ],
    backgroundImage: 'https://images.pexels.com/photos/13263075/pexels-photo-13263075.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=1920',
    overlayColor: 'from-black/80 via-gabo-brown/60 to-black/80',
    accentColor: '#5c4a3a',
    layout: 'right',
  },
  {
    id: 'ctx-3',
    section: 'Contexto Histórico',
    sectionIndex: 2,
    title: 'Ditaduras e a Voz da América Latina',
    subtitle: 'Século XX',
    content: [
      'Além dos conflitos colombianos, a América Latina do século XX foi marcada por ditaduras, censura e governos autoritários em diversos países. Essas realidades influenciaram García Márquez direta e indiretamente.',
      'Ele utilizou a literatura para representar os problemas reais da sociedade latino-americana, misturando história, realidade e elementos fantásticos numa forma única de denúncia e resistência. Sua escrita deu voz a um continente inteiro.',
    ],
    backgroundImage: marleyDitadura,
    overlayColor: 'from-black/85 via-black/65 to-gabo-green-dark/70',
    accentColor: '#2d4a3e',
    layout: 'center',
  },

  // ===== CEM ANOS DE SOLIDÃO - 2 seções =====
  {
    id: 'cas-1',
    section: 'Cem Anos de Solidão',
    sectionIndex: 3,
    title: 'A Saga dos Buendía',
    subtitle: 'Resumo da Obra',
    content: [
      'Publicado em 1967, Cem Anos de Solidão acompanha cerca de cem anos da família Buendía, fundadora da cidade fictícia de Macondo. José Arcadio Buendía e Úrsula Iguarán fundam a cidade, e ao longo de várias gerações, a família enfrenta amores, guerras, conflitos políticos, tragédias e acontecimentos sobrenaturais.',
      'Muitos nomes e comportamentos se repetem entre os descendentes, criando a ideia de que a família está presa em um ciclo. Macondo também passa por grandes transformações, a chegada de novas tecnologias, guerras civis e de uma companhia bananeira. Após um massacre e vários acontecimentos trágicos, a cidade entra em decadência.',
      'No final, Aureliano Babilônia decifra os manuscritos de Melquíades e descobre que toda a história da família já estava escrita, enquanto Macondo desaparece para sempre.',
    ],
    backgroundImage: yutaManifestation,
    overlayColor: 'from-gabo-green-dark/85 via-black/60 to-gabo-sepia/60',
    accentColor: '#c9a94e',
    layout: 'left',
  },
  {
    id: 'cas-2',
    section: 'Cem Anos de Solidão',
    sectionIndex: 3,
    title: 'Análise da Obra',
    subtitle: 'Estrutura, Linguagem e Personagens',
    content: [
      'Tempo e espaço: O tempo é cíclico. Acontecimentos e comportamentos se repetem ao longo das gerações. Macondo, cidade fictícia inspirada na infância de García Márquez, pode representar simbolicamente toda a América Latina.',
      'Linguagem e narrador: A obra utiliza o realismo mágico, misturando o fantástico com o cotidiano e tratando tudo com naturalidade. O narrador está em terceira pessoa e é onisciente, conhecendo pensamentos, passado e futuro dos personagens.',
      'Personagens principais: José Arcadio Buendía e Úrsula Iguarán fundam Macondo. O Coronel Aureliano Buendía participa de guerras civis; José Arcadio Segundo presencia o massacre dos trabalhadores; Aureliano Babilônia decifra os manuscritos de Melquíades, personagem ligado à memória e ao destino da família.',
      'Contexto histórico na obra: As guerras do Coronel Aureliano lembram os conflitos entre liberais e conservadores, e o massacre dos trabalhadores da companhia bananeira é inspirado no Massacre das Bananeiras de 1928.',
    ],
    backgroundImage: berserkImage,
    overlayColor: 'from-gabo-sepia/85 via-black/65 to-gabo-brown/70',
    accentColor: '#e8d48b',
    layout: 'right',
  },

  // ===== CRÔNICA DE UMA MORTE ANUNCIADA - 2 seções =====
  {
    id: 'cma-1',
    section: 'Crônica de uma Morte Anunciada',
    sectionIndex: 4,
    title: 'A Morte Anunciada de Santiago Nasar',
    subtitle: 'Resumo e Estrutura',
    content: [
      'Publicado em 1981, Crônica de uma Morte Anunciada mistura características literárias com elementos do jornalismo investigativo, inspirado parcialmente em um crime real ocorrido na Colômbia em 1951.',
      'A história acompanha Santiago Nasar, um jovem que será assassinado pelos irmãos Pedro e Pablo Vicario. Tudo começa após o casamento de Ángela Vicario com Bayardo San Román, que descobre que Ángela não era virgem e a devolve para sua família. Pressionada a revelar um nome, ela acusa Santiago.',
      'Os irmãos não escondem suas intenções e avisam diversas pessoas, mas por falhas de comunicação, coincidências e omissões, ninguém consegue alertar Santiago a tempo. Ele acaba sendo assassinado. Anos depois, o narrador reconstrói os fatos por meio das lembranças dos moradores.',
    ],
    backgroundImage: 'https://images.pexels.com/photos/6495714/pexels-photo-6495714.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=1920',
    overlayColor: 'from-black/85 via-black/70 to-gabo-red/50',
    accentColor: '#8b2500',
    layout: 'left',
  },
  {
    id: 'cma-2',
    section: 'Crônica de uma Morte Anunciada',
    sectionIndex: 4,
    title: 'Análise e Significado',
    subtitle: 'Personagens, Temas e Impacto',
    content: [
      'O narrador participa da história em primeira pessoa como testemunha. A linguagem é narrativa, descritiva e investigativa, com forte influência do jornalismo. O tempo concentra-se nas horas anteriores e posteriores à morte, mas o narrador retorna ao passado por meio de memórias.',
      'Personagens: Santiago Nasar (a vítima); Ángela Vicario (quem o acusa); Pedro e Pablo Vicario (os assassinos que agem em nome da honra); Bayardo San Román (o marido traído); Plácida Linero (mãe de Santiago).',
      'O principal significado está na responsabilidade coletiva: embora muitos soubessem que Santiago morreria, ninguém impediu a tragédia. A honra simboliza a pressão das tradições, e a cidade inteira acaba envolvida, direta ou indiretamente, no desfecho.',
      'A obra questiona não apenas quem matou Santiago, mas a culpa de toda uma sociedade. Continua sendo estudada por abordar violência, machismo, honra, destino, memória e responsabilidade coletiva.',
    ],
    backgroundImage: mikasaFinal,
    overlayColor: 'from-black/85 via-gabo-brown/60 to-black/80',
    accentColor: '#c9a94e',
    layout: 'center',
  },
  {
    id: 'encerramento',
    section: 'Encerramento',
    sectionIndex: 5,
    title: 'obrigado',
    subtitle: '',
    content: [],
    backgroundImage: imageFinal,
    overlayColor: 'from-black/70 via-black/40 to-black/20',
    accentColor: '#c9a94e',
    layout: 'hero',
  },
];

export const sectionNames = ['Início', 'Biografia', 'Contexto Histórico', 'Cem Anos de Solidão', 'Crônica de uma Morte Anunciada', 'Encerramento'];
export const sectionColors = ['#c9a94e', '#2d4a3e', '#8b2500', '#c9a94e', '#5c4a3a', '#c9a94e'];
