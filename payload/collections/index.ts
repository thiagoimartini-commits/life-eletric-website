import type { CollectionConfig, Access } from 'payload'
const admin: Access = ({ req }) => !!req.user
const published: Access = ({ req }) =>
  req.user ? true : { status: { equals: 'published' } }
export const Users: CollectionConfig = {
  slug: 'users',
  auth: true,
  labels: { singular: 'Usuário', plural: 'Usuários' },
  admin: {
    useAsTitle: 'email',
    group: 'Administração',
    description: 'Pessoas autorizadas a administrar o site.',
    defaultColumns: ['name', 'email'],
  },
  access: { read: admin, create: admin, update: admin, delete: admin },
  fields: [{ name: 'name', label: 'Nome', type: 'text', required: true }],
}
export const Media: CollectionConfig = {
  slug: 'media',
  labels: { singular: 'Mídia', plural: 'Biblioteca de mídia' },
  admin: {
    useAsTitle: 'alt',
    group: 'Conteúdo',
    description: 'Imagens armazenadas no Vercel Blob.',
    defaultColumns: ['alt', 'filename', 'createdAt'],
  },
  upload: {
    disableLocalStorage: true,
    mimeTypes: ['image/*'],
    imageSizes: [
      { name: 'card', width: 800 },
      { name: 'hero', width: 1920 },
    ],
  },
  access: {
    read: () => true,
    create: ({ req }) => !!req.user && !!process.env.BLOB_READ_WRITE_TOKEN,
    update: admin,
    delete: admin,
  },
  fields: [
    { name: 'alt', label: 'Descrição da imagem', type: 'text', required: true },
  ],
}
export const Posts: CollectionConfig = {
  slug: 'posts',
  labels: { singular: 'Artigo', plural: 'Artigos' },
  admin: {
    useAsTitle: 'title',
    group: 'Conteúdo',
    description: 'Escreva e publique artigos sobre mobilidade elétrica.',
    defaultColumns: ['title', 'status', 'updatedAt'],
  },
  access: { read: published, create: admin, update: admin, delete: admin },
  versions: { drafts: true },
  fields: [
    { name: 'title', label: 'Título', type: 'text', required: true },
    { name: 'slug', type: 'text', required: true, unique: true },
    { name: 'excerpt', label: 'Resumo', type: 'textarea' },
    { name: 'cover', label: 'Capa', type: 'upload', relationTo: 'media' },
    { name: 'content', label: 'Conteúdo', type: 'richText', required: true },
    {
      name: 'status',
      type: 'select',
      defaultValue: 'draft',
      options: [
        { label: '📝 Rascunho', value: 'draft' },
        { label: '✅ Publicado', value: 'published' },
        { label: '🗄️ Arquivado', value: 'archived' },
      ],
      admin: { position: 'sidebar' },
    },
    {
      name: 'seo',
      type: 'group',
      fields: [
        { name: 'title', type: 'text' },
        { name: 'description', type: 'textarea' },
      ],
    },
  ],
}
export const NotificationRecipients: CollectionConfig = {
  slug: 'notification-recipients',
  labels: { singular: 'Destinatário', plural: 'Notificações' },
  admin: {
    useAsTitle: 'email',
    group: 'Contatos',
    description: 'Quem recebe os avisos de novos contatos por e-mail.',
    defaultColumns: ['name', 'email', 'active'],
  },
  access: { read: admin, create: admin, update: admin, delete: admin },
  fields: [
    { name: 'name', label: 'Nome', type: 'text', required: true },
    { name: 'email', type: 'email', required: true, unique: true },
    { name: 'active', label: 'Ativo', type: 'checkbox', defaultValue: true },
  ],
}
export const FormSubmissions: CollectionConfig = {
  slug: 'form-submissions',
  labels: { singular: 'Contato', plural: 'Contatos recebidos' },
  admin: {
    useAsTitle: 'name',
    group: 'Contatos',
    description: 'Acompanhe cada conversa, do primeiro contato à venda.',
    defaultColumns: [
      'name',
      'phone',
      'status',
      'notificationSent',
      'createdAt',
    ],
  },
  access: { read: admin, create: admin, update: admin, delete: () => false },
  fields: [
    { name: 'name', label: 'Nome', type: 'text', required: true },
    { name: 'email', type: 'email', required: true },
    { name: 'phone', label: 'WhatsApp', type: 'text', required: true },
    { name: 'interest', label: 'Interesse', type: 'textarea' },
    {
      name: 'consent',
      label: 'Consentimento para responder',
      type: 'checkbox',
      required: true,
    },
    {
      name: 'status',
      label: 'Etapa',
      type: 'select',
      defaultValue: 'new',
      options: [
        { label: '🆕 Novo', value: 'new' },
        { label: '👀 Em análise', value: 'reviewing' },
        { label: '📞 Contatado', value: 'contacted' },
        { label: '💬 Em andamento', value: 'in-progress' },
        { label: '✅ Convertido', value: 'converted' },
        { label: '❌ Fechado', value: 'closed' },
      ],
      admin: { position: 'sidebar' },
    },
    { name: 'notes', label: 'Notas internas', type: 'textarea' },
    {
      name: 'notificationSent',
      label: 'Notificação enviada',
      type: 'checkbox',
      defaultValue: false,
      admin: { position: 'sidebar', readOnly: true },
    },
  ],
  hooks: {
    afterChange: [
      async ({ doc, operation, req }) => {
        if (operation !== 'create') return
        try {
          const recipients = await req.payload.find({
            collection: 'notification-recipients',
            where: { active: { equals: true } },
            pagination: false,
            req,
          })
          if (!recipients.docs.length) return
          const { sendEmail, escapeHTML } = await import('@/lib/brevo/send')
          await sendEmail({
            to: recipients.docs.map((r) => ({ email: r.email, name: r.name })),
            subject: 'Novo contato — Life Eletric',
            replyTo: { email: doc.email, name: doc.name },
            htmlContent: `<h1>Novo contato pelo site</h1><p><strong>Nome:</strong> ${escapeHTML(doc.name)}</p><p><strong>E-mail:</strong> ${escapeHTML(doc.email)}</p><p><strong>WhatsApp:</strong> ${escapeHTML(doc.phone)}</p><p><strong>Interesse:</strong> ${escapeHTML(doc.interest)}</p>`,
          })
          await req.payload.update({
            collection: 'form-submissions',
            id: doc.id,
            data: { notificationSent: true },
            req,
          })
        } catch {
          req.payload.logger.error(
            'Contact saved, but the notification could not be delivered. Check Brevo configuration.',
          )
        }
      },
    ],
  },
}
