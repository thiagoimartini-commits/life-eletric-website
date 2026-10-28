// Creates a panel user, or sets a new password if the e-mail already exists.
// Lists the current accounts first. Run: `npm run user`
import { createInterface } from 'node:readline/promises'
import pg from 'pg'
import { getPayload } from 'payload'
import config from '../payload.config'

// The first connection after Neon has been idle can time out while it wakes
// up; knock (with a longer timeout) until it answers before Payload connects.
for (let i = 1; ; i++) {
  const db = new pg.Client({
    connectionString: process.env.DATABASE_URL,
    connectionTimeoutMillis: 20_000,
  })
  try {
    await db.connect()
    await db.end()
    break
  } catch (e) {
    if (i === 6) throw e
    console.log('Aguardando o banco de dados...')
  }
}

const payload = await getPayload({ config })
const { docs } = await payload.find({
  collection: 'users',
  depth: 0,
  pagination: false,
})
console.log('\nContas do painel:')
docs.forEach((u) => console.log(`  - ${u.email}${u.name ? ` (${u.name})` : ''}`))

const rl = createInterface({ input: process.stdin, output: process.stdout })
const email = (await rl.question('\nE-mail (novo ou existente): '))
  .trim()
  .toLowerCase()
if (!email) process.exit(0)
const existing = docs.find((u) => u.email === email)
const name = existing
  ? existing.name
  : (await rl.question('Nome: ')).trim()

// Hide the password while it is typed.
process.stdout.write('Senha (mín. 8 caracteres): ')
const out = rl as unknown as { _writeToOutput: (s: string) => void }
out._writeToOutput = () => {}
const password = await rl.question('')
rl.close()
process.stdout.write('\n')
if (password.length < 8) {
  console.error('Senha curta demais. Nada foi alterado.')
  process.exit(1)
}

if (existing) {
  await payload.update({ collection: 'users', id: existing.id, data: { password } })
  console.log(`Senha de ${email} alterada.`)
} else {
  await payload.create({ collection: 'users', data: { email, name, password } })
  console.log(`Conta ${email} criada.`)
}
console.log('Entre em /acesso com esse e-mail e senha.')
process.exit(0)
