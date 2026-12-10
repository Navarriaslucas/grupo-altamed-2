# Sugestões de design — site Grupo Altamed

Revisão feita em 23/11/2026 sobre o código da branch `orkesstra-integracao` (`src/routes/index.tsx`, `src/styles.css`, `src/routes/__root.tsx`) e sobre a página publicada em https://grupoaltamed.com.br/ (HTML de 237 KB, `robots.txt` e `sitemap.xml`).
Critérios usados: crítica de design, auditoria de UX, WCAG 2.1 AA, tipografia, espaçamento, padrão de página (página única de marketing, rota "home") e desempenho/SEO.
As referências `arquivo:linha` apontam para esta branch.

**Pontos fortes que valem preservar:** a mensagem do hero é clara ("Saúde e segurança para quem faz sua empresa acontecer") e vem com entregas concretas (PCMSO & PGR, LTCAT & AET, eSocial). As abas de serviço seguem o padrão ARIA com navegação por setas (`index.tsx:613-626`). O mapa tem dados reais do IBGE. O banner de cookies oferece as opções "Apenas necessários" e "Aceitar todos", e já há canonical, `lang="pt-BR"` e respeito a `prefers-reduced-motion`.

## Prioridades (impacto × esforço)

| # | Sugestão | Impacto | Esforço |
|---|----------|---------|---------|
| 1 | Números do "Quem somos" renderizados como "+0" | Alto (SEO, confiança) | Baixo |
| 2 | Foto da van em PNG de 1,78 MB | Alto (desempenho) | Baixo |
| 3 | O CTA principal só leva ao WhatsApp, e o formulário fica no fim da página | Alto (conversão) | Baixo |
| 4 | Dados estruturados (JSON-LD) ausentes | Alto (SEO local) | Baixo |
| 5 | Seis iframes do Instagram carregados na página inicial | Alto (desempenho) | Médio |
| 6 | Google Fonts com 10 pesos; 30 regras com peso 700/800 | Médio (desempenho, tipografia) | Baixo |
| 7 | "Trabalhe Conosco" aponta para `href="#"` | Médio (confiança, a11y) | Baixo |
| 8 | Contraste do botão flutuante de WhatsApp e textos de 10–12 px | Médio (a11y) | Baixo |
| 9 | Botão flutuante cobre campos e botões dos formulários no celular | Médio (conversão mobile) | Baixo |
| 10 | Artigos do blog só existem dentro de diálogos, e o sitemap tem uma única URL | Alto (SEO) | Alto |
| 11 | Menu sem "Contato" e sem âncora para a newsletter | Médio (conversão) | Baixo |
| 12 | Página 404 e tela de erro em inglês | Baixo (confiança) | Baixo |
| 13 | `og:image` hospedada em domínio genérico r2.dev e sem `og:url` | Médio (compartilhamento) | Baixo |
| 14 | Prova social sem nomes, depoimentos ou certificações | Médio (confiança) | Médio |
| 15 | Escala de espaçamento irregular (13, 22, 44 px...) | Baixo (acabamento) | Médio |

---

### 1. Números "+0" no HTML inicial
- **Problema:** `useAnimatedNumber` começa em `useState(0)` (`index.tsx:100`) e os contadores mostram `{anosCounter.value}` (`index.tsx:791-797`). O HTML do servidor sai com "+0 anos de mercado / +0 empresas", e a leitura da página publicada confirmou esse texto. Buscadores, prévias de link e leitores de tela leem "+0", e quem tem `prefers-reduced-motion` ou JS lento também vê zero.
- **Por que importa:** confiança e SEO. São os números que sustentam a autoridade da marca ("22 anos", "+1.000 empresas").
- **Mudança:** começar em `target` no SSR e animar a partir de 0 só depois da hidratação, quando o elemento entra na tela (e não animar com `prefers-reduced-motion`). Além disso, colocar o valor real num `aria-label` do card (ex.: `aria-label="Mais de 22 anos de mercado"`).

### 2. Van em PNG de 1,78 MB
- **Problema:** `altamed-unidade-movel-nova.png` tem 1.782.862 bytes (`src/assets/altamed-unidade-movel-nova.png.asset.json`) e é usada em `index.tsx:1270`. O logo é um PNG de 100 KB exibido com ~188 px.
- **Por que importa:** no 4G, só essa imagem custa vários segundos de banda e piora LCP/INP no celular.
- **Mudança:** reenviar a van como WebP/AVIF com ~1.200 px de largura (meta: < 150 KB) e usar `srcset` com 600/1200 w e `sizes`. O logo deve virar SVG ou PNG de 2× o tamanho exibido (< 15 KB). Manter `width`/`height` para não gerar CLS.

