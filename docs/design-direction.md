# Life Eletric — direção do projeto

Criado em 08/10/2026.

## Fontes
- Conteúdo e fotos de produto: https://lifeeletric.com/ (consulta em 08/10/2026).
- Referência de composição: https://lojapace.com/ — navegação em cápsula, fotografia editorial, títulos amplos, sequência de produto → marca → suporte → dúvidas → contato.
- Skill: /Users/thiagomartini/.claude/skills/design-system/SKILL.md.

## Identidade e decisões
Marca preservada: logotipo original e amarelo #FFCB11. Escala de amarelos configurada nos nove tokens de marca. Inter, preto e off-white; componentes CSS Modules, com conjunto integral de tokens da skill. Sem Tailwind, CSS transitions ou CSS animations. GSAP respeita preferência por movimento reduzido e limpa apenas o contexto do componente.

Todos os tokens previstos na skill foram copiados. Ajustados somente cores de marca e mapeamentos semânticos para contraste; nenhum token adicional criado. Espaçamentos e escala tipográfica preservados.

O hero usa uma imagem editorial gerada por IA a partir da foto original da V40 PRO. As fichas utilizam fotografias reais. O catálogo mantém modelos esgotados. A scooter aparece como X11 no título do site original e como X12 no texto do link de WhatsApp original; adotado X11, com orientação para confirmar a versão com a equipe. A V35 tem autonomia conflitante na copy original (120 km na ficha, 240 km em trecho editorial); mantida a referência conservadora da ficha, sem repetir 240 km. Não copiamos depoimentos sem fonte ou promessas de serviços exclusivos da Pace.

## Imagem editorial
Arquivo: public/images/hero.webp. Gerada com a ferramenta integrada image_gen (sem API/CLI), otimizada em WebP com sharp.
Prompt: “Use case: compositing. Create a premium photographic campaign image for Life Eletric electric bicycle store in Florianopolis. The input is the exact product reference, a black INOW V40 electric bike with thick fat tires and brown long seat. Preserve accurate bike geometry and details. Place this bike parked on a coastal concrete boardwalk in Florianopolis, turquoise calm sea, distant green island mountains, muted pale blue sky, warm sun from upper left. Wide landscape composition 3:2. Bike occupies the RIGHT 55% of frame, complete wheels visible, natural side three-quarter view. LEFT 45% largely open sea and muted sky with quiet shaded tones, to allow white website headline overlay. Premium analog film editorial photography, authentic tactile asphalt, soft warm late afternoon light, subtle film grain, tasteful color grade. No people, no text, no artificial graphics, no watermarks. This is a lifestyle campaign visual, not a screenshot of a website.”

## Infraestrutura
Next.js App Router + TypeScript. Layouts raiz separados para marketing e Payload, para o admin não herdar estilos públicos. Payload: posts, media, form-submissions, notification-recipients, users e global site-settings. Autenticação nativa do Payload. Uploads exclusivamente no Vercel Blob; sem fallback de gravação local. O helper de upload é server-only e precisa de autenticação no chamador.

Site público abre sem credenciais. Sem banco/secret, painel apresenta orientação de configuração; formulário informa indisponibilidade e oferece WhatsApp, nunca sucesso falso. As informações do rodapé leem site-settings quando conectado, com cache de 60 segundos. Os produtos ficam em lib/catalog.ts.
