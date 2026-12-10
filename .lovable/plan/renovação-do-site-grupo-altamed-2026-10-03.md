# Renovação do site — Grupo Altamed

## Resultado esperado
Um site institucional mais autoral, técnico e confiável, com as novas imagens organizadas por assunto, a identidade oficial em destaque e o mapa do Brasil livre de moldura. A página continua única, com navegação pelas seções e contato via WhatsApp.

## Direção escolhida
- Seguir a direção **Professional technical corporate** escolhida, mas adaptá-la à marca real: teal editorial (`#0B6769`, `#F5F8F7`, `#202F32`, `#D5E8E3`), títulos em **Urbanist** e textos em **Epilogue**.
- Misturar fotografia ampla, trechos editoriais assimétricos e faixas de conteúdo abertas para dar ritmo, sem repetir grades de cards idênticos. Usar linhas finas e informação técnica bem diagramada, não vidros, brilhos e degradês decorativos.
- Preservar o conteúdo e as interações úteis já existentes; dar mais destaque ao nome e à marca do Grupo Altamed logo na primeira tela.

## Imagens e marca
- Usar `logotransparente.png` como logo principal sobre fundos claros e `nossalogobranca.avif` nos fundos escuros; ajustar o espaço branco interno da primeira para que a marca tenha tamanho legível. `logo_deitada.png` é apenas o símbolo em tom claro: usar só onde houver contraste suficiente, sem substituir a marca completa.
- Atualizar o ícone do navegador a partir do símbolo da nova logo, mantendo uma versão quadrada compacta.
- Substituir as imagens sintéticas atuais por fotografias enviadas, distribuídas com coerência: `image_7.png` na abertura/treinamentos presenciais, `image_5.png` no conteúdo sobre capacitação, `image_6.png` em gestão/eSocial, `images_2.jpg` e `image_4.png` em segurança do trabalho. `image_8.png` é muito pequena para áreas grandes: usar apenas como apoio pequeno se ficar nítida. Conservar a imagem já enviada da unidade móvel na seção correspondente.
- Não apresentar fotos temáticas como se retratassem a equipe ou instalações próprias. Otimizar tamanhos e carregar imagens fora da primeira tela sob demanda.

## Estrutura e texto
- Refazer a abertura com o nome Grupo Altamed como primeira leitura, proposta objetiva de SST, foto relevante e acesso claro ao WhatsApp; manter visível o começo da seção seguinte.
- Trocar frases genéricas e promessas absolutas por serviços e entregáveis concretos já descritos no site: PCMSO, PGR, LTCAT, treinamentos e eventos de SST do eSocial. Manter os números informados (+22 anos, +1.000 empresas, +45 mil colaboradores) sem criar novas métricas, certificações ou depoimentos.
- Manter serviços e diferenciais navegáveis, mas reduzir os cards aninhados, selos decorativos e animações repetitivas. Na área de parceiros, manter nomes identificados como placeholders até receber logotipos oficiais; não fabricar marcas.
- Rever o bloco de notícias existente: seus títulos têm datas posteriores à data atual e não há páginas de artigo; evitar apresentar matérias como publicadas ou links “Ler artigo” que levam apenas ao contato.

## Mapa do Brasil
- Preservar os contornos reais dos 27 estados e a seleção por estado/região; tirar fundo, borda, sombra e aparência de cartão do mapa para deixá-lo solto na página.
- Criar leitura clara das regiões e das unidades próprias em São Paulo ao lado do mapa, sem dar a entender que há unidade própria em todos os estados; cobertura nacional é por rede credenciada. Garantir seleção também por teclado e alternativas de toque no celular.

## Verificação
- Conferir o site em desktop e celular: logo, imagens, contraste, recortes, mapa, seleção de regiões, serviços, diferenciais, menu e WhatsApp. Corrigir sobreposições e conteúdo que não aparece. Confirmar que a versão final abre sem erros.

## Detalhes técnicos
- Manter a implementação na rota principal TanStack e a geografia estática já existente. Guardar as novas mídias como referências CDN; o favicon permanece em `public/`.
- Concentrar as alterações na página e nos estilos globais, preservando os comentários existentes e ajustando os metadados de compartilhamento da página.
