import { BioConfig } from '../types/bio';

export const DEFAULT_BIO_CONFIG: BioConfig = {
  doctorName: 'Dra. Kryschinna Guimarães Campos',
  credentials: 'Cirurgiã Dentista - Harmonização facial, preenchedores e botox.',
  specialtyLine: 'Harmonização Facial · Preenchedores',
  bioIntro:
    'Naturalidade, proporção e sofisticação em cada traço. Protocolos individualizados com ácido hialurônico, toxina botulínica e bioestimuladores para realçar a sua beleza com elegância.',
  logoUrl: '/assets/aistudio/Design_sem_nome_26906221.png',
  portraitUrl: '/assets/aistudio/kryschinna_b510e5a1.png',
  whatsappNumber: '5564999969708',
  whatsappMessage:
    'Olá, vim pelo instagram e quero agendar uma avaliação com a Dra. Kryschinna.',
  instagramHandle: '@drakryschinnaguimaraes',
  procedures: [
    {
      id: 'labial',
      number: '01.',
      title: 'Preenchimento Labial',
      summary:
        'Contorno definido, hidratação profunda e volume equilibrado respeitando a anatomia natural dos seus lábios.',
      details:
        'Técnica delicada com ácido hialurônico de alta integração para preservar a leveza ao sorrir.',
      duration: 'Sessão de 40 min · Duração média de 10 a 12 meses',
    },
    {
      id: 'botox',
      number: '02.',
      title: 'Toxina Botulínica (Botox)',
      summary:
        'Suavização das linhas de expressão na testa, glabela e região dos olhos mantendo a naturalidade do olhar.',
      details:
        'Aplicação personalizada por pontos anatômicos para efeito descansado, leve e preventivo.',
      duration: 'Sessão de 30 min · Efeito perceptível em poucos dias',
    },
    {
      id: 'full-face',
      number: '03.',
      title: 'Harmonização Facial Full Face',
      summary:
        'Sustentação e equilíbrio entre malar, mento e mandíbula para um contorno facial mais elegante e descansado.',
      details:
        'Planejamento tridimensional personalizado de acordo com os pontos de luz e proporção de cada rosto.',
      duration: 'Sessão de 60 min · Retorno imediato às atividades',
    },
    {
      id: 'bioestimuladores',
      number: '04.',
      title: 'Bioestimuladores de Colágeno',
      summary:
        'Estímulo gradual de colágeno para firmeza, viço e sustentação da pele sem alterações artificiais.',
      details:
        'Protocolo que melhora a qualidade e elasticidade dérmica de forma progressiva e duradoura.',
      duration: 'Sessão de 45 min · Resultado progressivo e natural',
    },
  ],
  results: [
    {
      id: 'res-labial-1',
      title: 'Preenchimento Labial',
      note: 'Projeção sutil e contorno definido em perfil.',
      imageUrl: '/assets/aistudio/1_ef4dfa81.png',
      category: 'labial',
    },
    {
      id: 'res-labial-2',
      title: 'Preenchimento Labial',
      note: 'Arco do cupido desenhado com hidratação natural.',
      imageUrl: '/assets/aistudio/2_23a22aa9.png',
      category: 'labial',
    },
    {
      id: 'res-labial-3',
      title: 'Preenchimento Labial',
      note: 'Evolução de volume e revitalização labial.',
      imageUrl: '/assets/aistudio/3_4a6d18fa.png',
      category: 'labial',
    },
    {
      id: 'res-labial-4',
      title: 'Preenchimento Labial',
      note: 'Acabamento delicado respeitando o formato original.',
      imageUrl: '/assets/aistudio/5_13975bed.png',
      category: 'labial',
    },
    {
      id: 'res-botox-1',
      title: 'Toxina Botulínica · Botox',
      note: 'Suavização das linhas frontais com pele uniforme.',
      imageUrl: '/assets/aistudio/6_b54e3a88.png',
      category: 'botox',
    },
    {
      id: 'res-botox-2',
      title: 'Toxina Botulínica · Botox',
      note: 'Redução expressiva das marcas de expressão na testa.',
      imageUrl:
        '/assets/aistudio/https___www.behance.net_gallery_257108539_Design-Social-Media-Esttica-Harmonizacao-Facial-HOF_tracking_source_search_projects_harmoniza_C3_A7_C3_A3o___l_3_09b8405a.png',
      category: 'botox',
    },
  ],
};
