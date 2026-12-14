# tema-mare

O Maré é o tema de moda praia e resort da vitrine nova da Yampi. A plataforma da Yampi monta o modelo de cada
página com o núcleo (`@useyampi/storefront-core`), e o tema só devolve o HTML. O [README](README.md) explica o uso;
este arquivo, como trabalhar no tema.

## Onde fica cada coisa

- `theme.json`: nome, versão (semver), os hosts externos que as seções usam e o `catalog`, com o que o catálogo de
  temas mostra: descrição, destaques, novidades da versão, imagens de `public/catalogo/` e a loja de demonstração.
- `config/`: as configurações globais (`settings_schema.json`) e os presets.
- `sections/<nome>/`: o `schema.json`, que é o que o editor mostra, e o `index.tsx`, com o HTML da seção, que
  recebe as `SectionProps` do núcleo. Toda seção tem o seu `index.tsx`.
  As do kit de conversão da landing page (`kit-*`) levam só o `index.tsx`: o schema delas vem do núcleo.
- `templates/` e `groups/`: as seções iniciais de cada página, o cabeçalho e o rodapé.
- `src/`: o Worker (`index.tsx`), a montagem da página (`page.tsx`), o card e as grades de produto (`card.tsx`), a
  vitrine que a categoria, a coleção e a busca dividem (`listing.tsx`), o que mais de uma seção usa (`shared.tsx`),
  os traçados dos ícones (`icons.ts`), o código do navegador e as ilhas (`client.tsx`) e os substitutos de `next/*`
  (`shims/`).
- `styles/`: as fontes (`fonts.css`) e um CSS só (`theme.css`), com os tokens em `:root`.
- `public/`: fontes, ícones, as miniaturas dos selects de layout do editor (`editor/`) e as imagens do catálogo,
  servidos em `/_yampi/tema/`.

## Regras

1. **O tema só desenha.** Recebe o modelo pronto e devolve HTML; não busca dados nem chama API. Os valores
   de cada loja vêm do editor, pela API, e nunca moram no tema.
2. **O HTML de cada seção mora na pasta dela.** Do `@useyampi/store-components`, use só as peças de comportamento
   (preço, selos, nota, carrinho, compra rápida, variação, filtros, `https`), não seções inteiras.
3. **Só quatro pacotes:** `react`, `react-dom`, `@useyampi/store-components` e `@useyampi/storefront-core`, além dos
   arquivos do tema. O build roda sem rede, com as versões que a plataforma escolhe, e recusa qualquer outro
   import.
4. **JavaScript no navegador só onde HTML e CSS não chegam.** Menu, busca, filtros e ordenação são popover;
   carrosséis são scroll-snap, com setas e marcadores do próprio CSS (`::scroll-button`, `::scroll-marker`) onde
   o navegador tem. Uma ilha é um componente `'use client'`, exportado pelo nome, com duas pontas que usam o
   mesmo nome:
   - no servidor, ele é desenhado dentro do `island()` do `src/island.tsx`, que põe o marcador `yampi-island`
     com o nome e as props;
   - no navegador, o `src/client.tsx` o registra no `ISLANDS`.

   Sem uma das pontas, o componente fica sem comportamento.
5. **Cor só pelos tokens.** As configurações globais escrevem `--c-*` em `:root`; as seções usam os tokens de
   contexto (`--bg`, `--fg`, `--fg-2`, `--line`, `--tint`, `--btn`), que o esquema de cores (`data-scheme`) de cada
   seção troca. Cor fixa no CSS, só no que fica sobre foto. As artes que fazem as vezes de foto (o pôr do sol do
   banner sem imagem, os ladrilhos de categoria sem capa, o quadro do lookbook sem foto ou com a foto quebrada)
   também saem dos tokens (`--art-sky`, `--art-sea`).
6. **O `schema.json` é o contrato com o editor e com a API.** Patch e minor só acrescentam campos, com valor
   padrão. Renomear, trocar o tipo ou tirar um campo ou uma seção é versão major e pede migração da configuração
   das lojas.
