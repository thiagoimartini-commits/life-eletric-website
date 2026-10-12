# Life Eletric

Website em Next.js App Router, TypeScript e CSS Modules, com Payload CMS, Neon, Vercel Blob e Brevo. Design tokens em `styles/globals.css`; componentes compartilhados em `components/ui` e `components/layout`.

## Desenvolvimento

```sh
npm install
npm run dev
```

Abra http://localhost:3000. O site público e os links de WhatsApp funcionam sem credenciais externas.

## Ativar painel e formulários

Copie `.env.example` para `.env.local` e configure as variáveis no ambiente:

- `DATABASE_URL`: conexão PostgreSQL do Neon.
- `PAYLOAD_SECRET`: segredo aleatório exclusivo, com pelo menos 32 caracteres.
- `NEXT_PUBLIC_SITE_URL`: URL canônica da publicação.

Acesse `/acesso` para entrar no painel (`/painel`); sem nenhum usuário, a mesma página cria o primeiro administrador. O painel reúne dashboard, analytics próprio (sem cookies), clientes e leads, dados da empresa e usuários. O formulário do site valida no servidor e salva o lead como `new`, com a origem da visita. Não há envio de e-mail.

Aplique as migrações do Payload em produção. Para a primeira configuração com Neon de desenvolvimento, Payload sincroniza o schema automaticamente. Gere a migração inicial contra o banco configurado com `npx payload migrate:create`, revise e versione os arquivos; execute `npx payload migrate` antes da publicação. Nunca use o banco de produção como banco de desenvolvimento.

## Validação

```sh
npm run typecheck
npm test
npm run build
```

## Conteúdo

`lib/catalog.ts` contém os sete modelos e as condições verificadas no site anterior. Textos institucionais em `components/home`. Fotos originais em `public/images`; hero editorial gerado por IA documentado em `docs/design-direction.md`. O rodapé usa configurações do Payload quando conectado (cache de 60 segundos).

Publicação: importe o projeto na Vercel e configure as variáveis. O site atual não foi modificado. Confira preços/estoque, condições de garantia e privacidade com a empresa antes de publicar.