### 3. CTA principal só no WhatsApp e formulário no fim
- **Problema:** o "Fale com um especialista" do hero (`index.tsx:731-735`), o "Fale conosco" do topo (`index.tsx:671-675`) e o botão flutuante (`index.tsx:1638`) abrem o WhatsApp. O formulário, que agora cria lead qualificado no OrkeSSTra, só aparece depois de Blog, Setores e Instagram.
- **Por que importa:** no computador o WhatsApp Web atrapalha, e quem prefere e-mail (RH, compras) abandona. Leads de WhatsApp também não entram no CRM com cidade/porte.
- **Mudança:** no hero, deixar o botão primário "Fale com um especialista" levando a `#contato` e um link secundário "ou chame no WhatsApp". O "Fale conosco" do topo pode seguir no WhatsApp, mas no celular. Ver a seção de CTAs abaixo.

### 4. Sem dados estruturados
- **Problema:** a página publicada não tem nenhum `application/ld+json`. As 4 unidades com telefone e cidade (`units`, `index.tsx:170`) só existem em texto.
- **Por que importa:** SEO local ("medicina do trabalho Campinas", "exame admissional Valinhos") e painel de empresa no Google.
- **Mudança:** em `Route.head` de `index.tsx`, um `script type="application/ld+json"` com `Organization` (logo, `sameAs` do Instagram) e um `MedicalBusiness`/`LocalBusiness` por unidade (endereço, telefone, `areaServed: "BR"`). Gerar a partir do array `units` para não duplicar dados.

### 5. Seis iframes do Instagram
- **Problema:** `index.tsx:1441-1449` renderiza 6 `<iframe src="instagram.com/p/.../embed">`. Cada um carrega o JS e os cookies do Instagram, mesmo com `loading="lazy"` e mesmo antes do consentimento de cookies de terceiros.
- **Por que importa:** desempenho (muitas requisições e JS de terceiros), LGPD (cookies de terceiros sem consentimento) e pouca conversão (a seção leva o visitante para fora do site).
- **Mudança:** trocar por 6 miniaturas estáticas (imagem + link para o post) ou por um único card "Siga @grupoaltamed". Carregar o embed real só ao clicar.

### 6. Fontes e pesos demais
- **Problema:** `__root.tsx:99` carrega Urbanist e Epilogue com 400/500/600/700/800 (10 arquivos), e `styles.css` usa `font-weight: 700/800` em 30 regras.
- **Por que importa:** cada peso é um download que bloqueia a renderização. A hierarquia fica apoiada em negrito, não em tamanho.
- **Mudança:** limitar a 400/500/600 (Epilogue no corpo; Urbanist 600 nos títulos), trocar 700/800 por 600 e reforçar a hierarquia com tamanho. Considerar `font-display: optional` para os títulos ou auto-hospedar as fontes com `preload` do arquivo do H1.

### 7. "Trabalhe Conosco" sem destino
- **Problema:** `href="#"` no menu (`index.tsx:656`) e no rodapé (`index.tsx:1549`) dispara só um toast "ainda não está disponível". A leitura da página publicada também acusou o link vazio.
- **Por que importa:** um link morto no menu principal passa sensação de site inacabado, rola a página para o topo sem JS e é anunciado como link para leitores de tela.
- **Mudança:** tirar o item do menu até existir a vaga/plataforma, ou apontar para um e-mail/formulário real. Se ficar, virar `<button>`.

### 8. Contraste
- **Problema:** o botão flutuante usa ícone branco sobre `--whatsapp: oklch(0.72 0.17 150)` (`styles.css:33`, `.whatsapp-float` em `styles.css:1694`), um verde claro com contraste estimado abaixo de 3:1 para o ícone (WCAG 1.4.11). Há textos em 0,68–0,78 rem (≈11–12 px), como em `styles.css:2485` (0,68 rem) e nas etiquetas `.eyebrow` (`styles.css:265`).
- **Por que importa:** acessibilidade (AA) e leitura no celular, sob sol.
- **Mudança:** escurecer o verde do botão (≈ `#128C4A`, ou manter o verde da marca com o ícone em `--deep`). Nenhum texto abaixo de 12 px: subir 0,68 rem para 0,75 rem e garantir 4,5:1 nas etiquetas teal pequenas.

### 9. Botão flutuante sobre os formulários no celular
- **Problema:** `.whatsapp-float` é `position: fixed` com 64×64 px no canto inferior direito (`styles.css:1694-1706`) e cobre o botão "Enviar mensagem"/"Quero receber" e o campo de cidade enquanto a pessoa preenche.
- **Por que importa:** atrito no momento da conversão.
- **Mudança:** esconder o botão quando `#contato` ou `#newsletter` estiverem visíveis (IntersectionObserver) ou quando um campo do formulário tiver foco. No celular, reduzir para 52 px.

