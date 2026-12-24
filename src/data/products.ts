import type { Category, Product, ShippingQuote } from '../types/store';

export const STORE_COUPON = 'ACHADO10';
export const STORE_COUPON_PERCENT = 0.1; // 10% OFF extra no subtotal
export const FREE_SHIPPING_THRESHOLD = 149;

export const STORE_WHATSAPP_DISPLAY = '(11) 92674-5301';
export const INSTALLMENT_OPTIONS = [1, 2, 3, 4, 6, 10];

export const DEFAULT_STORE_CONFIG = {
  pixKey: 'pagamentos@achadinhosemoferta.com.br',
  whatsapp: '5511926745301',
};

export const categories: Category[] = [
  { id: 'all', name: 'Todos os achados' },
  { id: 'flash', name: 'Ofertas do Dia' },
  { id: 'audio', name: 'Áudio & Fones' },
  { id: 'casa', name: 'Casa & Térmicos' },
  { id: 'smartwatches', name: 'Smartwatches' },
  { id: 'energia', name: 'Energia & MagSafe' },
  { id: 'perfumaria', name: 'Perfumaria' },
];

export const products: Product[] = [
  {
    id: 'baseus-enerfill-fm11',
    sku: 'MLB63804017',
    brand: 'Baseus',
    name: 'Power Bank Magnético Baseus EnerFill FM11 10.000mAh 22.5W',
    shortName: 'Baseus EnerFill FM11',
    subtitle: 'MagSafe 15W + USB-C 22,5W · Formato ultra-mini N52',
    category: 'energia',
    categoryLabel: 'Energia & MagSafe',
    isFlash: true,
    freeShipping: false,
    installments: 10,
    oldPrice: 239.9,
    price: 99.9,
    stock: 10,
    soldCount: 489,
    rating: 4.9,
    reviewsCount: 337,
    ratingBreakdown: [90, 7, 2, 1, 0],
    mlUrl:
      'https://www.mercadolivre.com.br/powerbank-baseus-enerfill-fm11-ultra-mini-magnetic-10000mah-225-w-cor-branca/p/MLB63804017',
    videoId: 'Ogwac_I2uuM',
    videoTitle: 'Unboxing Baseus EnerFill FM11 10.000mAh Magnetic',
    shape: 'powerbank',
    primaryImage: '/assets/aistudio/1_7442ccde.png',
    colorOptions: ['Branco', 'Preto'],
    warranty: 'Garantia Achadinhos (7 dias para troca) + 12 meses de fábrica',
    highlights: [
      'Capacidade real de 10.000 mAh / 37Wh (permitido em bagagem de mão).',
      'Fixação magnética forte com ímãs N52 (3500GS) que não cobre a câmera.',
      'Carregamento sem fio MagSafe/Qi de até 15W.',
      'Porta USB-C bidirecional com carga rápida PD até 22,5W.',
      'Tamanho ultra-mini: 104 × 69,8 × 18 mm e aproximadamente 209 g.',
    ],
    datasheet: [
      ['Marca', 'Baseus'],
      ['Modelo', 'EnerFill FM11 (P1008210E213-00)'],
      ['Capacidade', '10.000 mAh / 37Wh'],
      ['Saída sem fio', 'MagSafe / Qi até 15W (iPhone até 7,5W / Android até 15W)'],
      ['Saída USB-C', 'PD até 22,5W'],
      ['Dimensões', '104 × 69,8 × 18 mm'],
      ['Peso', '≈ 209 g'],
      ['Acessório incluso', 'Cabo USB-C para USB-C Baseus'],
    ],
    reviews: [
      {
        id: 'rev-bs-1',
        author: 'Diego Lima',
        city: 'Florianópolis, SC',
        date: 'Há 3 dias',
        rating: 5,
        text: 'Gruda bem firme no iPhone sem tampar as câmeras e quase não esquenta. Deu duas cargas completas com folga.',
        verified: true,
      },
      {
        id: 'rev-bs-2',
        author: 'Patrícia Gomes',
        city: 'São Paulo, SP',
        date: 'Há 6 dias',
        rating: 5,
        text: 'Veio lacrado com rastreio no dia seguinte. Cabe fácil no bolso da jaqueta.',
        verified: true,
      },
    ],
    questions: [
      {
        id: 'q-bs-1',
        question: 'Serve em iPhone com capinha MagSafe?',
        answer:
          'Sim, funciona perfeitamente com capinhas compatíveis com MagSafe e também direto no aparelho (iPhone 12 ao 17).',
        askedAt: 'Há 1 semana',
        answeredAt: 'Há 1 semana',
      },
    ],
    gallery: [
      {
        type: 'image',
        title: 'Vista frontal',
        caption: 'Anel magnético N52 com acabamento em silicone líquido fosco branco.',
        angleIndex: 0,
        imageUrl: '/assets/aistudio/1_7442ccde.png',
      },
      {
        type: 'image',
        title: 'Ângulo 3/4 e LEDs',
        caption: 'Indicadores de bateria em LED, porta USB-C 22,5W e botão lateral.',
        angleIndex: 0,
        imageUrl: '/assets/aistudio/2_e9acff8b.png',
      },
      {
        type: 'image',
        title: 'Traseira e cabo incluso',
        caption: 'Acabamento limpo Baseus com cabo USB-C para USB-C incluso na caixa.',
        angleIndex: 0,
        imageUrl: '/assets/aistudio/3_8660d8b6.png',
      },
      {
        type: 'image',
        title: 'Medidas e peso',
        caption: 'Formato ultra-mini: 104 × 69,8 × 18 mm e aproximadamente 209 g.',
        angleIndex: 2,
        imageUrl: '/assets/aistudio/4_5681132d.jpg',
      },
      {
        type: 'image',
        title: 'Ímãs N52 3500GS',
        caption: 'Bobina de cobre e anel de ímãs N52 para encaixe firme e estável.',
        angleIndex: 1,
        imageUrl: '/assets/aistudio/5_674700a0.jpg',
      },
      {
        type: 'image',
        title: 'Carga sem fio e com fio',
        caption: 'Carregamento sem fio até 15W e saída com fio USB-C até 22,5W.',
        angleIndex: 1,
        imageUrl: '/assets/aistudio/6_2d441efa.png',
      },
      {
        type: 'image',
        title: 'Capacidade 10.000mAh',
        caption: 'Até 1,7 carga no iPhone 16 Pro, 1,2 no Mate 70 ou 1,1 em Samsung.',
        angleIndex: 2,
        imageUrl: '/assets/aistudio/7_7b6751e2.jpg',
      },
      {
        type: 'image',
        title: 'Controle de temperatura',
        caption: 'Dissipação de calor com grafeno condutivo e sensor NTC inteligente.',
        angleIndex: 2,
        imageUrl: '/assets/aistudio/8_f59fb967.jpg',
      },
      {
        type: 'image',
        title: 'Embalagem oficial',
        caption: 'Caixa original Baseus EnerFill FM11 lacrada com selo 10000mAh / 22.5W.',
        angleIndex: 3,
        imageUrl: '/assets/aistudio/9_5164c9f3.jpg',
      },
      {
        type: 'video',
        title: 'Vídeo unboxing',
        caption: 'Teste da fixação magnética e velocidade de recarga USB-C 22,5W.',
        angleIndex: 1,
        imageUrl: '/assets/aistudio/2_e9acff8b.png',
        videoId: 'Ogwac_I2uuM',
      },
    ],
  },
  {
    id: 'jbl-wave-buds-2',
    sku: 'MLB43534649',
    brand: 'JBL',
    name: 'Fone de Ouvido Bluetooth JBL Wave Buds 2 Fit Preto ANC',
    shortName: 'JBL Wave Buds 2 ANC',
    subtitle: 'Cancelamento ativo de ruído · 4 microfones · Até 40h de bateria',
    category: 'audio',
    categoryLabel: 'Áudio & Fones',
    isFlash: true,
    freeShipping: true,
    installments: 10,
    oldPrice: 289.9,
    price: 139.9,
    stock: 7,
    soldCount: 412,
    rating: 4.8,
    reviewsCount: 148,
    ratingBreakdown: [86, 9, 3, 1, 1],
    mlUrl:
      'https://www.mercadolivre.com.br/fone-de-ouvido-bluetooth-jbl-wave-buds-2-fit-preto/p/MLB43534649',
    videoId: 'to5xPDKBqNg',
    videoTitle: 'Review e unboxing JBL Wave Buds 2 TWS',
    shape: 'earbuds',
    primaryImage: '/assets/aistudio/61DFgTmj9xL._AC_SL1500__1fedc3d4.jpg',
    colorOptions: ['Preto', 'Branco'],
    warranty: 'Garantia Achadinhos (7 dias para troca) + 12 meses JBL',
    highlights: [
      'Cancelamento ativo de ruído (ANC) com modo Smart Ambient.',
      'Som JBL Pure Bass com drivers dinâmicos de 8 mm.',
      'Quatro microfones (2 em cada fone) para chamadas nítidas e claras.',
      'Até 40 horas de bateria (10h nos fones + 3 cargas de 30h no estojo).',
      'Proteção IP54 contra respingos de água e poeira.',
      'Bluetooth 5.3 com conexão multiponto.',
    ],
    datasheet: [
      ['Marca', 'JBL'],
      ['Modelo', 'Wave Buds 2 Fit (MLB43534649)'],
      ['Drivers', 'Dinâmicos de 8 mm (JBL Pure Bass)'],
      ['Microfones', '4 microfones (2 em cada fone)'],
      ['Conectividade', 'Bluetooth 5.3 multiponto'],
      ['Cancelamento de ruído', 'Sim (ANC ativo + Smart Ambient)'],
      ['Autonomia', 'Até 10h nos fones + 30h no estojo (40h total)'],
      ['Resistência', 'IP54 (água e poeira)'],
      ['Recarga', 'USB-C'],
    ],
    reviews: [
      {
        id: 'rev-jbl-1',
        author: 'Lucas Mendes',
        city: 'Belo Horizonte, MG',
        date: 'Há 2 dias',
        rating: 5,
        text: 'Chegou lacrado, grave encorpado e o cancelamento de ruído funciona muito bem no ônibus.',
        verified: true,
      },
      {
        id: 'rev-jbl-2',
        author: 'Camila Rocha',
        city: 'São Paulo, SP',
        date: 'Há 5 dias',
        rating: 5,
        text: 'Original mesmo, reconheceu no app da JBL na hora. Entrega super rápida.',
        verified: true,
      },
    ],
    questions: [
      {
        id: 'q-jbl-1',
        question: 'Funciona em Android e iPhone?',
        answer:
          'Sim, compatível com qualquer celular Android ou iOS via Bluetooth 5.3 e aplicativo JBL Headphones.',
        askedAt: 'Há 3 dias',
        answeredAt: 'Há 3 dias',
      },
    ],
    gallery: [
      {
        type: 'image',
        title: 'Vista frontal',
        caption: 'Fones JBL pretos com estojo de carregamento compacto em fundo branco.',
        angleIndex: 0,
        imageUrl: '/assets/aistudio/61DFgTmj9xL._AC_SL1500__1fedc3d4.jpg',
      },
      {
        type: 'image',
        title: 'Cancelamento de ruído',
        caption: 'ANC ativo e Smart Ambient com estojo de carregamento compacto.',
        angleIndex: 0,
        imageUrl: '/assets/aistudio/F3_b85fab33.webp',
      },
      {
        type: 'image',
        title: 'Som JBL Pure Bass',
        caption: 'Drivers dinâmicos de 8 mm para graves marcantes no dia a dia.',
        angleIndex: 1,
        imageUrl: '/assets/aistudio/F2_54fb9c6b.webp',
      },
      {
        type: 'image',
        title: 'Quatro microfones',
        caption: 'Dois microfones em cada fone para chamadas nítidas.',
        angleIndex: 1,
        imageUrl: '/assets/aistudio/5F_106a12fe.webp',
      },
      {
        type: 'image',
        title: 'Até 40 horas de bateria',
        caption: 'Até 10h nos fones mais 3 cargas completas (30h) no estojo.',
        angleIndex: 2,
        imageUrl: '/assets/aistudio/F4_b7f7dd0e.webp',
      },
      {
        type: 'image',
        title: 'Encaixe no ouvido',
        caption: 'Visual leve e discreto no uso diário (cor branca ilustrativa).',
        angleIndex: 3,
        imageUrl: '/assets/aistudio/F6_5450d03d.webp',
      },
      {
        type: 'video',
        title: 'Vídeo review',
        caption: 'Demonstração real do áudio Pure Bass, encaixe e cancelamento de ruído.',
        angleIndex: 1,
        imageUrl: '/assets/aistudio/61DFgTmj9xL._AC_SL1500__1fedc3d4.jpg',
        videoId: 'to5xPDKBqNg',
      },
    ],
  },
  {
    id: 'stanley-quencher-887',
    sku: 'MLB47770795',
    brand: 'Stanley',
    name: 'Copo Térmico Stanley Quencher 2.0 887ml com Canudo',
    shortName: 'Stanley Quencher 887ml',
    subtitle: 'Aço inox 18/8 · Parede dupla a vácuo · Até 40h com gelo',
    category: 'casa',
    categoryLabel: 'Casa & Térmicos',
    isFlash: true,
    freeShipping: false,
    installments: 10,
    oldPrice: 259.9,
    price: 119.9,
    stock: 5,
    soldCount: 287,
    rating: 4.9,
    reviewsCount: 94,
    ratingBreakdown: [91, 6, 2, 1, 0],
    mlUrl:
      'https://www.mercadolivre.com.br/copo-stanley-quencher-frost-887ml/p/MLB47770795',
    videoId: 'RCA33LZwCno',
    videoTitle: 'Teste real Copo Stanley Quencher 2.0 com gelo',
    shape: 'tumbler',
    primaryImage: '/assets/aistudio/S1_631e9c8e.webp',
    colorOptions: ['Frost', 'Preto Matte'],
    warranty: 'Garantia Achadinhos (7 dias para troca)',
    highlights: [
      'Mantém bebidas geladas por até 9h e com gelo por até 40h.',
      'Aço inoxidável 18/8 livre de BPA.',
      'Tampa giratória FlowState com 3 posições e canudo reutilizável.',
      'Base afunilada compatível com porta-copos de carro.',
      'Pode ir na lava-louças para facilitar a limpeza diária.',
    ],
    datasheet: [
      ['Marca', 'Stanley 1913'],
      ['Modelo', 'Quencher 2.0 Frost 887ml'],
      ['Capacidade', '887 ml'],
      ['Material', 'Aço inox 18/8 livre de BPA'],
      ['Conservação térmica', 'Até 9h gelado · até 40h com gelo'],
      ['Dimensões', '25 cm altura × 14 cm diâmetro (com alça)'],
      ['Canudo', 'Reutilizável em Tritan incluso'],
    ],
    reviews: [
      {
        id: 'rev-st-1',
        author: 'Mariana Souza',
        city: 'Curitiba, PR',
        date: 'Há 3 dias',
        rating: 5,
        text: 'Deixei com gelo à noite e no dia seguinte ainda estava trincando. Acabamento impecável.',
        verified: true,
      },
    ],
    questions: [
      {
        id: 'q-st-1',
        question: 'Cabe no porta-copos do carro?',
        answer:
          'Sim, a base é afunilada justamente para encaixar na maioria dos porta-copos automotivos.',
        askedAt: 'Há 4 dias',
        answeredAt: 'Há 4 dias',
      },
    ],
    gallery: [
      {
        type: 'image',
        title: 'Vista frontal',
        caption: 'Stanley Quencher 2.0 887ml com alça ergonômica e canudo removível.',
        angleIndex: 0,
        imageUrl: '/assets/aistudio/S1_631e9c8e.webp',
      },
      {
        type: 'image',
        title: 'Ângulo superior e alça',
        caption: 'Visão da borda em inox, alça confortável e tampa translúcida.',
        angleIndex: 0,
        imageUrl: '/assets/aistudio/S2_0cad0d56.webp',
      },
      {
        type: 'image',
        title: 'Tampa 3 posições e canudo',
        caption: 'Vedação giratória para canudo, gole direto ou fechamento contra respingos.',
        angleIndex: 1,
        imageUrl: '/assets/aistudio/S3_de439399.webp',
      },
      {
        type: 'image',
        title: 'Diferenciais térmicos',
        caption: 'Aço inox 18/8, isolamento a vácuo: até 9h gelado e 40h com gelo.',
        angleIndex: 2,
        imageUrl: '/assets/aistudio/S4_3d468f57.webp',
      },
      {
        type: 'video',
        title: 'Vídeo teste de gelo',
        caption: 'Teste prático de conservação térmica do Quencher 2.0 ao longo do dia.',
        angleIndex: 1,
        imageUrl: '/assets/aistudio/S1_631e9c8e.webp',
        videoId: 'RCA33LZwCno',
      },
    ],
  },
  {
    id: 'xiaomi-band-9',
    sku: 'MLB43438189',
    brand: 'Xiaomi',
    name: 'Pulseira Inteligente Xiaomi Smart Band 9 Active Tela 1,47"',
    shortName: 'Xiaomi Smart Band 9 Active',
    subtitle: 'Tela TFT 1,47" 60Hz · Até 18 dias de bateria · 5 ATM',
    category: 'smartwatches',
    categoryLabel: 'Smartwatches',
    isFlash: true,
    freeShipping: false,
    installments: 10,
    oldPrice: 199.9,
    price: 94.9,
    stock: 9,
    soldCount: 319,
    rating: 4.8,
    reviewsCount: 112,
    ratingBreakdown: [84, 11, 3, 1, 1],
    mlUrl:
      'https://www.mercadolivre.com.br/pulseira-inteligente-xiaomi-smart-band-9-active-tela-147-preta/p/MLB43438189',
    videoId: 'g37w488EeP8',
    videoTitle: 'Review completo Xiaomi Smart Band 9 Active',
    shape: 'watch',
    primaryImage: '/assets/aistudio/r3_6f0e2260.webp',
    colorOptions: ['Preto'],
    warranty: 'Garantia Achadinhos (7 dias para troca) + 6 meses',
    highlights: [
      'Tela TFT ampla de 1,47 polegada com taxa de 60Hz.',
      'Corpo ultraleve com apenas 16,5g e 9,99 mm de espessura.',
      'Bateria de 300 mAh com duração estimada de até 18 dias.',
      'Resistência à água 5 ATM (até 50 metros).',
      '50 modos esportivos com monitoramento de sono, SpO2 e batimentos.',
    ],
    datasheet: [
      ['Marca', 'Xiaomi'],
      ['Modelo', 'Smart Band 9 Active (MLB43438189)'],
      ['Tela', 'TFT 1,47" 60Hz (172 × 320 px)'],
      ['Peso e espessura', '16,5 g · 9,99 mm'],
      ['Resistência à água', '5 ATM (até 50 metros)'],
      ['Bateria', '300 mAh · até 18 dias de uso típico'],
      ['Aplicativo compatível', 'Mi Fitness (Android e iOS)'],
    ],
    reviews: [
      {
        id: 'rev-xm-1',
        author: 'Rafael Pereira',
        city: 'Campinas, SP',
        date: 'Há 4 dias',
        rating: 5,
        text: 'Levíssima no pulso, bateria dura bastante e sincronizou com o app Mi Fitness de primeira.',
        verified: true,
      },
    ],
    questions: [
      {
        id: 'q-xm-1',
        question: 'Dá para entrar na piscina com ela?',
        answer:
          'Sim, possui certificação 5 ATM, própria para natação em piscina e uso sob chuva.',
        askedAt: 'Há 5 dias',
        answeredAt: 'Há 5 dias',
      },
    ],
    gallery: [
      {
        type: 'image',
        title: 'Perspectiva 3/4',
        caption: 'Smart Band 9 Active com mostrador retangular de 1,47" e pulseira preta.',
        angleIndex: 0,
        imageUrl: '/assets/aistudio/r3_6f0e2260.webp',
      },
      {
        type: 'image',
        title: 'Vista frontal',
        caption: 'Mostrador colorido de fácil leitura com passos, calorias e bateria.',
        angleIndex: 0,
        imageUrl: '/assets/aistudio/r1_65ab3624.webp',
      },
      {
        type: 'image',
        title: 'Perfil lateral fino',
        caption: 'Espessura de apenas 9,99 mm e encaixe ergonômico da pulseira.',
        angleIndex: 2,
        imageUrl: '/assets/aistudio/r2_02948ad1.webp',
      },
      {
        type: 'image',
        title: 'Saúde cardíaca e SpO2',
        caption: 'Monitoramento diário de frequência cardíaca e oxigenação do sangue.',
        angleIndex: 1,
        imageUrl: '/assets/aistudio/r4_dddad44b.webp',
      },
      {
        type: 'image',
        title: 'Resistência 5 ATM',
        caption: 'Resistente à água até 50 metros para treinos e piscina.',
        angleIndex: 2,
        imageUrl: '/assets/aistudio/r5_86748ed2.webp',
      },
      {
        type: 'video',
        title: 'Vídeo review',
        caption: 'Análise prática da tela 60Hz, sensores de saúde e menu em português.',
        angleIndex: 1,
        imageUrl: '/assets/aistudio/r3_6f0e2260.webp',
        videoId: 'g37w488EeP8',
      },
    ],
  },
  {
    id: 'jbl-go-4',
    sku: 'MLB36386053',
    brand: 'JBL',
    name: 'Caixa de Som Bluetooth JBL Go 4 Portátil IP67',
    shortName: 'JBL Go 4 IP67',
    subtitle: 'JBL Pro Sound 4,2W RMS · IP67 · Bluetooth 5.3 + Auracast',
    category: 'audio',
    categoryLabel: 'Áudio & Fones',
    isFlash: false,
    freeShipping: true,
    installments: 10,
    oldPrice: 329.9,
    price: 159.9,
    stock: 6,
    soldCount: 204,
    rating: 4.9,
    reviewsCount: 87,
    ratingBreakdown: [89, 8, 2, 1, 0],
    mlUrl:
      'https://www.mercadolivre.com.br/jbl-caixa-de-som-go-4-black-prova-dagua-cor-preto/p/MLB36386053',
    videoId: '2IvUrVyXOaU',
    videoTitle: 'Unboxing e teste de som JBL Go 4 Black',
    shape: 'speaker',
    primaryImage: '/assets/aistudio/666_6b7ef3df.webp',
    colorOptions: ['Preto'],
    warranty: 'Garantia Achadinhos (7 dias para troca) + 12 meses JBL',
    highlights: [
      'Som JBL Pro portátil com 4,2W RMS e graves reforçados.',
      'Certificação IP67: resistente à água e poeira.',
      'Até 7 horas de música + 2h extras com Playtime Boost.',
      'Pareamento estéreo entre caixas via Auracast.',
      'Alça integrada em tecido reforçado para transporte.',
    ],
    datasheet: [
      ['Marca', 'JBL'],
      ['Modelo', 'Go 4 Black (MLB36386053)'],
      ['Potência', '4,2W RMS JBL Pro Sound'],
      ['Certificação', 'IP67 (água e poeira)'],
      ['Autonomia', 'Até 7h + 2h (Playtime Boost)'],
      ['Conectividade', 'Bluetooth 5.3 + Auracast'],
      ['Peso', '190 g'],
    ],
    reviews: [
      {
        id: 'rev-go-1',
        author: 'Bruno Costa',
        city: 'Rio de Janeiro, RJ',
        date: 'Há 6 dias',
        rating: 5,
        text: 'Pequena mas toca alto e sem distorcer. Usei na beira da piscina no fim de semana e aguentou tranquilo.',
        verified: true,
      },
    ],
    questions: [
      {
        id: 'q-go-1',
        question: 'Acompanha cabo para carregar?',
        answer: 'Sim, acompanha cabo USB-C original dentro da caixa.',
        askedAt: 'Há 2 dias',
        answeredAt: 'Há 2 dias',
      },
    ],
    gallery: [
      {
        type: 'image',
        title: 'Vista frontal',
        caption: 'Caixa de som JBL Go 4 em acabamento preto fosco com alça integrada.',
        angleIndex: 0,
        imageUrl: '/assets/aistudio/666_6b7ef3df.webp',
      },
      {
        type: 'image',
        title: 'Proteção IP67',
        caption: 'Estrutura selada contra água e poeira para praia, piscina ou trilha.',
        angleIndex: 2,
        imageUrl: '/assets/aistudio/444_2f3d3215.webp',
      },
      {
        type: 'image',
        title: 'Ângulo superior e alça',
        caption: 'Acabamento em tecido acústico com alça reforçada e porta USB-C lateral.',
        angleIndex: 1,
        imageUrl: '/assets/aistudio/222F_4b179eb7.webp',
      },
      {
        type: 'image',
        title: 'Base e porta USB-C',
        caption: 'Apoio traseiro emborrachado antiderrapante.',
        angleIndex: 1,
        imageUrl: '/assets/aistudio/333_4c94527c.webp',
      },
      {
        type: 'image',
        title: 'Embalagem oficial',
        caption: 'Caixa original JBL Go 4 lacrada com selo Bluetooth 5.3 e 7h de bateria.',
        angleIndex: 3,
        imageUrl: '/assets/aistudio/555_688a8a2b.webp',
      },
      {
        type: 'video',
        title: 'Vídeo teste de som',
        caption: 'Unboxing e comparativo de volume e graves da nova Go 4.',
        angleIndex: 1,
        imageUrl: '/assets/aistudio/444_2f3d3215.webp',
        videoId: '2IvUrVyXOaU',
      },
    ],
  },
  {
    id: 'kit-floratta-boticario',
    sku: 'MLBU1925816797',
    brand: 'O Boticário',
    name: 'Kit Presente Floratta Red O Boticário Original 3 Itens',
    shortName: 'Kit Floratta Red 3 Itens',
    subtitle: 'Colônia 75ml + Loção corporal 200ml + Lata presenteável',
    category: 'perfumaria',
    categoryLabel: 'Perfumaria',
    isFlash: true,
    freeShipping: false,
    installments: 10,
    oldPrice: 219.9,
    price: 109.9,
    stock: 4,
    soldCount: 156,
    rating: 4.8,
    reviewsCount: 86,
    ratingBreakdown: [84, 10, 4, 1, 1],
    mlUrl:
      'https://www.mercadolivre.com.br/kit-presente-floratta-red-o-boticario-feminino-original/up/MLBU1925816797',
    videoId: 'bND078q7QjY',
    videoTitle: 'Resenha Kit Presente Floratta Red O Boticário',
    shape: 'perfume',
    primaryImage: '/assets/aistudio/11_a7afd6a0.webp',
    colorOptions: ['Vermelho (Kit 3 itens)'],
    warranty: 'Originais Lacrados com validade longa',
    highlights: [
      'Acompanha Desodorante Colônia Floratta Red 75ml.',
      'Inclui Loção Hidratante Desodorante Corporal 200ml.',
      'Lata metálica presenteável decorada em relevo (edição especial).',
      'Família olfativa Floriental Frutal (maçã de Vermont).',
    ],
    datasheet: [
      ['Marca', 'O Boticário'],
      ['Linha', 'Floratta Red (MLBU1925816797)'],
      ['Família olfativa', 'Floriental frutal'],
      ['Item 1', 'Desodorante colônia 75 ml'],
      ['Item 2', 'Loção hidratante desodorante corporal 200 ml'],
      ['Item 3', 'Lata presenteável decorada'],
      ['Origem', 'Produto vegano original lacrado'],
    ],
    reviews: [
      {
        id: 'rev-fl-1',
        author: 'Fernanda Alves',
        city: 'Goiânia, GO',
        date: 'Há 1 dia',
        rating: 5,
        text: 'Comprei para presente e veio na lata vermelha oficial super bem embalada. Cheiro maravilhoso e fixação ótima.',
        verified: true,
      },
    ],
    questions: [
      {
        id: 'q-fl-1',
        question: 'Qual o prazo de validade dos itens?',
        answer: 'Trabalhamos apenas com lotes recentes, com validade mínima acima de 18 meses.',
        askedAt: 'Há 6 dias',
        answeredAt: 'Há 5 dias',
      },
    ],
    gallery: [
      {
        type: 'image',
        title: 'Kit completo',
        caption: 'Colônia 75 ml, loção hidratante 200 ml e lata presenteável decorada.',
        angleIndex: 0,
        imageUrl: '/assets/aistudio/11_a7afd6a0.webp',
      },
      {
        type: 'image',
        title: 'Itens sobre a lata',
        caption: 'Proporção real do frasco Floratta Red e da loção corporal 200 ml.',
        angleIndex: 2,
        imageUrl: '/assets/aistudio/55_7ca8fb83.webp',
      },
      {
        type: 'image',
        title: 'Lata presenteável',
        caption: 'Lata metálica vermelha com relevo dourado O Boticário.',
        angleIndex: 3,
        imageUrl: '/assets/aistudio/66_8ecbbcef.webp',
      },
      {
        type: 'image',
        title: 'Foto ambientada',
        caption: 'Apresentação completa do kit com acabamento acetinado nos frascos.',
        angleIndex: 1,
        imageUrl: '/assets/aistudio/44_17f83daf.webp',
      },
      {
        type: 'image',
        title: 'Pronto para presente',
        caption: 'Embalagem temática perfeita para datas especiais.',
        angleIndex: 3,
        imageUrl: '/assets/aistudio/33_5d4128ae.webp',
      },
      {
        type: 'image',
        title: 'Detalhe editorial',
        caption: 'Close dos três itens que compõem o kit presente Floratta Red.',
        angleIndex: 1,
        imageUrl: '/assets/aistudio/22_6b3082b1.webp',
      },
      {
        type: 'video',
        title: 'Vídeo resenha',
        caption: 'Apresentação da lata, acabamento dos frascos e notas da fragrância.',
        angleIndex: 1,
        imageUrl: '/assets/aistudio/44_17f83daf.webp',
        videoId: 'bND078q7QjY',
      },
    ],
  },
  {
    id: 'estacao-sem-fio-3em1',
    sku: 'AO-MAG-3EM1-15W',
    brand: 'Linha MagSafe',
    name: 'Estação de Carregamento Sem Fio 3 em 1 Dobrável Magnética 15W',
    shortName: 'Estação 3 em 1 MagSafe 15W',
    subtitle: 'Carrega celular, relógio e fone ao mesmo tempo · Dobrável',
    category: 'energia',
    categoryLabel: 'Energia & MagSafe',
    isFlash: false,
    freeShipping: false,
    installments: 10,
    oldPrice: 229.9,
    price: 99.9,
    stock: 11,
    soldCount: 243,
    rating: 4.9,
    reviewsCount: 79,
    ratingBreakdown: [91, 6, 2, 1, 0],
    mlUrl: '',
    videoId: '',
    videoTitle: '',
    shape: 'powerbank',
    primaryImage: '/assets/aistudio/estacao_3em1_frontal.jpg',
    colorOptions: ['Preto Matte'],
    warranty: 'Garantia Achadinhos (7 dias para troca) + 6 meses',
    highlights: [
      'Carregamento simultâneo 3 em 1: smartphone (até 15W), smartwatch e fones TWS.',
      'Estrutura dobrável e articulada em 360° — ideal para mesa de cabeceira ou viagem.',
      'Alinhamento magnético preciso compatível com MagSafe e capinhas magnéticas.',
      'Entrada USB-C com proteção contra superaquecimento, sobrecorrente e curto-circuito.',
      'Base antiderrapante que mantém o aparelho firme na vertical ou horizontal.',
    ],
    datasheet: [
      ['Tipo', 'Estação dobrável 3 em 1 sem fio'],
      ['Potência celular', 'Até 15W (MagSafe / Qi)'],
      ['Saída fones TWS', 'Até 5W'],
      ['Saída smartwatch', 'Até 2,5W / 3W'],
      ['Entrada', 'USB-C (PD/QC 9V–2A / 12V–2A)'],
      ['Proteções', 'Sobretensão, superaquecimento, curto e FOD'],
      ['Conteúdo', '1 Estação 3 em 1 dobrável + cabo USB-C'],
    ],
    reviews: [
      {
        id: 'rev-est-1',
        author: 'Thiago Ribeiro',
        city: 'Porto Alegre, RS',
        date: 'Há 4 dias',
        rating: 5,
        text: 'Limpou todos os fios da minha mesa de trabalho. Dobrada fica super compacta para levar na mochila.',
        verified: true,
      },
    ],
    questions: [
      {
        id: 'q-est-1',
        question: 'Carrega os três aparelhos ao mesmo tempo?',
        answer:
          'Sim, basta utilizar uma fonte USB-C de 18W ou superior para carregar celular, relógio e fone simultaneamente.',
        askedAt: 'Dúvida frequente',
        answeredAt: 'Loja',
      },
    ],
    gallery: [
      {
        type: 'image',
        title: 'Estação aberta',
        caption: 'Suporte dobrável 3 em 1 com base para fones, anel magnético e puck para relógio.',
        angleIndex: 0,
        imageUrl: '/assets/aistudio/estacao_3em1_frontal.jpg',
      },
      {
        type: 'image',
        title: 'Compacta dobrada',
        caption: 'Articulação firme que dobra completamente para caber na bolsa ou mala.',
        angleIndex: 1,
        imageUrl: '/assets/aistudio/estacao_3em1_uso.jpg',
      },
    ],
  },
  {
    id: 'mini-aspirador-6000pa',
    sku: 'AO-VAC-6000PA',
    brand: 'Casa Prática',
    name: 'Mini Aspirador de Pó Portátil Sem Fio 2 em 1 6000Pa',
    shortName: 'Mini Aspirador 2 em 1 6000Pa',
    subtitle: 'Sucção 6000Pa · Bateria USB-C · Ideal para carro e teclado',
    category: 'casa',
    categoryLabel: 'Casa & Térmicos',
    isFlash: true,
    freeShipping: false,
    installments: 6,
    oldPrice: 149.9,
    price: 64.9,
    stock: 14,
    soldCount: 376,
    rating: 4.8,
    reviewsCount: 124,
    ratingBreakdown: [85, 10, 3, 1, 1],
    mlUrl: '',
    videoId: '',
    videoTitle: '',
    shape: 'speaker',
    primaryImage: '/assets/aistudio/mini_aspirador_frontal.jpg',
    colorOptions: ['Cinza Grafite'],
    warranty: 'Garantia Achadinhos (7 dias para troca)',
    highlights: [
      'Motor de alta rotação com sucção de até 6000Pa para migalhas, poeira e pelos.',
      'Design 2 em 1 sem fio: prático para carro, sofá, cantos e teclado do notebook.',
      'Acompanha bico fino para frestas, escova multiuso e cabo de recarga USB-C.',
      'Filtro HEPA lavável e reutilizável com reservatório transparente.',
      'Leve, silencioso e compacto para guardar no porta-luvas ou gaveta.',
    ],
    datasheet: [
      ['Tipo', 'Mini aspirador portátil sem fio 2 em 1'],
      ['Potência de sucção', '6000Pa'],
      ['Filtro', 'HEPA lavável e reutilizável'],
      ['Recarga', 'USB-C (bateria interna recarregável)'],
      ['Acessórios', 'Bico para frestas, bico escova e cabo USB-C'],
      ['Uso indicado', 'Automóveis, teclados, sofás e bancadas'],
    ],
    reviews: [
      {
        id: 'rev-vac-1',
        author: 'Ana Carolina Dias',
        city: 'Recife, PE',
        date: 'Há 2 dias',
        rating: 5,
        text: 'Muito forte pelo tamanho! Deixou o console do carro e o teclado do trabalho limpinhos em minutos.',
        verified: true,
      },
    ],
    questions: [
      {
        id: 'q-vac-1',
        question: 'O filtro pode ser lavado?',
        answer:
          'Sim, o filtro HEPA é lavável — basta enxaguar em água corrente e deixar secar totalmente antes de reutilizar.',
        askedAt: 'Dúvida frequente',
        answeredAt: 'Loja',
      },
    ],
    gallery: [
      {
        type: 'image',
        title: 'Vista lateral',
        caption: 'Corpo ergonômico em grafite fosco com reservatório transparente e filtro lavável.',
        angleIndex: 0,
        imageUrl: '/assets/aistudio/mini_aspirador_frontal.jpg',
      },
      {
        type: 'image',
        title: 'Kit completo de acessórios',
        caption: 'Acompanha bico fino para frestas, escova multiuso e cabo USB-C.',
        angleIndex: 1,
        imageUrl: '/assets/aistudio/mini_aspirador_acessorios.jpg',
      },
    ],
  },
];

