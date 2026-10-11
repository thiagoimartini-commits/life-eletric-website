import type { InputHTMLAttributes } from 'react'
import { cn } from '@/lib/utils'
import s from './Input.module.css'
export function Input({
  label,
  error,
  className,
  id,
  ...props
}: InputHTMLAttributes<HTMLInputElement> & { label: string; error?: string }) {
  return (
    <div className={s.field}>
      <label htmlFor={id} className={s.field__label}>
        {label}
      </label>
      <input
        id={id}
        className={cn(s.field__input, className)}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : undefined}
        {...props}
      />
      {error && (
        <span id={`${id}-error`} className={s.field__label}>
          {error}
        </span>
      )}
    </div>
  )
}
