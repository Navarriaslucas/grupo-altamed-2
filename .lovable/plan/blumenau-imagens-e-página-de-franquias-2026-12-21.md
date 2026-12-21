# Blumenau, imagens e página de franquias

## Objetivo

Apresentar corretamente as duas operações de Blumenau, reforçar o visual com imagens ilustrativas e criar um caminho exclusivo para quem deseja ser franqueado do Grupo Altamed. Manter o pedido de proposta como principal ação para empresas.

## 1. Blumenau: duas operações, um mesmo local

Hoje, os dados e a página de unidades apresentam Blumenau apenas como operação de tecnologia. Corrigir para duas apresentações claramente identificadas:

- **Unidade Blumenau — Atendimento:** apresentação da operação de atendimento, sem listar exames ou capacidades específicas que não foram confirmados.
- **Blumenau — Base de Operações de Tecnologia:** apresentação da operação de tecnologia do grupo.
- Indicação visível: **“Duas operações distintas no mesmo local.”** Não sugerir dois endereços ou dois imóveis.
- Atualizar também Sobre, mapa de cobertura, descrições da região Sul, contato, rodapé e informações usadas pelos mecanismos de busca.
- Diferenciar a mensagem inicial de WhatsApp de acordo com a operação escolhida.
- Manter o telefone provisório atual de Blumenau até o Grupo Altamed informar o correto. Não inventar endereço, horários ou telefones separados.

## 2. Página “Seja um franqueado”

Criar `/seja-um-franqueado`, com acesso no menu, rodapé, uma chamada curta na página inicial e um link na página de contato.

Conteúdo proposto:

- Abertura: **“Seja um franqueado do Grupo Altamed.”**
- Convite para conversar sobre a possibilidade de levar a marca à região de interesse.
- Apresentação breve das áreas de atuação do grupo, sem transformar serviços existentes em promessas de suporte ao franqueado.
- Caminho simples: informar interesse → conversar com a equipe → conhecer as condições e avaliar a oportunidade. Sem prazo garantido ou aprovação automática.
- Botão **“Tenho interesse em ser franqueado”**, levando ao formulário da própria página.
- Não publicar investimento mínimo, royalties, exclusividade, rentabilidade, prazo de retorno ou condições comerciais sem informações oficiais.

### Formulário específico

- Obrigatórios: nome, e-mail ou WhatsApp, estado e cidade de interesse, consentimento para contato.
- Opcionais: empresa atual e mensagem sobre o interesse.
- Não exigir quantidade de funcionários, cargo ou múltiplas unidades.
- Botão **“Enviar interesse em franquia”**.
- Identificar a solicitação como **“Interesse em franquia”** no encaminhamento para a equipe, sem misturá-la a um pedido comum de proposta.
- Mostrar sucesso somente após o servidor confirmar recebimento; em falha, preservar os dados preenchidos e oferecer tentativa novamente e contato alternativo.
- Preservar o fluxo de propostas e campanhas já existente.

## 3. Imagens novas e coerentes

Criar três imagens ilustrativas com uma direção visual única: ambientes profissionais brasileiros, luz natural, tons claros com detalhes em verde/teal, composição limpa e pessoas em situações plausíveis.

1. **Atendimento ocupacional:** imagem para a apresentação de Blumenau Atendimento.
2. **Operações de tecnologia:** equipe trabalhando em um ambiente de tecnologia, sem telas que simulem dados reais de clientes.
3. **Expansão e parceria:** conversa profissional para a abertura da página de franquias.

Identificar as imagens como ilustrativas onde possam ser confundidas com registros reais do grupo. Não criar fachadas, funcionários identificados, clientes ou unidades fictícias. Preservar a foto da van oficial e os logotipos existentes.

Gerar somente após aprovação do plano, usando a Lovable CLI. Antes da geração, conferir o custo do conjunto e solicitar autorização adicional se exigida pelas regras de créditos. Revisar os resultados antes de colocá-los no site, guardar as imagens no CDN e usar versões adequadas para computador e celular.

