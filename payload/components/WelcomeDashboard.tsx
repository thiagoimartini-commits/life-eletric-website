import {
  Bell,
  FileText,
  Gear,
  Image,
  Tray,
  Users,
} from '@phosphor-icons/react/dist/ssr'
import s from './WelcomeDashboard.module.css'
const tools = [
  [
    'Artigos',
    '/admin/collections/posts',
    'Escreva, revise e publique artigos.',
    FileText,
  ],
  [
    'Biblioteca de mídia',
    '/admin/collections/media',
    'Envie fotos para o Vercel Blob e adicione descrições acessíveis.',
    Image,
  ],
  [
    'Contatos recebidos',
    '/admin/collections/form-submissions',
    'Acompanhe o atendimento de cada interessado.',
    Tray,
  ],
  [
    'Notificações',
    '/admin/collections/notification-recipients',
    'Escolha quem recebe avisos por e-mail.',
    Bell,
  ],
  [
    'Configurações',
    '/admin/globals/site-settings',
    'Atualize as informações públicas da empresa.',
    Gear,
  ],
  [
    'Usuários',
    '/admin/collections/users',
    'Gerencie as pessoas com acesso ao painel.',
    Users,
  ],
] as const
export function WelcomeDashboard() {
  return (
    <section className={s.welcome}>
      <h2>Bem-vindo à Life Eletric.</h2>
      <p>Seu ponto de partida para cuidar do site e de cada novo contato.</p>
      <div className={s.welcome__grid}>
        {tools.map(([title, href, description, Icon]) => (
          <a key={href} href={href} className={s.welcome__card}>
            <Icon size={32} weight="bold" />
            <h3>{title}</h3>
            <p>{description}</p>
          </a>
        ))}
      </div>
    </section>
  )
}
