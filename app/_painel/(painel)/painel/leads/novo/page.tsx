import { ArrowLeft } from '@phosphor-icons/react/dist/ssr'
import { createLead } from '../../actions'
import { PageHeader, Panel } from '@/components/painel/ui'
import { ActionForm, SubmitButton } from '@/components/painel/forms'
import { Input } from '@/components/ui/Input'
import s from '../[id]/page.module.css'
export const metadata = { title: 'Novo cliente' }
export default function NewLead() {
  return (
    <>
      <a href="/painel/leads" className={s.back}>
        <ArrowLeft /> Clientes e leads
      </a>
      <PageHeader
        title="Novo cliente"
        description="Cadastre um contato que chegou pela loja, telefone ou Instagram. A equipe não recebe aviso por e-mail destes cadastros."
      />
      <Panel>
        <ActionForm action={createLead} className={s.form}>
          <Input
            id="name"
            name="name"
            label="Nome"
            autoComplete="off"
            required
            minLength={2}
            maxLength={100}
          />
          <Input
            id="phone"
            name="phone"
            type="tel"
            label="WhatsApp"
            placeholder="(48) 99999-9999"
            required
          />
          <Input
            id="email"
            name="email"
            type="email"
            label="E-mail"
            required
            maxLength={150}
          />
          <Input
            id="interest"
            name="interest"
            label="Interesse"
            placeholder="Modelo ou o que a pessoa procura"
            maxLength={500}
          />
          <label className={s.consent}>
            <input type="checkbox" name="consent" required />
            <span>O cliente autorizou o contato da Life Eletric.</span>
          </label>
          <SubmitButton>Cadastrar cliente</SubmitButton>
        </ActionForm>
      </Panel>
    </>
  )
}
