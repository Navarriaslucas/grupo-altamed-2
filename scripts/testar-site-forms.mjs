/**
 * Testes da lógica pura dos formulários (src/lib/site-forms.ts) e dos dados
 * gerados de municípios. Sem dependências: usa node:test.
 * Requer Node 22.18+ (remove os tipos de .ts nativamente).
 *
 * Uso: node --test scripts/testar-site-forms.mjs
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  cidadeOficial,
  faixaDoPorteDetalhado,
  filtrarCidades,
  mascararWhatsapp,
  montarLead,
  NEWSLETTER_TERMO,
  partesDoTermo,
  validarLead,
  validarNewsletter,
  whatsappValido,
} from "../src/lib/site-forms.ts";

import {
  formatarNumero,
  jsonLdParaScript,
  montarJsonLd,
  srcSetCdn,
  units,
  valorDoContador,
} from "../src/lib/site-seo.ts";
import { destinoLeads, EMAIL_DESTINO_LEADS } from "../src/lib/email-comercial.ts";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

const leadBase = {
  nome: "Maria",
  email: "",
  whatsapp: "",
  empresa: "",
  cargo: "",
  cidade: "Campinas",
  uf: "SP",
  multiunidade: false,
  outras_unidades: "",
  funcionarios: "",
  interesses: [],
  mensagem: "",
  consentimento_contato: true,
};

test("máscara de WhatsApp", () => {
  assert.equal(mascararWhatsapp("11987654321"), "(11) 98765-4321");
  assert.equal(mascararWhatsapp("1134567890"), "(11) 3456-7890");
  assert.equal(mascararWhatsapp("5511987654321"), "+55 (11) 98765-4321");
  assert.equal(mascararWhatsapp("119"), "(11) 9");
  assert.equal(mascararWhatsapp("abc"), "");
});

test("WhatsApp válido tem de 10 a 13 dígitos", () => {
  assert.ok(whatsappValido("(11) 98765-4321"));
  assert.ok(whatsappValido("+55 (11) 98765-4321"));
  assert.ok(!whatsappValido("(11) 9876"));
});

test("lead exige e-mail OU WhatsApp só no envio", () => {
  assert.ok(validarLead(leadBase, true).email);
  assert.ok(!validarLead(leadBase, false).email, "no blur não cobra a regra combinada");
  assert.deepEqual(validarLead({ ...leadBase, email: "maria@empresa.com.br" }, true), {});
  assert.deepEqual(validarLead({ ...leadBase, whatsapp: "(11) 98765-4321" }, true), {});
  assert.ok(validarLead({ ...leadBase, email: "maria@" }, true).email);
});

test("lead exige UF, cidade e consentimento", () => {
  const e = validarLead({
    ...leadBase,
    uf: "",
    cidade: "",
    consentimento_contato: false,
    email: "a@b.com",
  });
  assert.ok(e.uf && e.cidade && e.consentimento_contato);
});

test("newsletter: consentimento obrigatório no envio, não no blur", () => {
  const v = { nome: "Ana", email: "ana@x.com.br", empresa: "", consentimento: false };
  assert.ok(validarNewsletter(v, true).consentimento);
  assert.ok(!validarNewsletter(v, false).consentimento);
});

test("montarLead remove vazios, deixa WhatsApp só com dígitos e respeita multiunidade", () => {
  const corpo = montarLead(
    {
      ...leadBase,
      whatsapp: "(11) 98765-4321",
      outras_unidades: "Valinhos",
      interesses: ["exames", "invalido"],
      funcionarios: "21-50",
    },
    "site_contato",
  );
  assert.equal(corpo.whatsapp, "11987654321");
  assert.equal(corpo.email, undefined);
  assert.equal(corpo.outras_unidades, undefined, "sem multiunidade não envia outras cidades");
  assert.deepEqual(corpo.interesses, ["exames"]);
  assert.equal(corpo.funcionarios, "21-50");
  assert.equal(corpo.consentimento_contato, true);
});

test("faixas antigas do contato viram faixas do contrato", () => {
  assert.equal(faixaDoPorteDetalhado("até 5"), "1-20");
  assert.equal(faixaDoPorteDetalhado("51 a 100"), "51-200");
  assert.equal(faixaDoPorteDetalhado("mais de 5.000"), "500+");
  assert.equal(faixaDoPorteDetalhado(""), undefined);
});

test("termo da newsletter mantém o texto exato ao inserir o link", () => {
  assert.equal(partesDoTermo(NEWSLETTER_TERMO).join(""), NEWSLETTER_TERMO);
  assert.equal(partesDoTermo(NEWSLETTER_TERMO)[1], "Política de Privacidade");
});

test("dados do IBGE: 27 UFs e ~5.570 municípios; busca sem acento", () => {
  const dir = path.join(root, "src/lib/municipios");
  const arquivos = readdirSync(dir).filter((f) => f.endsWith(".json"));
  assert.equal(arquivos.length, 27);
  const total = arquivos.reduce(
    (n, f) => n + JSON.parse(readFileSync(path.join(dir, f), "utf8")).length,
    0,
  );
  assert.ok(total > 5500 && total < 5600, `total=${total}`);
  const sp = JSON.parse(readFileSync(path.join(dir, "SP.json"), "utf8"));
  assert.ok(filtrarCidades(sp, "sao jose").includes("São José dos Campos"));
  assert.equal(filtrarCidades(sp, "campi")[0], "Campinas");
  assert.equal(cidadeOficial(sp, "barra bonita"), "Barra Bonita");
});

/* ---------- Site: contadores, JSON-LD, imagens e destino dos leads ---------- */

