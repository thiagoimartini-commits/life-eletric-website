# Painel administrativo — desativado

Tudo nesta pasta está **fora do ar**. No App Router, uma pasta que começa com `_`
é privada: nada aqui dentro vira rota. O código continua no projeto e passa pelo
`typecheck`, para poder ser religado sem retrabalho.

| Pasta | Rota original | O que é |
|---|---|---|
| `(painel)/painel/` | `/painel/*` | Dashboard, analytics, clientes e leads, dados da empresa, usuários |
| `acesso/` | `/acesso` | Login (e criação do primeiro administrador) |
| `(payload)/` | `/admin/*`, `/api/*` | Admin e API REST do Payload (inclui `/api/users/login`) |

Componentes e dados do painel continuam em `components/painel/` e `lib/painel/`.

## O que continua funcionando com o painel desligado

- O formulário de contato grava os leads no banco (Payload Local API, no servidor).
- O contador de visitas (`app/api/track`) continua registrando, sem cookies.
- Não há envio de e-mail.

## Para religar

1. Mover de volta: `app/_painel/(painel)` → `app/(painel)`,
   `app/_painel/acesso` → `app/(marketing)/acesso`,
   `app/_painel/(payload)` → `app/(payload)`.
2. Atualizar o caminho em `components/painel/forms.tsx` (import de `actions`) e
   `admin.importMap.importMapFile` em `payload.config.ts`.
3. Se quiser `/admin` levando ao painel, recriar os `redirects` em `next.config.mjs`
   (`/admin/login` e `/admin/create-first-user` → `/acesso`; `/admin/:path*` → `/painel`).