7. **Os presets trazem todas as cores e todos os estilos.** Uma configuração que um preset muda e outro não
   deixaria a loja com a do preset anterior ao trocar. Por isso os estilos (cabeçalho, banner, categorias,
   carrinho, rodapé, card, página de produto, filtros e landing page) moram nas configurações globais, e não nas
   seções: preset só muda o que é global. Cada preset de `config/presets/` traz todas as configurações globais.
8. **Ícone novo** entra com o traçado em `src/icons.ts`, o SVG com o mesmo traçado em `public/icons/` (é o que o
   editor mostra) e a opção nos `schema.json` que escolhem ícone.
9. **Fonte nova** entra em `woff2`, só latin e latin-ext, em `public/fonts/`, com o `@font-face`, a fonte de
   reserva com as métricas ajustadas em `styles/fonts.css` e a opção em `font_heading` e `font_body`. O
   `src/index.tsx` pré-carrega a fonte do texto.
10. **Host externo** (imagem, iframe) que uma seção usa é declarado em `hosts`, no `theme.json`, e o build
    confere o formato.
11. **Um CSS só,** sem framework: cada regra pesa em todas as páginas.

## Landing pages

A landing page é a página de venda de um produto, em `/pages/{slug}`. O documento dela é da loja, e o tema só a
desenha.

- `templates/landing.json`: a composição com que uma landing page nova começa: faixa de benefícios, compra, barra
  de compra fixa, garantias, imagem e texto, benefícios do tecido, tabela de medidas, cuidados, avaliações,
  compre junto e perguntas frequentes. Sem seção fixa, e sem nada com número do lojista (contagem, pessoas na
  loja): essas o lojista acrescenta, com o aviso do `manual`.
- `sections/kit-*/`: as 8 seções do kit de conversão. Cada uma desenha só com `model.page === 'landing'` e leva só
  o `index.tsx`: o schema vem do núcleo, e o build recusa o tema se faltar alguma.
- A personalização do kit vem do grupo "Landing page" das configurações globais, que o `src/page.tsx` escreve no
  `<main>` (`data-lp`, `data-lp-offer`, `data-lp-countdown`, `data-lp-guarantees`, `data-lp-reviews` e
  `data-lp-sticky`): a separação das seções (ondas, blocos ou contínuo), o layout da compra, da contagem, das
  garantias e das avaliações, a cor do botão de compra (`--c-lp-button`) e o botão fixo no celular.
- A compra (`LandingOffer`), a contagem regressiva (`LandingCountdown`) e as pessoas na loja (`LandingVisitors`)
  são ilhas registradas no `src/client.tsx`. A compra aproveita o tamanho das fotos e os textos da página de
  produto (`sections/product-main/`) e mostra o Guia de tamanhos quando a página tem a Tabela de medidas.
- Valem também na landing page as seções de conteúdo que só leem os próprios campos (`banners`, `carousel`,
  `faq`, `image-text`, `logos`, `multicolumn`, `perks`, `rich-text`, `testimonials`, `trust-bar`, `video`) e as de
  conversão do tema: `presale-bar` (pré-venda com contagem, com `manual`), `fabric` (benefícios do tecido, com
  `manual`), `size-table`, `care`, `set-match`, `buy-bar` e `customer-gallery`. As que leem `model.product`
  (`set-match`, `buy-bar`) desenham na página de produto e na landing page.
- O CSS das landing pages fica no fim do `styles/theme.css`, nas regras dos atributos `data-lp*` do `<main>`.

## Busca e filtros

- A categoria, a coleção, a promoção e a busca dividem a vitrine de `src/listing.tsx`. Filtros, ordenação e
  paginação são links e funcionam sem JavaScript.
- A raiz da vitrine leva `data-yampi-listing`, e tudo o que muda fica dentro dela: grade, filtros, contagem,
  ordenação e paginação. Quando um link ou um formulário `GET` de dentro dela aponta para o mesmo caminho com
  outra busca, o script da plataforma troca só essa área, sem recarregar a página.
- O painel de filtros é o `aside#filtros` do store-components; pelo `id`, ele volta aberto depois da troca.
  Painel novo precisa de `id` fixo. Painéis em popover (menu, filtros) só ganham `display` próprio quando abertos:
  fechados, ficam com o `display: none` do navegador, para os links deles não entrarem no Tab.
