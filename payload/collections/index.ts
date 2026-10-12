import type { CollectionConfig, Access } from 'payload'
const admin: Access = ({ req }) => !!req.user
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
export const FormSubmissions: CollectionConfig = {
  slug: 'form-submissions',
  labels: { singular: 'Contato', plural: 'Contatos recebidos' },
  admin: {
    useAsTitle: 'name',
    group: 'Contatos',
    description: 'Acompanhe cada conversa, do primeiro contato à venda.',
    defaultColumns: ['name', 'phone', 'status', 'createdAt'],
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
      name: 'source',
      label: 'Origem',
      type: 'text',
      index: true,
      admin: { position: 'sidebar', readOnly: true },
    },
  ],
}
// First-party, cookieless page views (no IP stored; visitor is a daily hash).
export const PageViews: CollectionConfig = {
  slug: 'page-views',
  labels: { singular: 'Visita', plural: 'Visitas' },
  admin: {
    useAsTitle: 'path',
    group: 'Administração',
    description: 'Visitas registradas pelo próprio site, sem cookies.',
    defaultColumns: ['path', 'source', 'device', 'createdAt'],
    hidden: true,
  },
  access: {
    read: admin,
    create: () => false,
    update: () => false,
    delete: () => false,
  },
  fields: [
    { name: 'path', type: 'text', required: true, index: true },
    { name: 'source', type: 'text', index: true },
    { name: 'referrer', type: 'text' },
    { name: 'device', type: 'text' },
    { name: 'visitor', type: 'text', required: true, index: true },
    { name: 'landing', type: 'checkbox', defaultValue: false },
  ],
}
