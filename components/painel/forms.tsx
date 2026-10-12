'use client'
import { useActionState, type ReactNode } from 'react'
import { useFormStatus } from 'react-dom'
import { Button } from '@/components/ui/Button'
import type { ActionState } from '@/app/_painel/(painel)/painel/actions'
import s from './forms.module.css'
export function SubmitButton({
  children,
  variant,
}: {
  children: ReactNode
  variant?: 'primary' | 'secondary' | 'tertiary'
}) {
  const { pending } = useFormStatus()
  return (
    <Button type="submit" size="sm" variant={variant} isLoading={pending}>
      {children}
    </Button>
  )
}
/** A form bound to an ActionState server action, with its message below. */
export function ActionForm({
  action,
  children,
  className,
}: {
  action: (state: ActionState, form: FormData) => Promise<ActionState>
  children: ReactNode
  className?: string
}) {
  // React resets uncontrolled fields after the action; defaults re-render
  // from the server via revalidatePath.
  const [state, run] = useActionState(action, { ok: false, message: '' })
  return (
    <form action={run} className={className}>
      {children}
      {state.message && (
        <p className={s.message} data-ok={state.ok || undefined} role="status">
          {state.message}
        </p>
      )}
    </form>
  )
}
/** Asks before running a destructive server action. */
export function ConfirmButton({
  action,
  message,
  children,
}: {
  action: () => Promise<void>
  message: string
  children: ReactNode
}) {
  return (
    <form
      action={action}
      onSubmit={(e) => {
        if (!confirm(message)) e.preventDefault()
      }}
    >
      <SubmitButton variant="tertiary">{children}</SubmitButton>
    </form>
  )
}