- Enquanto a página nova não chega, a área ganha `data-yampi-loading` e `aria-busy`: os cards viram o esqueleto,
  só em CSS, com a animação sob `prefers-reduced-motion: no-preference`.
- Depois da troca, o `src/client.tsx` monta as ilhas da área nova (evento `yampi:listing`) e solta as que saíram
  da página.

## Largura e página de produto

- A configuração global "Largura da página" (`page_layout`) escolhe entre a página contida e a tela cheia. Na
  tela cheia, o `<main>` leva `data-width="full"` e a `--max` vira `100vw`.
- A página de produto tem três layouts (`product_layout`): o carrossel na largura toda com título, preço e compra
  lado a lado logo embaixo e a descrição depois, a grade de fotos com a compra fixa ao lado e a foto única com
  miniaturas. No carrossel, a altura das fotos (`--rail-h`) acompanha a da tela para o preço, o Pix e o botão (ou a
  numeração) caberem na primeira tela, a partir de 1440 × 900. No celular, a referência desce para o fim da coluna
  de compra e, no carrossel e na grade, cada foto ocupa 70% da largura: o preço e o Pix aparecem na primeira tela.
  Nos dois primeiros, as fotos saem fora da `ProductView`, que fica com a galeria escondida e o mesmo `sizes` da
  primeira foto, para o navegador baixá-la uma vez só. Com uma foto só, vale a foto única.
- O que o tema passa à `ProductView` (guia de tamanhos, garantias, kits, descrição) chega dentro de um
  `yampi-slot`, com `display: contents`: a ordem visual da coluna de compra sai de `order` no CSS, com o guia de
  tamanhos logo acima do botão. No carrossel do computador, as três colunas são multicoluna (`columns`), que segue
  a ordem do HTML: o guia fica abaixo do botão.
- O Guia de tamanhos aparece quando a página tem a seção Tabela de medidas: abre a tabela numa janela (popover
  `#guia-de-tamanhos`) ou leva até ela, se ela estiver na página.
- A barra de compra fixa (`buy-bar`) aparece no computador quando o bloco de compra (`#comprar .buy`) sai da tela,
  por uma animação ligada à rolagem (`view-timeline`); no celular, quem fica preso embaixo é o próprio bloco de
  compra da `ProductView`. Sem animação ligada à rolagem, a barra não aparece.
- A descrição e os detalhes têm dois layouts (`info_layout`): sanfonas mínimas, o padrão, e acordeão ou abas,
  como na configuração global "Descrição, detalhes e entrega". Os detalhes passam pelo `Specs` do
  store-components. O tema não inventa campos de produto: medidas, tecido e cuidados são seções com texto do
  lojista.
- O card de produto não recebe as variações do produto: a compra rápida põe na sacola só os produtos sem
  variação; nos outros, o card leva à escolha do tamanho na página do produto.

## Estilo do tema

- **Segmento:** moda praia e resort: biquínis, maiôs, saídas de praia, chapéus, bolsas de praia e moda fitness
  de praia.
- **Tom:** verão o ano todo, leve e ensolarado. Os textos falam com "você", em frases curtas, com o vocabulário da
  praia ("sacola", "peça", "conjunto", "top", "calcinha", "cortininha", "asa-delta", "saída de praia").
- **Tipografia:** Gilda Display nos títulos, serifada e delicada, num peso só e com as letras um pouco juntas
  (-0,01em) e entrelinha de 1,2, para o til e o acento das maiúsculas (Ã, É, Ç) não encostarem na linha vizinha;
  Work Sans no texto, com os rótulos e o menu em maiúsculas espaçadas. O editor oferece ainda a
  Marcellus (serifada, clássica, ótima em maiúsculas).
- **Cores:** areia, mar e sol. `--c-bg` areia clara, `--c-surface` areia, `--c-text` azul-petróleo quase preto,
  `--c-accent` (Mar) azul-oceano nos botões, nas ondas e nas seções de mar, `--c-sun` (Sol) amarelo nos brilhos, nas
  estrelas e no sol das artes, e `--c-sale` terracota na promoção e na urgência. `--c-save` verde no Pix e no
  cashback.
