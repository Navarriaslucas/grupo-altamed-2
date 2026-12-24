import { createFileRoute } from "@tanstack/react-router";
import { getRouterInstance } from "@tanstack/react-start";
import { serviceTabs } from "@/lib/site-conteudo";
import { ARTIGOS } from "@/lib/blog";
import { CIDADES } from "@/lib/cidades";
import { sitemapStaticPaths, sitemapXML, type SitemapEntry } from "@/lib/sitemap";

const BASE_URL = "https://grupoaltamed.com.br";

export const Route = createFileRoute("/sitemap.xml")({
  staticData: { sitemap: false },
  server: {
    handlers: {
      GET: async () => {
        const router = await getRouterInstance();
        const entries: SitemapEntry[] = [
          ...sitemapStaticPaths(router).map((path) => ({ path })),
          // Uma página por serviço (rota /servicos/$servico)
          ...serviceTabs.map((s) => ({ path: `/servicos/${s.id}` })),
          // Uma página por cidade (rota /unidades/$cidade)
          ...CIDADES.map((c) => ({ path: `/unidades/${c.id}` })),
          // Uma página por artigo (rota /blog/$artigo)
          ...ARTIGOS.map((a) => ({ path: `/blog/${a.slug}` })),
        ];
        if (entries.length === 0) {
          return new Response("No pages are included in this sitemap.", {
            status: 404,
            headers: { "Cache-Control": "no-store" },
          });
        }
        return new Response(sitemapXML(BASE_URL, entries), {
          headers: { "Content-Type": "application/xml", "Cache-Control": "public, max-age=3600" },
        });
      },
    },
  },
});