### 10. Blog sem páginas próprias e sitemap com uma URL
- **Problema:** os artigos de "Em pauta" abrem em `Dialog` (`index.tsx:1307` "Ler artigo"). O sitemap publicado lista só `https://grupoaltamed.com.br/`.
- **Por que importa:** o conteúdo de SST (NR-17, eSocial, PGR) é o que traria tráfego orgânico de cauda longa, e hoje não é indexável como página.
- **Mudança:** criar rotas `/blog/$slug` (exceção consciente à regra de página única só para conteúdo editorial; registrar no AGENTS.md), cada uma com título, descrição e JSON-LD `Article`, e incluí-las no `sitemap.xml` (`src/lib/sitemap.ts`). Cada artigo termina no CTA da newsletter.

### 11. Navegação sem Contato e sem newsletter
- **Problema:** o menu (`index.tsx:636-666`) tem Início, Sobre, Soluções, Diferenciais, Onde Atendemos, Em pauta e Trabalhe Conosco, mas não tem "Contato" (o rodapé tem). A nova seção `#newsletter` só aparece no rodapé.
- **Por que importa:** encontrar o caminho de conversão (Lei de Jakob: visitantes esperam "Contato" no topo).
- **Mudança:** substituir "Trabalhe Conosco" por "Contato" (`#contato`) no menu e acrescentar "Receba o Altamed Informa" no fim do menu mobile.

### 12. 404 e erro em inglês
- **Problema:** `__root.tsx:20-31` ("Page not found", "Go home") e `__root.tsx:48-67` ("This page didn't load", "Try again").
- **Por que importa:** a quebra de idioma reduz a confiança, e a tela não oferece caminho para o contato.
- **Mudança:** "Página não encontrada", "Voltar ao início" e um link "Fale com a Altamed" para `/#contato`. No erro: "Não foi possível carregar a página" / "Tentar de novo".

### 13. Prévia de compartilhamento
- **Problema:** `og:image` aponta para `pub-...r2.dev` (imagem gerada fora do repositório), não há `og:url` nem `og:locale`, e `__root.tsx:82-83` define título/descrição genéricos que o `index.tsx` sobrescreve.
- **Por que importa:** é a prévia do WhatsApp/LinkedIn, o principal canal de indicação B2B.
- **Mudança:** imagem 1200×630 com logo e foto em URL estável do próprio domínio, mais `og:url`, `og:locale=pt_BR`, `og:site_name` e `twitter:image`.

### 14. Prova social
- **Problema:** a seção "Experiência em diferentes áreas de atuação" lista setores sem nenhum nome de cliente, depoimento, certificação ou número verificável além dos contadores.
- **Por que importa:** em compras B2B de SST, a decisão passa por risco. Depoimentos de RH e o selo de conformidade com o eSocial reduzem a objeção.
- **Mudança:** 2–3 depoimentos curtos (cargo + setor, sem nome da empresa se houver restrição) logo antes do formulário de contato, mais selos (CRM, registro dos responsáveis técnicos e homologações).

### 15. Espaçamento irregular
- **Problema:** valores soltos como `padding: 13px 16px` (`styles.css:1547`), `44px` (`.field-grid`), `22px`, `0.78rem` e padding de seção de 110 px e 94 px convivendo (`styles.css:136`, `styles.css:1900`).
- **Por que importa:** ritmo visual e manutenção (a mesma seção tem medidas diferentes no computador e no celular).
- **Mudança:** tokens `--space-1…--space-16` (4/8/12/16/24/32/48/64), seções com 96 px no computador e 64 px no celular, e textos corridos com `max-width: 68ch` (hoje `.hero-copy > p` e `.about-copy > p` dependem da largura da coluna).

---

## Onde colocar os CTAs de newsletter e "Fale com um especialista"

O site tem dois públicos: quem **já precisa** de SST agora (exames, PGR vencido, fiscalização) e quem **está pesquisando** (RH que quer se manter atualizado). O CTA de especialista serve o primeiro; a newsletter captura o segundo, que hoje vai embora sem deixar contato.

