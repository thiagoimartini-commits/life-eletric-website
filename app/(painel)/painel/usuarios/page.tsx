import { requireUser } from '@/lib/painel/auth'
import { addUser, removeUser, setPassword } from '../actions'
import { Badge, Meta, PageHeader, Panel } from '@/components/painel/ui'
import {
  ActionForm,
  ConfirmButton,
  SubmitButton,
} from '@/components/painel/forms'
import { Input } from '@/components/ui/Input'
import { formatDateTime } from '@/lib/painel/format'
import s from '../settings.module.css'
export const metadata = { title: 'Usuários' }
export default async function Usuarios() {
  const { payload, user } = await requireUser()
  const users = await payload.find({
    collection: 'users',
    sort: 'name',
    pagination: false,
  })
  return (
    <>
      <PageHeader
        title="Usuários"
        description="Pessoas com acesso ao painel. Todas têm as mesmas permissões."
      />
      <div className={s.grid}>
        <Panel title="Equipe">
          <ul className={s.list}>
            {users.docs.map((u) => (
              <li key={u.id} className={s.list__item}>
                <span className={s.list__main}>
                  <span className={s.list__name}>{u.name}</span>
                  <Meta>
                    {u.email} · desde {formatDateTime(u.createdAt)}
                  </Meta>
                </span>
                {u.id === user.id && <Badge tone="brand">Você</Badge>}
                <ActionForm action={setPassword} className={s.inline}>
                  <input type="hidden" name="id" value={u.id} />
                  <Input
                    id={`pw-${u.id}`}
                    name="password"
                    type="password"
                    label="Nova senha"
                    autoComplete="new-password"
                    minLength={8}
                    required
                  />
                  <SubmitButton variant="secondary">Trocar senha</SubmitButton>
                </ActionForm>
                {u.id !== user.id && (
                  <ConfirmButton
                    action={removeUser.bind(null, u.id)}
                    message={`Remover o acesso de ${u.email}?`}
                  >
                    Remover
                  </ConfirmButton>
                )}
              </li>
            ))}
          </ul>
        </Panel>
        <Panel title="Dar acesso a alguém">
          <ActionForm action={addUser} className={s.form}>
            <Input id="name" name="name" label="Nome" required />
            <Input
              id="email"
              name="email"
              type="email"
              label="E-mail"
              autoComplete="off"
              required
            />
            <Input
              id="password"
              name="password"
              type="password"
              label="Senha inicial"
              autoComplete="new-password"
              minLength={8}
              required
            />
            <SubmitButton>Criar acesso</SubmitButton>
          </ActionForm>
        </Panel>
      </div>
    </>
  )
}
