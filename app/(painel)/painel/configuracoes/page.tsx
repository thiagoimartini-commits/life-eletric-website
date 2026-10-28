import { requireUser } from '@/lib/painel/auth'
import { saveSettings } from '../actions'
import { PageHeader, Panel, Field, Textarea } from '@/components/painel/ui'
import { ActionForm, SubmitButton } from '@/components/painel/forms'
import { Input } from '@/components/ui/Input'
import s from '../settings.module.css'
export const metadata = { title: 'Dados da empresa' }
export default async function Configuracoes() {
  const { payload } = await requireUser()
  const st = await payload.findGlobal({ slug: 'site-settings' })
  return (
    <>
      <PageHeader
        title="Dados da empresa"
        description="Informações públicas da empresa, exibidas no rodapé do site."
      />
      <Panel>
        <ActionForm action={saveSettings} className={s.form}>
          <fieldset className={s.fieldset}>
            <legend className={s.legend}>Dados da empresa</legend>
            <Input
              id="siteName"
              name="siteName"
              label="Nome"
              defaultValue={st.siteName ?? ''}
            />
            <Input
              id="phone"
              name="phone"
              label="Telefone"
              defaultValue={st.phone ?? ''}
            />
            <Input
              id="contactEmail"
              name="contactEmail"
              type="email"
              label="E-mail público"
              defaultValue={st.contactEmail ?? ''}
            />
            <Input
              id="instagram"
              name="instagram"
              type="url"
              label="Instagram"
              defaultValue={st.social?.instagram ?? ''}
            />
            <Field label="Endereço">
              <Textarea
                name="address"
                defaultValue={st.address ?? ''}
                rows={3}
              />
            </Field>
          </fieldset>
          <SubmitButton>Salvar alterações</SubmitButton>
        </ActionForm>
      </Panel>
    </>
  )
}
