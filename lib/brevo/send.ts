import 'server-only'
export async function sendEmail({
  to,
  subject,
  htmlContent,
  replyTo,
}: {
  to: { email: string; name?: string }[]
  subject: string
  htmlContent: string
  replyTo?: { email: string; name: string }
}) {
  if (!process.env.BREVO_API_KEY || !process.env.BREVO_SENDER_EMAIL)
    throw new Error('Brevo is not configured')
  const response = await fetch('https://api.brevo.com/v3/smtp/email', {
    method: 'POST',
    headers: {
      'api-key': process.env.BREVO_API_KEY,
      'content-type': 'application/json',
    },
    body: JSON.stringify({
      sender: {
        name: process.env.BREVO_SENDER_NAME || 'Life Eletric',
        email: process.env.BREVO_SENDER_EMAIL,
      },
      to,
      subject,
      htmlContent,
      replyTo,
    }),
    signal: AbortSignal.timeout(15000),
  })
  if (!response.ok) throw new Error(`Brevo returned ${response.status}`)
}
export function escapeHTML(value: unknown) {
  return String(value ?? '').replace(
    /[&<>"']/g,
    (c) =>
      ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[
        c
      ]!,
  )
}