- **Formas e ritmo:** curvas. As seções com fundo próprio ganham uma onda em cima e embaixo (`section_waves`:
  onda suave, marola ou retas), feita com uma máscara SVG que se emenda na da vizinha; o rodapé também. Quem marca
  a seção é o `data-wave`, que o `Block` e as faixas põem quando o esquema não é o do fundo. Arcos nas
  fotos (categorias, card, banner, galeria), botões em pílula e cantos de 22px (`--radius`). Sem foto, o banner
  desenha um pôr do sol no mar com as cores do tema.
- **Variações:** cabeçalho transparente com o menu no centro (só sobre o banner de tela cheia que abre a página:
  o `header` confere e escreve `data-over`), ilha flutuante que encolhe ao rolar ou clássico;
  gaveta do menu lateral, de baixo ou em tela cheia; banner de tela cheia, em arco ou cartão-postal; categorias em
  arcos, boias ou cartões; card em retrato arredondado, cartão-postal ou arco; galeria em carrossel, grade ou foto
  única, com fotos arredondadas, em arco ou retas; carrinho em gaveta flutuante, janela ou sob o ícone; rodapé com
  onda e colunas, centralizado ou com a marca no horizonte; filtros num painel, na lateral ou numa barra.
- **Presets:** Beira-mar (o padrão: areia, mar e sol, Gilda Display, cabeçalho transparente, banner de tela
  cheia, card em retrato e produto em carrossel), Coral (coral e verde-água, Work Sans nos títulos, cabeçalho em
  ilha, banner cartão-postal, card em arco, produto em grade com fotos em arco, marola) e Noite de verão
  (azul-marinho e dourado, escuro, Marcellus em maiúsculas, cabeçalho clássico, banner em arco, cantos retos,
  produto com foto única e rodapé no horizonte).
- **Fotos:** peças vestidas ao ar livre, na praia ou na piscina, em luz natural; o card preenche a foto (o ajuste
  padrão corta). Banners com espaço para o texto embaixo, à esquerda.
- **Honestidade:** número e prazo que o lojista digita (pré-venda, contagem, pessoas na loja) e benefícios do
  tecido levam o aviso `manual` e ficam fora dos modelos; preço, Pix, parcelas, cashback, estoque e notas vêm dos
  dados da loja.
- **Evite:** tirar as curvas (ondas e arcos são a assinatura), espalhar o sol em áreas grandes de texto e usar
  foto de estúdio fria no banner.

## Antes de dar por pronto

- `npm run build`: valida o contrato e compila.
- Confira no navegador as páginas que a mudança toca, pelo conteúdo, na prévia de uma loja de teste (o
  `yampi theme push` devolve o link), em 390, 768 e 1440 px de largura, nos três presets e na landing page.
- Numa migração de seção, o HTML tem de sair igual ao de antes, página por página.

## Publicação

- A versão é a do `theme.json`, a mesma do catálogo, e cada uma tem a tag `vX.Y.Z` neste repositório: o
  `yampi theme init` começa um tema novo a partir dela.
- Versão publicada não muda: uma correção é uma versão nova. O que pede migração é major; seção ou campo novo,
  minor; o resto, patch. Mudança só no README, no AGENTS.md ou na licença não leva versão.
- Toda mudança que chega às lojas sobe a versão do `theme.json` no mesmo pull request e troca o
  `catalog.changes` pelo que mudou nela, em frases para o lojista.
- Depois do merge, a Yampi marca o commit da `main` com a tag `vX.Y.Z`, cria a release
  (`gh release create vX.Y.Z`) com as notas do `catalog.changes`, em **Mudanças incompatíveis** (com a
  migração), **Novidades** e **Correções**, e publica essa versão no catálogo a partir da tag.

## Código, comentários e commits

- Identificadores e commits em inglês; textos e comentários em português.
- O padrão é não comentar. Ficam só o `ponytail:` (atalho deliberado, com o limite e o caminho para ampliar) e,
  em uma linha, o comportamento do navegador que faria alguém "consertar" o código e quebrá-lo. Nada de
  docblock, cabeçalho, divisória ou legenda.
- Um assunto por commit. A primeira linha é curta e no imperativo; o corpo diz o que mudou e por quê.

## Pull requests

- Toda mudança entra por branch e pull request. O merge fica com quem revisa.
- A descrição é curta, em português: o que muda, por quê, o que quem usa precisa trocar e como foi conferido.
