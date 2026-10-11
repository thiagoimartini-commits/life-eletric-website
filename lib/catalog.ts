export type Product = {
  id: string
  name: string
  category: 'E-bikes' | 'Scooters'
  image: string
  headline: string
  description: string
  motor: string
  range: string
  wheels: string
  battery: string
  available: boolean
  features: string[]
}
export const products: Product[] = [
  {
    id: 'v40-pro',
    name: 'V40 PRO',
    category: 'E-bikes',
    image: 'v40',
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
    id: 'v20-mini',
    name: 'V20 MINI',
    category: 'E-bikes',
    image: 'v20',
    headline: 'Compacta. Livre. Sua.',
    description:
      'Uma nova perspectiva para a rotina. Aro 16, motor de 750 W e suspensão central em uma bike que cabe nos seus planos.',
    motor: '750 W',
    range: '60 km*',
    wheels: 'Aro 16',
    battery: 'Lítio Samsung',
    available: true,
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
    image: 'scooter',
    headline: 'A cidade ficou mais perto.',
    description:
      'Banco com encosto, bateria removível e a praticidade de recarregar em uma tomada comum. Consulte a equipe para confirmar a versão disponível.',
    motor: '1000 W',
    range: 'Até 45 km*',
    wheels: 'Aro 10',
    battery: 'Lítio 20 Ah / 60 V',
    available: true,
    features: [
      'Bateria removível',
      'Freios a disco hidráulicos',
      'Banco duplo com encosto',
      'Painel digital e farol LED',
      'Carregador bivolt',
    ],
  },
  {
    id: 'x30',
    name: 'X30',
    category: 'E-bikes',
    image: 'x30',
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
    image: 'v9',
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
    image: 'x50',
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
    image: 'v35',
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
