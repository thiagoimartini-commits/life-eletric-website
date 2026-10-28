import { requireUser } from '@/lib/painel/auth'
import { Sidebar } from '@/components/painel/Sidebar'
import s from './layout.module.css'
export const dynamic = 'force-dynamic'
export default async function PainelLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const { payload, user } = await requireUser()
  const { totalDocs: newLeads } = await payload.count({
    collection: 'form-submissions',
    where: { status: { equals: 'new' } },
  })
  return (
    <div className={s.shell}>
      <Sidebar name={user.name || user.email} newLeads={newLeads} />
      <main className={s.shell__main}>{children}</main>
    </div>
  )
}