## 4. Outras melhorias recomendadas

Nesta entrega:

- Separar visualmente os três caminhos: **pedir proposta**, **acessar os sistemas** e **ser franqueado**.
- Evitar sobrecarregar o menu no computador e no celular com a nova página.
- Usar entradas suaves nas novas seções, respeitando a preferência por menos movimento.
- Priorizar clareza de atendimento e contato, em vez de acrescentar animações decorativas.

Ideias opcionais, fora desta entrega:

- Fotos reais de cada unidade e da equipe, fornecidas pelo Grupo Altamed.
- Depoimentos e casos reais, somente com autorização de uso.
- Endereço completo, horários e orientações para chegar às unidades, após confirmação.
- Informações comerciais oficiais da franquia para enriquecer a nova página.

## 5. Entrega dos contatos e dependências

A configuração lista `ORKESSTRA_SITE_KEY`, mas a presença do segredo não comprova que o envio funciona. Nenhuma conexão Brevo está vinculada ao projeto nesta conferência.

- Verificar o recebimento pelo OrkeSSTra com um teste identificado, sem divulgar dados pessoais nos registros.
- Preservar o encaminhamento existente ao OrkeSSTra e a reserva por e-mail ao comercial; não introduzir outro serviço ou armazenamento sem necessidade.
- O destino padrão da reserva no código é `lead.grupoaltamed@gmail.com`, com possibilidade de configuração própria. Não mudar o destinatário nesta entrega.
- Para testar a reserva por e-mail, vincular uma conexão Brevo com autorização do usuário e verificar o envio.
- Se alguma configuração impedir a entrega, informar exatamente o que falta e não anunciar o formulário como funcionando.

## Detalhes técnicos

- Manter a estrutura TanStack Start e os componentes compartilhados existentes.
- Em `src/lib/site-seo.ts`, distinguir cada operação por identificador estável, não apenas pela cidade. Atualizar os consumidores de `units` para evitar chaves duplicadas e identificadores JSON-LD iguais entre as duas operações de Blumenau.
- Atualizar `src/routes/unidades.tsx`, `src/lib/site-conteudo.ts` e os componentes compartilhados de mapa, Sobre, contato e rodapé.
- Criar `src/routes/seja-um-franqueado.tsx`, com título, descrição e inclusão no sitemap; manter formulário, funções e testes fora da pasta de rotas.
- Reutilizar os campos e proteções existentes, com validação no navegador e no servidor, limites de texto, consentimento e proteção contra envios duplicados.
- Manter o contrato aceito pelo OrkeSSTra: identificar a franquia pela página de origem e mensagem rotulada, sem inventar uma nova origem que a API possa rejeitar. Distinguir também o assunto da reserva por e-mail.
- Não alterar as exigências do formulário de proposta ao criar o de franquias.
- Usar dimensões reservadas, texto alternativo e carregamento sob demanda para imagens abaixo da abertura.

## Verificação e critérios de aceite

- Blumenau aparece com duas operações distintas e indicação de mesmo local, inclusive no contato, mapa e rodapé.
- Identificadores das operações e dos dados para busca são únicos.
- A página de franquias abre pelo menu, página inicial, contato e rodapé, no computador e celular.
- Interessado em franquia consegue enviar sem informar porte da empresa; nome, canal de contato, cidade/estado e consentimento continuam exigidos.
- Testes pequenos cobrem essas regras, a identificação do interesse no encaminhamento e a preservação do fluxo de proposta.
- Conferir no navegador as imagens, mensagens de erro e sucesso, navegação por teclado, menu e ausência de rolagem horizontal.
- Exercitar o envio e verificar recebimento antes de declarar entrega confirmada.
- Corrigir os erros das verificações do projeto antes de concluir.