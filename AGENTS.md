<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- The site is multi-page: one TanStack route per page (/, /servicos, /servicos/$servico, /clientes, /sobre, /unidades, /unidades/$cidade, /exame-admissional, /calendario-sst, /entenda-sst, /contato, /seja-um-franqueado), with header, footer and floating buttons in src/components/site/SiteLayout.tsx rendered from __root.tsx, because the owner asked for separate pages that sell instead of one long landing page.
- Shared page content (services, sectors, regions) lives in src/lib/site-conteudo.ts and reusable sections in src/components/site/, because several pages show the same blocks.
- Every page component calls usePaginaPronta() (SiteLayout), because entrance animations may only touch section classes after the page has hydrated.
- SST calendar data is static in src/lib/calendario-sst-<year>.ts with weekdays computed, month and filter kept in the URL, because the dates come from the official PDF and links must be shareable.
- Store user-provided website imagery as CDN asset pointers and keep only the compact brand favicon in public, because uploaded media should not burden the source repository.
- Brazil map state outlines live as generated static data in src/lib/brazil-states.ts, because real geography must not be hand-drawn and needs no runtime fetch.
- Newsletter and contact leads go to OrkeSSTra only from the server (createServerFn in src/lib/orkesstra.functions.ts) with the x-site-key header from ORKESSTRA_SITE_KEY (base URL ORKESSTRA_API_URL), because the key must never reach the browser and the visitor IP must come from the request.
- If OrkeSSTra is unreachable or unconfigured, leads fall back to the existing Brevo e-mail to the sales team (logs record only status, never personal data), and the newsletter shows "unavailable", because no contact request may be lost.
- Brazilian municipalities for city/state suggestions are generated static data (scripts/gerar-municipios.mjs, from the official IBGE Localidades API servicodados.ibge.gov.br/api/v1/localidades) in src/lib/municipios/{UF}.json plus src/lib/ufs-br.ts, loaded per state via import.meta.glob so the home page does not carry the full list.
- Instagram posts load only after a click (src/components/InstagramPosts.tsx), because third-party iframes set cookies and weigh down the first load; JSON-LD, units, vacancies link and counter helpers live in src/lib/site-seo.ts so tests can import them.
- Images stay as CDN pointers but are requested through `?w=` srcset (srcSetCdn), because the Lovable CDN resizes and serves AVIF/WebP on demand; fonts use the variable 400..800 axis.
- Leads and the OrkeSSTra fallback e-mail go to lead.grupoaltamed@gmail.com (EMAIL_DESTINO_LEADS in src/lib/email-comercial.ts, override with LEAD_EMAIL_DESTINO), because the owner chose a single inbox for site leads.
- The home page is split into screens ("telas"), one message and one layout each, with the side index IndiceTelas, because the owner asked for a page divided into screens instead of one long scroll. Sector details live only in /clientes#setores.
- Section backgrounds alternate white, mint (.tela-suave), medium green (.tela-media) and strong green (.tela-forte, only for what matters most); each band in src/styles/faixas.css redefines the same color tokens, so children stay readable without their own rules, because the owner asked for alternating greens. The brand photo shape (--recorte) and the sales sections live in src/styles/claro.css.
- Light and dark mode: the site opens in light, the header button (src/lib/tema.ts) toggles the "escuro" class on <html> and remembers it; dark tokens live in faixas.css. Never write fixed colors in backgrounds: use --papel (white card), --cinza, --menta, and --cheio/--cheio-forte for fills with white text (--primary/--primary-strong get lighter in dark mode and are for text and icons).
- The header is brand green (--verde-forte) with white text; turquoise (--turquesa, always with dark text on it) is the accent for the header line, its CTA, .icone-turquesa and highlights, because the owner asked for green with turquoise only in some places.
- Service explanations (signs, icon cards, who does what) live in src/lib/servico-explica.ts and the quick guide in GUIAS (Vendas.tsx); exams and which unit does each live only in src/lib/exames.ts, taken from the OrkeSSTra schedules, because a unit must not advertise an exam it does not do. Blumenau has only the clinical exam registered until its list is confirmed.
- The Google map on city pages loads only after the visitor asks for it ("Ver o mapa aqui"), for privacy and speed.
- Each city has its own page (/unidades/$cidade, texts in src/lib/cidades.ts, sitemap by sitemap[.]xml.ts); phone, address and opening hours come only from `units` in src/lib/site-seo.ts, where an empty value is simply not shown, because address and hours must never be invented.
- The proposal form has four steps (ETAPAS in ContatoForm.tsx) and accepts ?unidade= and ?servico=; the chosen unit goes in the first line of the message (mensagemComUnidade), because the OrkeSSTra API has no unit field.
- Client testimonials come only from src/lib/depoimentos.ts, with written authorization; with none registered the section does not render.
- Results measurement (src/lib/medicao.ts) loads only with MEDICAO_ID filled and "Aceitar todos" chosen, and never sends name, contact or message; WhatsApp links to a unit carry data-unidade, because the São Paulo number is also the general one.
- Photos come from FOTOS/Foto (src/components/site/Foto.tsx); pass `reserva` for CDN pointers that may not be published yet, because a missing file must never leave a hole in the page.
- Sales sections shared by pages (OQueMuda, FormasDeAtender, ComoFunciona, Mosaico, Duvidas, GuiaServico) live in src/components/site/Vendas.tsx and state only what the company already claims, because invented numbers or promises are a legal risk.
- Client logos come only from src/lib/clientes.ts (carousel on the home page and wall on /clientes) with compact WebP files in src/assets/clientes, because they are a few KB each and must ship with the code; the carousel must keep its pause button and stay still with reduced motion.
- Scroll transitions live only in src/styles/transicoes.css (loaded last): content rises, photos open and mint screens expand with the scroll; it uses `translate`/`scale` instead of `transform` and is off under prefers-reduced-motion, so layout positions and accessibility are never affected.
- Unit photos live in src/assets/unidades/<unit id>.jpg and are illustrations until the owner sends the real ones; replace the file keeping its name and set `fotoReal: true` in src/lib/site-seo.ts, so the "Imagem ilustrativa" caption never labels a real photo.
- OrkeSSTra and partner-network sections live in src/components/site/Plataforma.tsx and list only features that exist in the client portal; partner names or discount values are never invented.
- Client-area links (SOC, OrkeSSTra, EAD) come only from ACESSOS_CLIENTE in src/lib/site-seo.ts, used by the top bar, mobile menu, footer and /contato.
- The header has two levels: a support bar (WhatsApp, units, jobs, client area) and the main menu (NAV in SiteLayout.tsx) with "Seja um franqueado" and "Pedir proposta" always visible on desktop, because the owner wants the franchise link in the header; new pages go inside a menu group. "Contato" appears only in the mobile menu, because "Pedir proposta" opens the same page.
