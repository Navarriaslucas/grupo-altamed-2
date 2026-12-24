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

- The site is multi-page: one TanStack route per page (/, /servicos, /servicos/$servico, /clientes, /sobre, /unidades, /calendario-sst, /entenda-sst, /contato, /seja-um-franqueado), with header, footer and floating buttons in src/components/site/SiteLayout.tsx rendered from __root.tsx, because the owner asked for separate pages that sell instead of one long landing page.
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
- The home page is split into full-height screens ("telas": abertura + clientes, serviços, Beto, estrutura, como funciona, proposta), one message each, with the side index IndiceTelas; its styles live in src/styles/telas.css, loaded after styles.css in __root.tsx, because the owner asked for a page divided into screens instead of one long scroll. Sector details live only in /clientes#setores.
- Client logos come only from src/lib/clientes.ts (carousel on the home page and wall on /clientes) with compact WebP files in src/assets/clientes, because they are a few KB each and must ship with the code; the carousel must keep its pause button and stay still with reduced motion.
- The main menu has 5 entries (NAV in SiteLayout.tsx), grouped in lists, because nine items side by side did not fit; new pages go inside a group.
