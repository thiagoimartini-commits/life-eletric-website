import { SquaresFour } from '@phosphor-icons/react/dist/ssr'
import s from './DashboardNavLink.module.css'
export function DashboardNavLink() {
  return (
    <a href="/admin" className={s.dashboardLink}>
      <SquaresFour size={22} weight="bold" />
      Início
    </a>
  )
}
