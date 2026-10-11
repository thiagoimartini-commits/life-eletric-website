'use server'
import { validateContact, type ContactState } from '@/lib/contact-validation'
export async function submitContact(
  _previous: ContactState,
  form: FormData,
): Promise<ContactState> {
  const parsed = validateContact(form)
  if (parsed.error) return { success: false, message: parsed.error }
  if (!parsed.data)
    return { success: false, message: 'Confira os campos e tente novamente.' }
  if (!process.env.DATABASE_URL || !process.env.PAYLOAD_SECRET)
    return {
      success: false,
      message:
        'O formulário está temporariamente indisponível. Use o botão de WhatsApp ao lado para falar com a equipe.',
    }
  try {
    const [{ getPayload }, { default: config }] = await Promise.all([
      import('payload'),
      import('@payload-config'),
    ])
    const payload = await getPayload({ config })
    const recent = await payload.find({
      collection: 'form-submissions',
      where: {
        and: [
          { phone: { equals: parsed.data.phone } },
          {
            createdAt: {
              greater_than: new Date(Date.now() - 60000).toISOString(),
            },
          },
        ],
      },
      limit: 1,
    })
    if (recent.docs.length)
      return {
        success: false,
        message:
          'Recebemos um contato recente com este número. Aguarde um minuto antes de enviar novamente.',
      }
    await payload.create({ collection: 'form-submissions', data: parsed.data })
    return {
      success: true,
      message:
        'Contato recebido! A equipe da Life vai conversar com você em breve.',
    }
  } catch {
    return {
      success: false,
      message:
        'Não foi possível enviar agora. Tente novamente ou fale com a equipe pelo WhatsApp.',
    }
  }
}
