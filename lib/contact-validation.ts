export type ContactState = { success: boolean; message: string }
export function validateContact(form: FormData) {
  const name = String(form.get('name') || '').trim(),
    email = String(form.get('email') || '').trim(),
    phone = String(form.get('phone') || '').replace(/\D/g, ''),
    interest = String(form.get('interest') || '').trim()
  if (form.get('website'))
    return { error: 'Não foi possível enviar. Entre em contato pelo WhatsApp.' }
  if (name.length < 2 || name.length > 100)
    return { error: 'Informe seu nome, entre 2 e 100 caracteres.' }
  if (email.length > 150 || !/^\S+@[^\s@]+\.[^\s@]+$/.test(email))
    return { error: 'Informe um e-mail válido.' }
  if (phone.length < 10 || phone.length > 13)
    return { error: 'Informe um WhatsApp válido, com DDD.' }
  if (interest.length > 500)
    return { error: 'Use até 500 caracteres para descrever seu interesse.' }
  if (form.get('consent') !== 'on')
    return {
      error: 'Precisamos do seu consentimento para responder ao contato.',
    }
  return {
    data: {
      name,
      email,
      phone,
      interest,
      consent: true,
      status: 'new' as const,
    },
  }
}
