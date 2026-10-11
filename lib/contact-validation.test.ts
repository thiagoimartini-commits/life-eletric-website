import { test } from 'node:test'
import assert from 'node:assert/strict'
import { validateContact } from './contact-validation'
function valid() {
  const f = new FormData()
  Object.entries({
    name: 'Cliente Teste',
    email: 'teste@example.com',
    phone: '(48) 98888-7777',
    interest: 'V40 PRO',
    consent: 'on',
  }).forEach(([k, v]) => f.set(k, v))
  return f
}
test('normalizes phone and preserves explicit consent', () => {
  const result = validateContact(valid())
  assert.equal(result.data?.phone, '48988887777')
  assert.equal(result.data?.status, 'new')
  assert.equal(result.data?.consent, true)
})
test('rejects missing consent', () => {
  const f = valid()
  f.delete('consent')
  assert.ok(validateContact(f).error)
})
test('rejects malformed contact details', () => {
  for (const [key, value] of [
    ['name', 'A'],
    ['email', 'invalid'],
    ['phone', '123'],
    ['interest', 'x'.repeat(501)],
  ]) {
    const f = valid()
    f.set(key, value)
    assert.ok(validateContact(f).error, key)
  }
})
test('rejects automated honeypot submissions', () => {
  const f = valid()
  f.set('website', 'https://spam.example')
  assert.ok(validateContact(f).error)
})