export function formatBRL(value: number): string {
  return value.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });
}

export function splitPriceParts(value: number): { whole: string; cents: string } {
  const fixed = Math.max(0, value).toFixed(2);
  const [intPart, decPart] = fixed.split('.');
  const formattedInt = Number(intPart).toLocaleString('pt-BR');
  return { whole: formattedInt, cents: decPart };
}

export function calcDiscountPercent(oldPrice: number, price: number): number {
  if (oldPrice <= price || oldPrice <= 0) return 0;
  return Math.round(((oldPrice - price) / oldPrice) * 100);
}

/**
 * Progressive kit discount rule:
 * - 1 un: 0%
 * - 2 un: 8% OFF
 * - 3+ un: 12% OFF (+ Free Shipping)
 */
export function getKitDiscountRate(qty: number): number {
  if (qty >= 3) return 0.12;
  if (qty === 2) return 0.08;
  return 0;
}

export function formatCep(raw: string): string {
  const digits = raw.replace(/\D/g, '').slice(0, 8);
  if (digits.length > 5) {
    return `${digits.slice(0, 5)}-${digits.slice(5)}`;
  }
  return digits;
}

export function estimateShippingByCep(
  rawCep: string,
  subtotal: number,
  itemFreeShipping = false,
): ShippingQuote | null {
  const digits = rawCep.replace(/\D/g, '');
  if (digits.length !== 8) return null;

  const prefix = Number(digits[0]);
  const qualifiesFree = subtotal >= FREE_SHIPPING_THRESHOLD || itemFreeShipping;

  const regionMap: Record<
    number,
    { regionLabel: string; cityHint: string; daysMin: number; daysMax: number; basePrice: number }
  > = {
    0: { regionLabel: 'Grande São Paulo', cityHint: 'São Paulo, SP', daysMin: 1, daysMax: 2, basePrice: 12.9 },
    1: { regionLabel: 'Interior de SP', cityHint: 'São Paulo (Interior)', daysMin: 2, daysMax: 3, basePrice: 15.9 },
    2: { regionLabel: 'RJ e ES', cityHint: 'Rio de Janeiro / ES', daysMin: 2, daysMax: 4, basePrice: 17.9 },
    3: { regionLabel: 'Minas Gerais', cityHint: 'Minas Gerais, MG', daysMin: 2, daysMax: 4, basePrice: 17.9 },
    4: { regionLabel: 'BA e SE', cityHint: 'Bahia / Sergipe', daysMin: 4, daysMax: 6, basePrice: 22.9 },
    5: { regionLabel: 'Nordeste (PE/AL/PB/RN)', cityHint: 'Nordeste', daysMin: 4, daysMax: 7, basePrice: 24.9 },
    6: { regionLabel: 'Norte / CE / PI / MA', cityHint: 'Norte / Nordeste', daysMin: 5, daysMax: 9, basePrice: 26.9 },
    7: { regionLabel: 'Centro-Oeste e TO', cityHint: 'Centro-Oeste', daysMin: 3, daysMax: 5, basePrice: 19.9 },
    8: { regionLabel: 'PR e SC', cityHint: 'Sul (PR / SC)', daysMin: 2, daysMax: 4, basePrice: 16.9 },
    9: { regionLabel: 'Rio Grande do Sul', cityHint: 'Rio Grande do Sul, RS', daysMin: 3, daysMax: 5, basePrice: 18.9 },
  };

  const info = regionMap[prefix] ?? regionMap[0];

  return {
    cep: formatCep(digits),
    regionLabel: info.regionLabel,
    cityHint: info.cityHint,
    daysMin: info.daysMin,
    daysMax: info.daysMax,
    price: qualifiesFree ? 0 : info.basePrice,
    isFree: qualifiesFree,
  };
}
