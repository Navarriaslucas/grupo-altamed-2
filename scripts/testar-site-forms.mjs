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
  validarContatoSite,
  mensagemDeFranquia,
  ehPaginaFranquia,
  INTERESSE_DO_SERVICO,
  INTERESSES,
  mensagemComUnidade,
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

test("JSON-LD: Organization + 5 operações com telefone, válido e sem fechar a tag <script>", () => {
  const dados = montarJsonLd("https://grupoaltamed.com.br/logo.png");
  const grafo = dados["@graph"];
  assert.equal(grafo[0]["@type"], "Organization");
  const lojas = grafo.filter((n) => n["@type"] === "LocalBusiness");
  assert.deepEqual(
    lojas.map((l) => l.address.addressLocality),
    ["Campinas", "São Paulo", "Valinhos", "Blumenau", "Blumenau"],
  );
  assert.deepEqual(
    lojas.map((l) => l.address.addressRegion),
    ["SP", "SP", "SP", "SC", "SC"],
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

// ---------- Calendário SST 2027 (src/lib/calendario-sst-2027.ts) ----------
import {
  campanhaDoMes,
  campanhas,
  datas,
  datasDoMes,
  diaDaSemana,
  diasNoMes,
  mesEmDestaque,
  mesValido,
  primeiroDiaDaSemana,
  proximasDatas,
} from "../src/lib/calendario-sst-2027.ts";

test("calendário: as 12 campanhas do PDF, na ordem dos meses", () => {
  assert.deepEqual(
    campanhas.map((c) => c.nome),
    [
      "Janeiro Branco",
      "Fevereiro Laranja e Roxo",
      "Março Azul-Marinho e Lilás",
      "Abril Verde",
      "Maio Amarelo",
      "Junho Vermelho",
      "Julho Amarelo",
      "Agosto Dourado e Lilás",
      "Setembro Amarelo",
      "Outubro Rosa",
      "Novembro Azul",
      "Dezembro Vermelho e Laranja",
    ],
  );
  assert.equal(campanhaDoMes(4).tema, "Mês de conscientização sobre segurança e saúde no trabalho");
  for (const c of campanhas) assert.ok(c.acao.length > 20 && c.cores.length >= 1);
});

test("calendário: dias da semana de 2027 batem com o PDF", () => {
  assert.equal(primeiroDiaDaSemana(1), 5); // 1º de janeiro é sexta
  assert.equal(primeiroDiaDaSemana(8), 0); // 1º de agosto é domingo
  assert.equal(diasNoMes(2), 28);
  assert.equal(diaDaSemana(9, 7), 2); // Independência cai na terça
  assert.equal(diaDaSemana(12, 25), 6); // Natal cai no sábado
});

test("calendário: feriados, pontos facultativos e datas de SST do PDF", () => {
  const de = (tipo) => datas.filter((x) => x.tipo === tipo).map((x) => `${x.dia}/${x.mes}`);
  assert.deepEqual(de("feriado"), ["1/1", "26/3", "21/4", "1/5", "7/9", "12/10", "2/11", "15/11", "20/11", "25/12"]);
  assert.deepEqual(de("facultativo"), ["8/2", "9/2", "10/2", "27/5"]);
  assert.equal(de("sst").length, 34);
  assert.deepEqual(
    datasDoMes(4, "sst").map((x) => x.dia),
    [6, 7, 26, 28],
  );
  assert.deepEqual(
    datasDoMes(11, "feriados").map((x) => x.nome),
    ["Finados", "Proclamação da República", "Consciência Negra"],
  );
  assert.deepEqual(datasDoMes(11, "campanhas"), []);
  for (const x of datas) assert.ok(x.dia >= 1 && x.dia <= diasNoMes(x.mes), x.nome);
});

test("calendário: mês em destaque e próximas datas", () => {
  assert.deepEqual(mesEmDestaque({ ano: 2026, mes: 12, dia: 21 }), { mes: 1, rotulo: "Próxima campanha" });
  assert.deepEqual(mesEmDestaque({ ano: 2027, mes: 10, dia: 3 }), { mes: 10, rotulo: "Campanha do mês" });
  assert.equal(proximasDatas({ ano: 2026, mes: 12, dia: 21 }, 1)[0].nome, "Ano Novo");
  assert.deepEqual(
    proximasDatas({ ano: 2027, mes: 9, dia: 8 }, 2).map((x) => x.dia),
    [10, 21],
  );
  assert.deepEqual(proximasDatas({ ano: 2028, mes: 1, dia: 1 }), []);
  assert.equal(mesValido("13", 1), 1);
  assert.equal(mesValido("9"), 9);
});

test("Blumenau tem atendimento e tecnologia com identificadores únicos", () => {
  const blumenau = units.filter(u => u.city === "Blumenau");
  assert.deepEqual(blumenau.map(u => u.tipo), ["atendimento", "tecnologia"]);
  assert.equal(new Set(units.map(u => u.id)).size, units.length);
  assert.ok(blumenau.every(u => u.resumo.includes("mesmo local")));
});
test("franquia não exige porte ou empresa; proposta mantém exigência de porte", () => {
  const v = { ...leadBase, email: "teste@example.com", porte: "" };
  assert.deepEqual(validarContatoSite(v, true, true), {});
  assert.ok(validarContatoSite(v, true, false).porte);
});
test("franquia exige nome, canal de contato, estado, cidade e consentimento", () => {
  const e = validarContatoSite({ ...leadBase, nome: "", cidade: "", uf: "", consentimento_contato: false, porte: "" }, true, true);
  for (const k of ["nome", "email", "whatsapp", "uf", "cidade", "consentimento_contato"]) assert.ok(e[k], k);
});
test("encaminhamento identifica franquia sem alterar origem aceita", () => {
  assert.equal(ehPaginaFranquia("/seja-um-franqueado?origem=site"), true);
  assert.equal(ehPaginaFranquia("/contato"), false);
  assert.equal(ehPaginaFranquia("/seja-um-franqueado-outro"), false);
  assert.equal(mensagemDeFranquia("  Quero atuar em Blumenau.  "), "Interesse em franquia do Grupo Altamed.\nQuero atuar em Blumenau.");
  assert.equal(montarLead({ ...leadBase, email: "teste@example.com" }, "site_contato").origem, "site_contato");
});

test("Unidade escolhida vai na primeira linha da mensagem e cabe no limite da API", () => {
  assert.equal(mensagemComUnidade("Quero proposta", "Campinas"), "Unidade escolhida: Campinas.\nQuero proposta");
  assert.equal(mensagemComUnidade("", "Blumenau"), "Unidade escolhida: Blumenau.");
  assert.equal(mensagemComUnidade("Quero proposta", ""), "Quero proposta");
  // O campo aceita até 2.900 caracteres e a API, 3.000
  assert.ok(mensagemComUnidade("x".repeat(2900), "São Paulo").length <= 3000);
  for (const i of Object.values(INTERESSE_DO_SERVICO)) assert.ok(INTERESSES.some((x) => x.value === i));
});

test("Cada unidade aponta para a página da cidade e Blumenau usa o WhatsApp de Santa Catarina", () => {
  assert.deepEqual([...new Set(units.map((u) => u.pagina))], [
    "/unidades/campinas",
    "/unidades/sao-paulo",
    "/unidades/valinhos",
    "/unidades/blumenau",
  ]);
  for (const u of units) {
    // O número mostrado e o do link têm de ser o mesmo
    assert.equal(`+55${u.display.replace(/\D/g, "")}`, u.tel);
    if (u.city === "Blumenau") assert.equal(u.tel, "+5511997886286");
  }
});
