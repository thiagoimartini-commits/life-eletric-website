# Verificação — 08/10/2026

- `npm run typecheck`: passou.
- `npm test`: 4 testes passaram (normalização de telefone, consentimento, entradas inválidas e honeypot).
- `npm run build`: passou com Next.js 16.4.0. Homepage, privacidade, robots e sitemap pré-renderizados; admin e REST API dinâmicos.
- Navegador: filtros Todos/Scooters, expansão dos sete modelos, ficha X11, fechamento com Escape, mensagem de WhatsApp correspondente ao produto, FAQ, menu móvel com fechamento após navegação.
- Formulário sem infraestrutura configurada: retorno explícito de indisponibilidade; nenhum dado enviado a terceiros, nenhum sucesso falso.
- Responsividade: desktop 1280 px, celular 390 px e 320 px. Verificação final a 320 px: scrollWidth = innerWidth = 320, sem rolagem horizontal.
- Console público: sem erros ou avisos na verificação dos fluxos.
- Tokens: 220 nomes previstos na skill presentes, nenhum token adicional. Zero declarações CSS transition/animation nos componentes públicos.
- Capturas: `docs/screenshots/desktop.jpg` e `docs/screenshots/mobile.jpg`.

## Integrações ainda não verificadas ao vivo

Não foram fornecidas credenciais de Neon, Payload, Vercel Blob ou Brevo. A persistência, autenticação do painel, upload e entrega de e-mail precisam de teste integrado após a configuração. A API retorna 503 sem banco/segredo configurados. O site atual não foi alterado nem foi realizado deploy.

## Dependências

Next.js atualizado para 16.4.0. Overrides de undici 7.30 e DOMPurify 3.4.16 aplicados para correções disponíveis. O `npm audit` ainda aponta 15 alertas transitivos (10 high, 5 moderate), originados em braces <=3.0.3 e esbuild <=0.24.2 via ferramentas e dependências do Payload. Não aplicado downgrade automático do Payload recomendado por `audit --force`. Rever atualizações dessas cadeias antes de ativar o CMS em produção.
