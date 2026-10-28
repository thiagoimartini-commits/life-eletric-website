'use client'
import { useEffect, useState } from 'react'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import {
  ChartLineUp,
  GearSix,
  List,
  SignOut,
  SquaresFour,
  UsersThree,
  AddressBook,
  ArrowSquareOut,
  X,
} from '@phosphor-icons/react'
import { cn } from '@/lib/utils'
import s from './Sidebar.module.css'
const groups = [
  {
    title: 'Visão geral',
    links: [
      ['/painel', 'Dashboard', SquaresFour],
      ['/painel/analytics', 'Analytics', ChartLineUp],
    ],
  },
  {
    title: 'Clientes',
    links: [['/painel/leads', 'Clientes e leads', AddressBook]],
  },
  {
    title: 'Configurações',
    links: [
      ['/painel/configuracoes', 'Dados da empresa', GearSix],
      ['/painel/usuarios', 'Usuários', UsersThree],
    ],
  },
] as const
async function logout() {
  await fetch('/api/users/logout', { method: 'POST', credentials: 'include' })
  location.assign('/acesso')
}
export function Sidebar({
  name,
  newLeads,
}: {
  name: string
  newLeads: number
}) {
  const path = usePathname()
  const [open, setOpen] = useState(false)
  useEffect(() => setOpen(false), [path])
  const active = (href: string) =>
    href === '/painel' ? path === href : path.startsWith(href)
  return (
    <aside
      className={s.sidebar}
      data-theme="dark"
      data-open={open || undefined}>
      <div className={s.sidebar__top}>
        <a
          href="/painel"
          className={s.sidebar__logo}
          aria-label="Painel Life Eletric"
        >
          <Image
            src="/images/logo-dark.webp"
            alt="Life Eletric"
            width={1028}
            height={266}
            priority
          />
        </a>
        <button
          type="button"
          className={s.sidebar__toggle}
          aria-expanded={open}
          aria-controls="painel-nav"
          aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <List />}
        </button>
      </div>
      <nav id="painel-nav" className={s.sidebar__nav} aria-label="Painel">
        {groups.map((g) => (
          <div key={g.title} className={s.sidebar__group}>
            <span className={s.sidebar__heading}>{g.title}</span>
            {g.links.map(([href, label, Icon]) => (
              <a
                key={href}
                href={href}
                className={cn(
                  s.sidebar__link,
                  active(href) && s['sidebar__link--active'],
                )}
                aria-current={active(href) ? 'page' : undefined}
              >
                <Icon weight={active(href) ? 'fill' : 'regular'} />
                <span>{label}</span>
                {href === '/painel/leads' && newLeads > 0 && (
                  <span
                    className={s.sidebar__count}
                    aria-label={`${newLeads} novos`}
                  >
                    {newLeads}
                  </span>
                )}
              </a>
            ))}
          </div>
        ))}
        <div className={s.sidebar__footer}>
          <a
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className={s.sidebar__link}
          >
            <ArrowSquareOut />
            <span>Ver o site</span>
          </a>
          <div className={s.sidebar__user}>
            <span className={s.sidebar__avatar} aria-hidden="true">
              {name.slice(0, 1).toUpperCase()}
            </span>
            <span className={s.sidebar__name}>{name}</span>
            <button
              type="button"
              className={s.sidebar__logout}
              onClick={logout}
              aria-label="Sair"
            >
              <SignOut />
            </button>
          </div>
        </div>
      </nav>
    </aside>
  )
}
