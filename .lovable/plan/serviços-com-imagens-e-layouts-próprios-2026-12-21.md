# Serviços com imagens e layouts próprios

## Objetivo e alcance

Renovar somente a página **Serviços** e as cinco páginas de serviço: Medicina do Trabalho, Segurança do Trabalho, Treinamentos de Segurança, Cursos Online e Assessoria em SST.

Hoje, as cinco páginas usam a mesma sequência de abertura, entregas, etapas e perguntas, com pequenos visuais específicos. A renovação deve mudar a composição de verdade, não apenas trocar cores e imagens.

Preservar a identidade do Grupo Altamed, os textos e serviços existentes, o cabeçalho e rodapé compartilhados, os links de WhatsApp e o caminho para pedir proposta. Não alterar a página inicial, as demais páginas, os formulários ou as configurações de envio.

## 1. Página Serviços: uma vitrine visual

- Abertura editorial com título, texto curto e uma composição de imagens ao lado, sem fotografia de fundo ocupando toda a largura.
- Cinco cartões com imagem, nome da área, resumo e acesso à página correspondente; variar tamanhos e disposição para evitar uma grade genérica de ícones.
- Manter a comparação entre áreas e sua navegação por teclado, com apresentação mais compacta para não repetir o conteúdo dos cartões.
- Fechar com o convite para pedir uma proposta.

## 2. Cinco composições diferentes

### Medicina do Trabalho — clara e acolhedora

- Abertura dividida entre texto e imagem de atendimento, com fundo claro e detalhes em teal.
- Entregas em blocos legíveis de exames, PCMSO e atendimento, usando o conteúdo existente.
- Etapas com apresentação vertical; perguntas em uma faixa separada.

### Segurança do Trabalho — técnica e de campo

- Abertura com imagem de inspeção industrial à esquerda e texto em painel escuro à direita.
- Programas, laudos e EPIs em faixas horizontais, em vez da mesma lista da Medicina.
- Visual de riscos como apoio à explicação, sem simular um laudo real.
- Etapas em sequência horizontal no computador e vertical no celular.

### Treinamentos de Segurança — prática e dinâmica

- Título e convite para proposta no topo, seguidos de uma imagem ampla dentro da área de conteúdo, sem texto sobre a fotografia.
- Entregas em cartões, com destaque visual para capacitação, instrutores e certificação, preservando as afirmações atuais.
- Selos das NRs como apoio, sem inventar novos cursos ou condições de certificado.
- Alternar blocos de conteúdo e etapas para dar ritmo à página.

### Cursos Online — foco na escolha e no acesso

- Composição de texto, imagem de aprendizagem e elementos gráficos de curso claramente ilustrativos.
- Conteúdos agrupados pelas categorias já existentes.
- Destacar o botão que abre a plataforma de cursos, preservando o endereço atual.
- Não inventar catálogo, preços, avaliações, alunos ou progresso real de cursos.

### Assessoria em SST — acompanhamento e gestão

- Abertura editorial com texto em destaque e imagem de equipe trabalhando em gestão.
- Etapas como eixo central da página, com as entregas distribuídas ao lado.
- Destacar os eventos do eSocial já citados no conteúdo, sem simular dados de clientes ou uma tela real do SOC ou OrkeSSTra.
- Perguntas e convite para proposta em fechamento próprio.

## 3. Imagens dos serviços

- Preparar uma imagem principal para cada uma das cinco áreas, reutilizada também na vitrine de Serviços.
- Conferir as imagens existentes de treinamento, segurança e gestão antes de decidir quais aproveitar. Criar as que faltarem ou não combinarem com a direção visual.
- Planejar no máximo cinco novas imagens: atendimento ocupacional, inspeção de segurança, capacitação, aprendizagem online e assessoria.
- Manter luz natural, ambientes profissionais brasileiros e cores coerentes com a marca.
- Em cenas de segurança, usar atividades plausíveis e equipamentos adequados, sem retratar condutas perigosas.
- Identificar imagens geradas como ilustrativas quando puderem parecer registros reais da Altamed. Não apresentar pessoas inventadas como equipe ou clientes do grupo.
- Gerar com a Lovable CLI somente após aprovação do plano; conferir o custo total antes e pedir autorização adicional se exigida pelas regras de créditos.
- Revisar as imagens, guardar no CDN e ajustar os recortes para computador e celular.

## 4. O que permanece igual

- Endereços das páginas e links entre serviços.
- “Pedir proposta” com o serviço escolhido preenchido no contato.
- WhatsApp com mensagem referente ao serviço.
- Link externo da plataforma de cursos.
- Conteúdo de entregas, etapas e perguntas, sem acrescentar promessas comerciais.
- Área do cliente, unidades, franquias, calendário e demais telas.
- Regras e configurações de envio dos formulários, fora desta renovação visual.

## Detalhes técnicos

- Alterar `src/routes/servicos.index.tsx` e a apresentação de `src/routes/servicos.$servico.tsx`, mantendo uma única rota dinâmica para os cinco serviços.
- Organizar as cinco apresentações em componentes de `src/components/site/`, selecionados pelo serviço; não duplicar o conteúdo comercial compartilhado de `src/lib/site-conteudo.ts`.
- Manter o painel comparativo em `src/components/ServicosPainel.tsx` e sua navegação acessível.
- Criar estilos delimitados às páginas de serviço em `src/styles.css`, usando tokens semânticos da marca, sem alterar globalmente os estilos das outras páginas.
- Preservar `usePaginaPronta()`, as telas de serviço não encontrado e de erro e os títulos e descrições próprios de cada página.
- Imagem principal com dimensões reservadas e prioridade de carregamento; imagens abaixo da abertura com carregamento sob demanda e tamanhos adequados.
- Manter animações discretas, sem conteúdo invisível durante o carregamento, e respeitar quem prefere menos movimento.

## Verificação e critérios de aceite

- As seis telas têm imagens carregadas e as cinco páginas de serviço têm composições perceptivelmente diferentes.
- Nenhum recorte prejudica pessoas, equipamentos ou a compreensão da imagem.
- Conferir no navegador em computador, na largura de 992 px e no celular, sem rolagem horizontal, textos cortados ou botões encobertos.
- Abrir as cinco páginas pela vitrine e pelos links de outros serviços.
- Testar os botões de proposta e conferir o serviço preenchido no contato, sem realizar novos envios.
- Conferir os destinos de WhatsApp e da plataforma de cursos.
- Exercitar a comparação por teclado e as perguntas expansíveis.
- Rodar os testes existentes e corrigir os erros das verificações do projeto antes de concluir.