'use client'
import { useEffect, useState, type FormEvent } from 'react'
import { Button } from '@/components/ui/Button'
import { Heading } from '@/components/ui/Heading'
import { Input } from '@/components/ui/Input'
import { Text } from '@/components/ui/Text'
import { Icon } from '@/components/ui/Icon'
import s from './page.module.css'
// Only same-site panel paths, so ?redirect= can't be used as an open redirect.
function target(redirect: string | null) {
  return redirect?.startsWith('/painel') ? redirect : '/painel'
}
export function LoginForm() {
  const [setup, setSetup] = useState(false)
  const [error, setError] = useState('')
  const [pending, setPending] = useState(false)
  // No users yet → this page creates the first admin (replaces Payload's view).
  useEffect(() => {
    fetch('/api/users/init')
      .then((r) => r.json())
      .then((d) => setSetup(d.initialized === false))
      .catch(() => {})
  }, [])
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = Object.fromEntries(new FormData(e.currentTarget))
    if (setup && data.password !== data.confirm) {
      setError('As senhas não conferem.')
      return
    }
    setPending(true)
    setError('')
    try {
      // Both endpoints set the HttpOnly payload-token cookie on success.
      // first-register is refused by Payload once any user exists.
      const res = await fetch(
        setup ? '/api/users/first-register' : '/api/users/login',
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          credentials: 'include',
          body: JSON.stringify(
            setup
              ? { name: data.name, email: data.email, password: data.password }
              : { email: data.email, password: data.password },
          ),
        },
      )
      if (res.ok) {
        window.location.assign(
          target(new URLSearchParams(location.search).get('redirect')),
        )
        return
      }
      setError(
        setup
          ? 'Não foi possível criar o administrador. Confira os dados e tente novamente.'
          : res.status === 401
            ? 'E-mail ou senha incorretos.'
            : res.status === 403 || res.status === 423
              ? 'Acesso bloqueado temporariamente após várias tentativas. Tente novamente em alguns minutos.'
              : 'Painel indisponível no momento. Tente novamente mais tarde.',
      )
    } catch {
      setError('Sem conexão. Verifique a internet e tente novamente.')
    }
    setPending(false)
  }
  return (
    <>
      <Heading as="h2" size="h4" className={s.login_acesso_heading}>
        {setup ? 'Crie o primeiro acesso' : 'Entrar'}
      </Heading>
      <Text size="sm">
        {setup
          ? 'Este usuário será o administrador do painel e poderá cadastrar a equipe.'
          : 'Acesso restrito à equipe autorizada.'}
      </Text>
      <form onSubmit={submit} className={s.login_acesso_form}>
        {setup && (
          <Input
            id="name"
            name="name"
            label="Nome"
            autoComplete="name"
            placeholder="Como podemos te chamar?"
            required
          />
        )}
        <Input
          id="email"
          name="email"
          type="email"
          label="E-mail"
          autoComplete="email"
          placeholder="voce@lifeeletric.com"
          required
        />
        <Input
          id="password"
          name="password"
          type="password"
          label="Senha"
          autoComplete={setup ? 'new-password' : 'current-password'}
          minLength={setup ? 8 : undefined}
          required
        />
        {setup && (
          <Input
            id="confirm"
            name="confirm"
            type="password"
            label="Confirme a senha"
            autoComplete="new-password"
            minLength={8}
            required
          />
        )}
        <Button type="submit" isLoading={pending}>
          {setup ? 'Criar e entrar' : 'Entrar no painel'} <Icon name="arrow" />
        </Button>
        {error && (
          <Text size="sm" role="alert">
            {error}
          </Text>
        )}
        {!setup && (
          <Text size="sm">
            Esqueceu a senha? Peça a outra pessoa da equipe para definir uma
            nova em Usuários.
          </Text>
        )}
      </form>
    </>
  )
}
