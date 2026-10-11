import type { GlobalConfig } from 'payload'
export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  label: 'Configurações do site',
  admin: {
    group: 'Conteúdo',
    description: 'Informações da marca exibidas no rodapé do site.',
  },
  access: { read: () => true, update: ({ req }) => !!req.user },
  fields: [
    {
      name: 'siteName',
      label: 'Nome',
      type: 'text',
      defaultValue: 'Life Eletric',
    },
    { name: 'contactEmail', label: 'E-mail público', type: 'email' },
    {
      name: 'phone',
      label: 'Telefone',
      type: 'text',
      defaultValue: '(48) 98804-7390',
    },
    {
      name: 'address',
      label: 'Endereço',
      type: 'textarea',
      defaultValue: 'Rua Nirberto Haase, 60 — Santa Mônica, Florianópolis, SC',
    },
    { name: 'logo', type: 'upload', relationTo: 'media' },
    {
      name: 'social',
      type: 'group',
      fields: [
        {
          name: 'instagram',
          type: 'text',
          defaultValue: 'https://www.instagram.com/lifeeletric.floripa/',
        },
      ],
    },
  ],
}
