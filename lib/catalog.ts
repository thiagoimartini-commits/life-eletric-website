export type Product = {
  id: string
  name: string
  brand?: string
  category: 'E-bikes' | 'Scooters'
  /** First photo is the card cover; the rest fill the gallery. */
  images: string[]
  headline: string
  description: string
  motor: string
  range: string
  wheels: string
  battery: string
  available: boolean
  features: string[]
}
const photos = (id: string, n: number) =>
  Array.from({ length: n }, (_, i) => `/images/models/${id}/${i + 1}.webp`)
// ponytail: scooter specs are the autopropelido category limits (Contran 996)
// until the team confirms each model's motor, battery and range.
const scooter = {
  motor: 'Até 1000 W',
  range: 'Até 32 km/h',
  wheels: 'Autopropelido',
  battery: 'Consulte a equipe',
}
export const products: Product[] = [
  {
    id: 'v40-pro',
    name: 'V40 PRO',
    category: 'E-bikes',
    brand: 'INOW',
    images: photos('v40-pro', 7),
    headline: 'Presença em cada caminho.',
    description:
      'Potência, suspensão dupla e conforto para transformar os seus trajetos. A V40 PRO acompanha a cidade e os planos que vão além dela.',
    motor: '1000 W',
    range: '60 km*',
    wheels: 'Aro 20',
    battery: 'Lítio Samsung',
    available: true,
    features: [
      'Câmbio Shimano de 7 velocidades',
      'Freios hidráulicos dianteiro e traseiro',
      'Suspensão dupla traseira',
      'Aplicativo Android e iOS',
      'Chave NFC e cadeado integrado na roda',
    ],
  },
  {
    id: 'v15-sport',
    name: 'V15 SPORT',
    category: 'E-bikes',
    images: photos('v15-sport', 3),
    headline: 'Atitude de moto, leveza de bike.',
    description:
      'Visual esportivo com banco longo, pneus 20x4 e suspensão dupla com ajuste. A V15 SPORT leva o seu trajeto da orla ao centro com conforto.',
    motor: '1000 W',
    range: '60 km*',
    wheels: 'Aro 20',
    battery: 'Consulte a equipe',
    available: true,
    features: [
      'Câmbio Shimano de 7 velocidades',
      'Freios a disco hidráulicos',
      'Suspensão dianteira e traseira com ajuste',
      'Pneus 20x4 e display LCD',
      'Alarme, trava de roda e chave NFC',
    ],
  },
  {
    id: 'v20-mini',
    name: 'V20 MINI',
    category: 'E-bikes',
    brand: 'INOW',
    images: ['/images/v20.webp'],
    headline: 'Compacta. Livre. Sua.',
    description:
      'Uma nova perspectiva para a rotina. Aro 16, motor de 750 W e suspensão central em uma bike que cabe nos seus planos.',
    motor: '750 W',
    range: '60 km*',
    wheels: 'Aro 16',
    battery: 'Lítio Samsung',
    available: false,
    features: [
      'Câmbio Shimano de 7 velocidades',
      'Suspensão central',
      'Freios hidráulicos e farol LED',
      'Alarme e chave NFC',
      'Aplicativo Android e iOS',
    ],
  },
  {
    id: 'x11',
    name: 'X11',
    category: 'Scooters',
    brand: 'INOW',
    images: ['/images/scooter.webp'],
    headline: 'A cidade ficou mais perto.',
    description:
      'Banco com encosto, bateria removível e a praticidade de recarregar em uma tomada comum. Consulte a equipe para confirmar a versão disponível.',
    motor: '1000 W',
    range: 'Até 45 km*',
    wheels: 'Aro 10',
    battery: 'Lítio 20 Ah / 60 V',
    available: false,
    features: [
      'Bateria removível',
      'Freios a disco hidráulicos',
      'Banco duplo com encosto',
      'Painel digital e farol LED',
      'Carregador bivolt',
    ],
  },
  {
    id: 'n7',
    name: 'N7',
    brand: 'SY',
    category: 'Scooters',
    images: photos('n7', 9),
    headline: 'Esportiva para o dia a dia.',
    description:
      'Linhas esportivas, baú traseiro e painel digital em uma scooter pronta para a rotina. Consulte a equipe para potência, bateria e autonomia.',
    ...scooter,
    available: true,
    features: [
      'Baú traseiro',
      'Painel digital colorido',
      'Suspensão dianteira e traseira',
      'Farol, lanterna e piscas',
      'Pneus com cravos',
    ],
  },
  {
    id: 'n77',
    name: 'N77',
    brand: 'SY',
    category: 'Scooters',
    images: photos('n77', 9),
    headline: 'Design que chama atenção.',
    description:
      'Quadro moderno, banco duplo com encosto e cesta frontal para levar o que precisar. Consulte a equipe para potência, bateria e autonomia.',
    ...scooter,
    available: true,
    features: [
      'Banco duplo com encosto',
      'Cesta frontal',
      'Painel digital',
      'Suspensão traseira',
      'Retrovisores e piscas',
    ],
  },
  {
    id: 'x1',
    name: 'X1',
    brand: 'SY',
    category: 'Scooters',
    images: photos('x1', 7),
    headline: 'Prática do começo ao fim.',
    description:
      'Compacta, com cesta frontal, porta-objetos e banco para garupa com encosto. Consulte a equipe para potência, bateria e autonomia.',
    ...scooter,
    available: true,
    features: [
      'Banco duplo com encosto',
      'Cesta frontal',
      'Porta-objetos no guidão',
      'Suspensão traseira',
      'Farol redondo e retrovisores',
    ],
  },
  {
    id: 'x18-plus',
    name: 'X18 PLUS',
    brand: 'SY',
    category: 'Scooters',
    images: photos('x18-plus', 7),
    headline: 'Estilo de sobra em cada rua.',
    description:
      'Pneus largos, banco caramelo e farol com anel de LED azul em uma scooter de visual marcante. Consulte a equipe para potência, bateria e autonomia.',
    ...scooter,
    available: true,
    features: [
      'Pneus largos',
      'Baú traseiro',
      'Farol com anel de LED',
      'Suspensão traseira',
      'Banco largo caramelo',
    ],
  },
  {
    id: 'x30',
    name: 'X30',
    category: 'E-bikes',
    brand: 'INOW',
    images: ['/images/x30.webp'],
    headline: 'Pronta para mudar a rotina.',
    description:
      'Tecnologia conectada e conforto para descobrir um jeito diferente de chegar.',
    motor: '1000 W',
    range: '60 km*',
    wheels: 'Aro 20',
    battery: 'Lítio Samsung',
    available: false,
    features: [
      'Câmbio Shimano de 7 velocidades',
      'Freios hidráulicos e farol LED',
      'Suspensão dupla traseira',
      'Alarme e chave NFC',
      'Aplicativo Android e iOS',
    ],
  },
  {
    id: 'v9-max',
    name: 'V9 MAX',
    category: 'E-bikes',
    brand: 'INOW',
    images: ['/images/v9.webp'],
    headline: 'Mais possibilidades pelo caminho.',
    description:
      'Uma combinação de força, segurança e conforto para os seus deslocamentos.',
    motor: '1000 W',
    range: '60 km*',
    wheels: 'Aro 20',
    battery: 'Lítio Samsung',
    available: false,
    features: [
      'Câmbio Shimano de 7 velocidades',
      'Freios hidráulicos e farol LED',
      'Suspensão dupla traseira',
      'Alarme e chave NFC',
      'Cadeado integrado na roda',
    ],
  },
  {
    id: 'x50-action',
    name: 'X50 ACTION',
    category: 'E-bikes',
    brand: 'INOW',
    images: ['/images/x50.webp'],
    headline: 'Para os planos fora do roteiro.',
    description:
      'Suspensão dupla, pneus largos e banco com suporte para garupa em uma e-bike cheia de atitude.',
    motor: '1000 W',
    range: '60 km*',
    wheels: 'Aro 20',
    battery: 'Lítio Samsung',
    available: false,
    features: [
      'Câmbio Shimano de 7 velocidades',
      'Suspensão dupla traseira',
      'Banco e suporte para garupa',
      'Alarme e chave NFC',
      'Aplicativo Android e iOS',
    ],
  },
  {
    id: 'v35',
    name: 'V35',
    category: 'E-bikes',
    brand: 'INOW',
    images: ['/images/v35.webp'],
    headline: 'O seu caminho pode ir além.',
    description:
      'Duas baterias Samsung para quem coloca a autonomia entre as prioridades.',
    motor: '1000 W',
    range: '120 km*',
    wheels: 'Aro 20',
    battery: '2 baterias Samsung',
    available: false,
    features: [
      'Duas baterias de lítio Samsung',
      'Câmbio Shimano de 7 velocidades',
      'Freios hidráulicos e farol LED',
      'Suspensão dupla traseira',
      'Aplicativo Android e iOS',
    ],
  },
]
export function whatsapp(
  message = 'Olá! Vim pelo site da Life Eletric e gostaria de conhecer os modelos e preços.',
) {
  return `https://wa.me/5548988047390?text=${encodeURIComponent(message)}`
}
export const instagram = 'https://www.instagram.com/lifeeletric.floripa/'
export const maps =
  'https://www.google.com/maps/search/?api=1&query=Rua+Nirberto+Haase+60+Santa+Monica+Florianopolis+SC'
