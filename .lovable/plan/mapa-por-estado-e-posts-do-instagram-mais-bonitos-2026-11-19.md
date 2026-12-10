# Mapa por estado e posts do Instagram mais bonitos

## Mapa do Brasil
- Quando a pessoa clica num estado, o cartão ao lado mostra esse estado: nome, sigla, **bandeira**, a região dele e se o atendimento é por unidade própria (SP) ou por rede credenciada.
- Os botões de região continuam lá para quem prefere ver uma região inteira.
- O botão passa a dizer **"Solicitar atendimento em [Estado]"** e a mensagem do WhatsApp cita o estado escolhido.
- **Só Santa Catarina** leva ao 11 99788-6286, sem mostrar isso no site. Todos os outros estados (Paraná e Rio Grande do Sul também) e as regiões vão para o número geral 11 98392-7335.
- O estado escolhido fica destacado no mapa com mais força que o resto da região.

## Posts do Instagram
- Pôr os posts dentro de um fundo suave com as cores do site, com cantos arredondados, uma sombra leve e um pequeno efeito ao passar o mouse.
- Cabeçalho tipo perfil: logo, @grupoaltamed e o botão "Seguir" no mesmo bloco.
- Igualar a altura dos posts e esconder sobras em branco, para a grade ficar alinhada.
- No celular, os posts deslizam para o lado em vez de formar uma coluna comprida.

## Detalhes técnicos
- Bandeiras: imagens SVG públicas de cada estado (Wikimedia Commons, que libera o uso), carregadas sob demanda por sigla, com o nome escrito no lugar se a imagem não carregar.
- Para escolher o número, comparar a sigla do estado selecionado com "SC", não a região.
- Mudanças só em `src/routes/index.tsx` e `src/styles.css`, e conferir no computador e no celular.
