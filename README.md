# Maré

Tema de moda praia e resort da vitrine nova da Yampi: verão o ano todo, com luz, areia e água. Curvas suaves,
divisores em onda, fotos grandes e uma página de produto em carrossel horizontal, pensada para vender
biquínis, maiôs, saídas de praia e acessórios.

## Usar numa loja

Instale o Maré pela página Temas do painel da Yampi. O código do tema instalado se edita no editor de código do
painel ou pela [Yampi CLI](https://github.com/somosyampi/yampi-cli):

```console
$ yampi theme pull --store minhaloja --installation <id>
$ yampi theme push -m "Troca o título do banner"
```

## O que o tema traz

- **Seções da página inicial:** banner principal de tela cheia (com vídeo do YouTube opcional, mudo e em
  loop), faixa de benefícios, Por estilo (atalhos para os cortes), vitrine de coleção, Monte seu biquíni (top e
  calcinha lado a lado, de duas coleções), lista de categorias, lookbook com compre o look, imagem com texto,
  depoimentos, galeria de clientes, perguntas frequentes e chamada para a lista VIP.
- **Seções de conversão:** barra de pré-venda com contagem regressiva, benefícios do tecido, tabela de medidas
  (na página ou numa janela aberta pelo Guia de tamanhos), cuidados com a peça, compre o conjunto (a peça que
  combina, escolhida por você) e barra de compra fixa. Todas valem também na landing page.
- **Página de produto:** em carrossel horizontal na largura toda, em grade com a compra fixa ao lado ou com uma
  foto grande e miniaturas; preço com Pix e parcelas, cashback, desconto por quantidade e pelo valor da compra,
  kits, compre junto, estoque baixo, avaliações e dúvidas.
- **Landing pages:** o kit de conversão desenhado com a cara do tema, com estilos próprios para a compra, a
  contagem, as garantias, as avaliações e a separação das seções.
- **Estilos para escolher:** cabeçalho transparente com o menu no centro, ilha flutuante ou clássico; menu em
  gaveta lateral, de baixo ou em tela cheia; banner de tela cheia, em arco ou cartão-postal; categorias em arcos,
  boias ou cartões; card em retrato arredondado, cartão-postal ou arco; carrinho em gaveta, janela ou sob o
  ícone; rodapé com onda, centralizado ou com a marca no horizonte; filtros num painel, na lateral ou numa barra.
- **Presets:** Beira-mar (o padrão), Coral e Noite de verão, cada um com as cores, as fontes e os estilos de um
  tema completo.

## Estrutura

- `theme.json`: nome, versão, os hosts externos que as seções usam e o catálogo.
- `config/`: as configurações globais e os presets.
- `sections/<nome>/`: o `schema.json`, que o editor mostra, e o `index.tsx`, com o HTML da seção.
  As do kit da landing page (`kit-*`) levam só o `index.tsx`, porque o schema delas vem do núcleo.
- `templates/` e `groups/`: as seções iniciais de cada página, o cabeçalho e o rodapé.
- `src/`, `styles/` e `public/`: o código que as seções dividem, o CSS, as fontes, os ícones e as miniaturas do
  editor.

O build é o do núcleo, [`@useyampi/storefront-core`](https://github.com/somosyampi/storefront-core):
`npm install` e `npm run build`. Os componentes de compra vêm do
[store-components](https://github.com/somosyampi/store-components). O [AGENTS.md](AGENTS.md) diz como
trabalhar no tema.

## Fontes

As três vêm do Google Fonts e são servidas pelo próprio tema, em `public/fonts/`, só nos subconjuntos
latin e latin-ext. Todas usam a [SIL Open Font License 1.1](https://openfontlicense.org).

- [Gilda Display](https://fonts.google.com/specimen/Gilda+Display), de TypeTogether.
- [Marcellus](https://fonts.google.com/specimen/Marcellus), de Astigmatic.
- [Work Sans](https://fonts.google.com/specimen/Work+Sans), de Wei Huang.

## Versões e licença

Cada versão do catálogo tem uma tag `vX.Y.Z` e uma release neste repositório. A licença do código é a MIT
([`LICENSE`](LICENSE)).