1. **Hero:** primário "Fale com um especialista" → `#contato`; secundário em texto "ou chame no WhatsApp". Não colocar a newsletter no hero: ela competiria com a ação principal.
2. **Fim de cada aba de Serviços** (`index.tsx:1072`): manter "Solicitar proposta" no WhatsApp e acrescentar o link "Prefere por e-mail? Envie pelo formulário", que leva a `#contato` com o interesse já marcado (ex.: `#contato?interesse=pgr_pcmso`, lido pelo formulário).
3. **Depois do Blog "Em pauta"** (implementado nesta branch): a seção `#newsletter` "Altamed Informa" fica onde a pessoa acabou de consumir conteúdo, que é o momento de maior intenção para assinar. Depois do sucesso, o passo opcional "Quer que um especialista fale com você?" converte parte dos assinantes em leads.
4. **Dentro de cada artigo** (diálogo hoje, página no futuro): no fim, um bloco "Receba o próximo artigo no seu e-mail" que leva a `#newsletter` (ou um formulário inline com nome + e-mail).
5. **Mapa "Onde atendemos"** (`index.tsx:943`): quando o estado selecionado não tem unidade própria, o CTA "Falar sobre atendimento em {UF}" abre o formulário com o estado já preenchido, o que qualifica melhor que o WhatsApp genérico.
6. **Contato** (implementado): o formulário cria o lead no OrkeSSTra; depois do envio, o passo opcional pede cargo, unidades e interesses.
7. **Rodapé:** além do link "Newsletter Altamed Informa" (implementado), uma linha compacta com o campo de e-mail e o botão "Assinar", que leva a `#newsletter` com o e-mail já preenchido.
8. **Botão flutuante:** manter só o WhatsApp, escondê-lo sobre os formulários (sugestão 9) e não usar pop-up de newsletter na entrada (prejudica a experiência no celular e o SEO).

Medição sugerida: eventos `newsletter_inscricao`, `especialista_pedido` (com origem) e `contato_envio` no analytics (só com cookies de análise aceitos), para comparar a conversão de cada posição.

---

## Status de aplicação (branch `site-design`)

Aplicado com o mínimo de mudança visual (layout, cores e textos preservados):

| # | Situação | O que foi feito |
|---|----------|-----------------|
| 1 | Aplicado | Contadores começam no valor real (HTML do servidor: +22, +1.000, +45 mil); animam só após a hidratação e nunca com `prefers-reduced-motion`; `role="img"` + `aria-label` com o valor. |
| 2 | Parcial | `srcset`/`sizes` via `?w=` do CDN do Lovable (entrega AVIF/WebP sob demanda; a van de 1,78 MB passa a ~43 KB em 600 w), `width`/`height`, `decoding="async"` e `loading="lazy"`. Pendente: reenviar os PNG originais (van, logo) já em WebP/AVIF/SVG, para o arquivo de origem também ficar leve. |
| 3 | Aplicado | Hero e abas de serviço: botão principal leva a `#contato`; "ou chame no WhatsApp" como opção secundária; botão flutuante mantido. Não feito: pré-seleção de interesse por `#contato?interesse=`. |
| 4 | Aplicado | JSON-LD `Organization` + `LocalBusiness` das 4 unidades (cidade, UF, telefone já existentes; sem endereço de rua, que não consta no site). |
| 5 | Aplicado | Instagram: 6 placeholders; o iframe só é criado depois do clique em "Carregar publicação" (o cartão avisa sobre cookies do Instagram). Nenhum iframe/script de terceiros na carga inicial. |
| 6 | Aplicado (sem mudar o visual) | Google Fonts como fonte variável 400..800 (2 arquivos latin em vez de 10). Trocar 700/800 por 600 continua pendente (decisão de design). |
| 7 | Aplicado | "Trabalhe Conosco" aponta para `VAGAS_URL` (https://vagasgrupoaltamed.lovable.app, que existia antes do commit 7042b9f e responde 200). Com `VAGAS_URL` vazio vira botão com aviso, nunca `href="#"`. |
| 8 | Aplicado | Botão flutuante em `#128c4a`; textos de 0,68/0,72 rem subidos para 0,75 rem; foco visível claro sobre fundos escuros. Siglas do mapa (SVG decorativo) não alteradas. |
| 9 | Aplicado | Botão flutuante recolhe enquanto `#contato`/`#newsletter` estão na tela; 52 px no celular. |
| 10 | Pendente | Artigos em rotas próprias e sitemap. |
| 11 | Aplicado | Menu com "Contato" e, no celular, "Receba o Altamed Informa". Entre 901 e 1080 px o item "Início" some do menu para caber. |
| 12 | Aplicado | 404 e tela de erro em português, com "Fale com a Altamed". |
| 13 | Parcial | `og:url`, `og:locale`, `og:site_name` adicionados. A `og:image` não está no repositório (é injetada pela plataforma, em domínio r2.dev) e não há imagem 1200x630 versionada; mantida como está. Pendente: enviar a imagem e apontar para o domínio. |
| 14 | Pendente | Depoimentos e certificações (falta conteúdo). |
| 15 | Pendente | Escala de espaçamento. |
