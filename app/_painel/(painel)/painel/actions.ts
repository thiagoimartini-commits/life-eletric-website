'use server'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { requireUser } from '@/lib/painel/auth'
import { validateContact } from '@/lib/contact-validation'
import { STATUS, type Status } from '@/lib/painel/format'
// Every action re-checks the session: server actions are public endpoints.
const str = (f: FormData, k: string) => String(f.get(k) ?? '').trim()
export type ActionState = { ok: boolean; message: string }
export async function updateLead(id: number, form: FormData) {
  const { payload } = await requireUser()
  const status = str(form, 'status') as Status
  await payload.update({
    collection: 'form-submissions',
    id,
    data: {
      ...(status in STATUS && { status }),
      notes: str(form, 'notes').slice(0, 5000),
    },
  })
  revalidatePath('/painel', 'layout')
}
export async function createLead(
  _: ActionState,
  form: FormData,
): Promise<ActionState> {
  const { payload } = await requireUser()
  const parsed = validateContact(form)
  if (!parsed.data)
    return { ok: false, message: parsed.error ?? 'Confira os campos.' }
  const lead = await payload.create({
    collection: 'form-submissions',
    data: { ...parsed.data, source: 'manual' },
  })
  redirect(`/painel/leads/${lead.id}`)
}
export async function saveSettings(
  _: ActionState,
  form: FormData,
): Promise<ActionState> {
  const { payload } = await requireUser()
  try {
    await payload.updateGlobal({
      slug: 'site-settings',
      data: {
        siteName: str(form, 'siteName'),
        contactEmail: str(form, 'contactEmail') || null,
        phone: str(form, 'phone'),
        address: str(form, 'address'),
        social: { instagram: str(form, 'instagram') },
      },
    })
  } catch {
    return {
      ok: false,
      message: 'Não foi possível salvar. Confira o e-mail informado.',
    }
  }
  revalidatePath('/painel', 'layout')
  return {
    ok: true,
    message: 'Configurações salvas. O site atualiza em até 1 minuto.',
  }
}
export async function addUser(
  _: ActionState,
  form: FormData,
): Promise<ActionState> {
  const { payload } = await requireUser()
  const password = str(form, 'password')
  if (password.length < 8)
    return { ok: false, message: 'Use uma senha com pelo menos 8 caracteres.' }
  try {
    await payload.create({
      collection: 'users',
      data: { name: str(form, 'name'), email: str(form, 'email'), password },
    })
  } catch {
    return {
      ok: false,
      message: 'Não foi possível criar. Esse e-mail já tem acesso?',
    }
  }
  revalidatePath('/painel/usuarios')
  return {
    ok: true,
    message: 'Usuário criado. Envie o e-mail e a senha para a pessoa.',
  }
}
export async function setPassword(
  _: ActionState,
  form: FormData,
): Promise<ActionState> {
  const { payload } = await requireUser()
  const password = str(form, 'password')
  if (password.length < 8)
    return { ok: false, message: 'Use uma senha com pelo menos 8 caracteres.' }
  await payload.update({
    collection: 'users',
    id: Number(str(form, 'id')),
    data: { password },
  })
  return { ok: true, message: 'Senha alterada.' }
}
export async function removeUser(id: number) {
  const { payload, user } = await requireUser()
  if (id === user.id) return
  await payload.delete({ collection: 'users', id })
  revalidatePath('/painel/usuarios')
}