test("contador: começa no valor real, termina no alvo e formata milhar igual no servidor e no navegador", () => {
  assert.equal(valorDoContador(1000, 1), 1000);
  assert.equal(valorDoContador(22, 0), 0);
  assert.equal(valorDoContador(22, 2), 22); // progresso limitado a 1
  assert.equal(formatarNumero(1000), "1.000");
  assert.equal(formatarNumero(22), "22");
  assert.equal(formatarNumero(45), "45");
});

test("JSON-LD: Organization + 4 unidades com telefone, válido e sem fechar a tag <script>", () => {
  const dados = montarJsonLd("https://grupoaltamed.com.br/logo.png");
  const grafo = dados["@graph"];
  assert.equal(grafo[0]["@type"], "Organization");
  const lojas = grafo.filter((n) => n["@type"] === "LocalBusiness");
  assert.deepEqual(
    lojas.map((l) => l.address.addressLocality),
    ["Campinas", "São Paulo", "Valinhos", "Blumenau"],
  );
  assert.deepEqual(
    lojas.map((l) => l.address.addressRegion),
    ["SP", "SP", "SP", "SC"],
  );
  assert.equal(lojas.length, units.length);
  for (const l of lojas) assert.match(l.telephone, /^\+55\d{10,11}$/);
  assert.equal(new Set(grafo.map((n) => n["@id"])).size, grafo.length);
  const s = jsonLdParaScript({ x: "</script><b>" });
  assert.ok(!s.includes("<"));
  assert.deepEqual(JSON.parse(s), { x: "</script><b>" });
  JSON.parse(jsonLdParaScript(dados));
});

test("srcSetCdn monta ?w= por largura", () => {
  assert.equal(srcSetCdn("/a.png", [600, 1200]), "/a.png?w=600 600w, /a.png?w=1200 1200w");
});

test("leads vão para lead.grupoaltamed@gmail.com (LEAD_EMAIL_DESTINO sobrescreve) e nada cita o endereço antigo", () => {
  assert.equal(EMAIL_DESTINO_LEADS, "lead.grupoaltamed@gmail.com");
  delete process.env.LEAD_EMAIL_DESTINO;
  assert.equal(destinoLeads(), "lead.grupoaltamed@gmail.com");
  process.env.LEAD_EMAIL_DESTINO = "outro@example.com";
  assert.equal(destinoLeads(), "outro@example.com");
  delete process.env.LEAD_EMAIL_DESTINO;
  for (const f of ["src/lib/email-comercial.ts", "src/lib/email-templates/novo-lead.tsx", "AGENTS.md"]) {
    assert.ok(!readFileSync(path.join(root, f), "utf8").includes(["comercial", "3@"].join("")), f);
  }
});
