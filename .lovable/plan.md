# Novo site do Grupo Altamed: várias páginas, foco em vender

## Como eu melhoraria

Hoje tudo está em uma página só e muito longa: quem chega precisa rolar bastante para achar o que quer, e o pedido de proposta fica lá no fim. A proposta é dividir o conteúdo em páginas curtas, cada uma com um objetivo claro e sempre com um caminho visível para pedir proposta.

## Páginas

```text
Início ─┬─ Serviços ─┬─ Medicina do Trabalho
        │            ├─ Segurança do Trabalho
        │            ├─ Treinamentos
        │            ├─ Cursos online
        │            └─ Assessoria em SST e eSocial
        ├─ Sobre (quem somos, missão, diferenciais, Beto)
        ├─ Unidades (unidades + mapa de atuação no Brasil)
        ├─ Calendário SST 2027
        ├─ Entenda SST (o que é SST, perguntas frequentes, Instagram, newsletter)
        └─ Contato (formulário de proposta e WhatsApp por unidade)
```

### Início (a página que vende)
- Abertura com a promessa principal, botão "Pedir proposta" e botão de WhatsApp.
- Faixa de prova logo abaixo: mais de 1.000 empresas, atuação nacional, integração com eSocial.
- "Qual é a sua necessidade?": cinco cartões de serviço que levam à página de cada um.
- "Como funciona": passos simples do primeiro contato até a empresa em dia.
- Setores atendidos, diferenciais resumidos e a van em ação.
- Destaque da campanha do mês, puxado do calendário, com link para o calendário completo.
- Fechamento com formulário curto de proposta.

### Página de cada serviço
- Para quem é, o que a empresa recebe, como é feito e dúvidas comuns daquele serviço.
- Botão de proposta já com o serviço escolhido, e WhatsApp com a mensagem pronta.
- Reaproveita os visuais que já existem (ficha de ASO, mapa de riscos, certificados, plataforma de cursos, trilha da assessoria).

### Unidades
- Um cartão por unidade: Campinas, São Paulo, Valinhos e **Blumenau – Operações de Tecnologia** (no lugar de Barra Bonita), cada um com o que a unidade faz e seu botão de contato.
- Blumenau aparece como a base de tecnologia do grupo (sistemas, integração com eSocial, suporte às plataformas), não como clínica de atendimento.
- Mapa de atuação no Brasil, que já existe, passa para esta página.
- A troca vale em todo o site: rodapé, contato, textos e informações para o Google.

### Calendário SST 2027 (interativo)
- Conteúdo tirado do PDF enviado: as 12 campanhas do ano, a ideia de ação de cada mês, as datas de saúde e segurança e os feriados nacionais.
- Visão do ano com os 12 meses coloridos pela campanha; ao escolher um mês, abre a grade de dias.
- Datas marcadas como no PDF: feriado, ponto facultativo e data de saúde e segurança. Clicar em um dia mostra o que é a data.
- Filtros para ver só campanhas, só datas de SST ou só feriados; botão "Hoje" e destaque de "próximas datas".
- Em cada campanha, botão "Quero fazer essa ação na minha empresa", que leva ao pedido de proposta já preenchido com a campanha.
- Botão para baixar o calendário em PDF.

### Acesso para clientes
- Botão "Área do cliente" no topo do site, em todas as páginas, com duas opções:
  - **SOC** – https://sistema.soc.com.br/WebSoc/
  - **OrkeSSTra** – https://orkesstra.app.br
- Os mesmos acessos repetidos no rodapé.

### Menu e rodapé
- Menu enxuto: Serviços, Sobre, Unidades, Calendário SST, Entenda SST, Contato, mais "Área do cliente" e o botão "Pedir proposta" em destaque.
- No celular, barra fixa embaixo com "Pedir proposta" e WhatsApp.
- Links antigos (por exemplo, o que levava direto ao contato) passam a abrir a página nova correspondente.

## Animações
- Troca suave entre páginas.
- Textos e cartões que entram conforme a pessoa rola, em sequência.
- Números que sobem (já existem) e cartões que reagem ao passar o mouse ou tocar.
- Calendário com troca de mês deslizando e datas que acendem ao escolher o filtro.
- Menu que encolhe ao rolar e barra de progresso de leitura.
- Tudo desligado automaticamente para quem pede menos movimento no aparelho, e sem atrasar o carregamento.

## Pontos que vou assumir (me avise se for diferente)
- **Contato de Blumenau:** não recebi telefone novo. Mantenho o número atual (14) 98807-4628 no cartão de Blumenau até você me passar o correto.
- **OrkeSSTra:** apresentado como "plataforma de gestão de SST para clientes". Se o texto certo for outro, ajusto.
- **Depoimentos e logotipos de clientes:** ajudam muito a vender, mas não vou inventar. Deixo o espaço pronto apenas se você enviar os reais.

## Ordem de construção
1. Estrutura das páginas, menu novo, rodapé e "Área do cliente".
2. Início refeito para vender.
3. Páginas de serviços.
4. Unidades (com Blumenau) e Sobre.
5. Calendário SST 2027.
6. Entenda SST e Contato.
7. Animações em todas as páginas.
8. Conferência no computador e no celular, e ajuste das informações para o Google (título e descrição próprios por página, mapa do site).

## Detalhes técnicos
- Substitui a regra atual do AGENTS.md de "rota única com âncoras" por rotas próprias: `/`, `/servicos`, `/servicos/$servico`, `/sobre`, `/unidades`, `/calendario-sst`, `/entenda-sst`, `/contato`; cabeçalho e rodapé saem de `src/routes/index.tsx` para um layout compartilhado.
- `src/routes/index.tsx` (62 mil caracteres) é dividido em componentes por seção; estilos existentes em `src/styles.css` são reaproveitados.
- Cada rota com `head()` próprio (título, descrição, og), entrada no sitemap e JSON-LD; `units` em `src/lib/site-seo.ts` passa a ter Blumenau (SC) com tipo "tecnologia", e o `addressRegion` deixa de ser fixo em SP.
- Âncoras antigas (`/#contato`, `/#servicos` etc.) redirecionam para as novas rotas.
- Calendário: dados estáticos em `src/lib/calendario-sst-2027.ts` gerados a partir do PDF, com conferência das páginas do PDF para feriados cuja leitura automática ficou incompleta (ex.: outubro); dias da semana calculados, não digitados. Teste pequeno garantindo datas e campanhas de cada mês.
- Filtro e mês do calendário ficam na URL (compartilhável). PDF do calendário publicado como arquivo do CDN.
- Formulário de proposta aceita `servico` e `campanha` pela URL para pré-preenchimento; envio continua pelo servidor (OrkeSSTra com reserva por e-mail), sem mudança de regra.
- Animações em CSS e IntersectionObserver, respeitando `prefers-reduced-motion`; sem biblioteca nova, salvo necessidade para a transição entre páginas.
- Pendente do remix e fora deste plano: `ORKESSTRA_SITE_KEY` e a conexão do Brevo ainda não foram configurados; sem eles o formulário não entrega os pedidos.

## Ideias opcionais
- Lembrete por e-mail das campanhas do mês para quem assina a newsletter.
- Botão "Adicionar à minha agenda" nas datas do calendário.
- Página por setor atendido (indústria, construção, etc.) para aparecer melhor no Google.
