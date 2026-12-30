# Guia Sim Racing — Site

Site público em Next.js (App Router), que lê a API .NET do repositório `GuiaSimRacing`. O admin fica em outro projeto (`guia-sim-racing-front`).

## Rodando localmente

1. Suba a API com o perfil `https` (https://localhost:7235).
2. `npm install`
3. `npm run dev` → http://localhost:3001 (a 3000 é do admin, para os dois rodarem juntos).

O padrão já serve para desenvolvimento. Para mudar, copie `.env.example` para `.env.local`.

| Script | O que faz |
| --- | --- |
| `npm run dev` | Servidor de desenvolvimento, confiando no certificado de dev do .NET |
| `npm run build` | Build de produção |
| `npm run lint` | ESLint |
| `npm run typecheck` | Gera os tipos de rota do Next e roda o `tsc` |
| `npm run api:types` | Regenera `src/lib/api/schema.d.ts` a partir do Swagger (a API precisa estar rodando) |

## Arquitetura

- **Dados:** só Server Components chamam a API, com `"use cache"` por alguns minutos. O browser nunca fala com ela. O client (`lib/api/client.ts`) não tem login, então só enxerga o que é aberto ao site.
- **API fora do ar:** a página abre assim mesmo, com um aviso. O erro não fica em cache.
- **Falha inesperada:** `app/error.tsx` mostra o aviso com "Tentar de novo", mantendo cabeçalho e rodapé; `app/global-error.tsx` cobre falhas no próprio layout. O código que aparece na tela é o mesmo do log do servidor.
- **Tipos:** vêm sempre de `lib/api/schema.d.ts`, nunca escritos à mão.

**Componentes em Atomic Design**, com as mesmas regras do admin. Cada nível só usa os de baixo, e a importação é sempre pelo `index.ts`:

| Nível | O que é | Exemplos |
| --- | --- | --- |
| `atoms` | Peças básicas | `Button`, `Heading`, `Container`, `Logo` |
| `molecules` | Alguns átomos juntos, com uma função só | `ProductCard`, `SearchForm`, `EquipmentCombobox` |
| `organisms` | Blocos completos da tela | `SiteHeader`, `CompatibilityChecker`, `OfferSection` |
| `templates` | Estrutura da página, sem dados | `SiteTemplate` |
| pages (`app/`) | Rotas: buscam os dados e montam os organismos | `app/page.tsx` |

Os endereços do site ficam em `lib/routes.ts`.

## Imagens dos produtos

Ficam em `public/images`, e este projeto é o único lugar delas: o admin carrega daqui. A API guarda só o nome do arquivo (`/moza-r5.webp`).

Para incluir uma imagem: coloque o arquivo em `public/images`, cadastre o nome no admin e publique o site.

## Lista de produtos

`/produtos` guarda busca, filtros e página na URL, com nomes em português: `/produtos?tipo=bases&marca=Moza&plataforma=pc&nivel=iniciante&precomin=1000&precomax=3000&pagina=2`. `?compativel=<slug>` mostra só o que funciona com aquele produto. Os próximos produtos carregam com a rolagem, por `/api/produtos`, que aceita os mesmos parâmetros; o `pagina` da URL existe para o Google e para quem está sem JavaScript.

Os produtos com preço vêm primeiro e, dentro de cada grupo, a ordem é pelo nome. Com `precomin` ou `precomax`, só entram produtos com preço.

Para montar um link, use `productsHref()` (`lib/products/filters.ts`).

O Google indexa a lista inteira e cada categoria; buscas e combinações de filtros ficam de fora.

## Página do produto

`/produtos/<slug>`. Cada seção some quando não tem conteúdo, e os atalhos do topo acompanham.

- **Onde comprar:** o melhor preço primeiro, depois os outros atuais, os vistos há mais de 7 dias e os sem estoque. O botão usa o link de afiliado e, sem ele, o link do anúncio.
- **Review:** o HTML do editor do admin passa por `lib/rich-text.ts`, que só deixa as marcações conhecidas. O texto abre fechado, com o começo à mostra (um texto curto aparece inteiro), e o vídeo fica sempre visível.
- **Funciona com:** só produtos, nunca peças soltas. Um kit aparece quando é a base dele que recebe o produto, e não aparece na página de outro kit com base.
- **Textos do catálogo que aparecem:** `Notes` do produto e das peças, e `LevelNotes`. `Notes` e `Source` das compatibilidades não aparecem.

## Setups prontos

`/setups` mostra os conjuntos publicados no admin, e `/setups/<slug>` mostra um: o que comprar, onde e o total. Filtros na URL: `/setups?orcamento=3000&plataforma=ps5` ou, com a faixa digitada, `/setups?precomin=5000&precomax=10000`. Só aparece o filtro pronto que tem algum setup.

- **Total:** soma do melhor preço à vista de cada produto, calculada pela API. Se um produto está sem preço atual, o setup continua no ar, mas sem total e fora dos orçamentos.
- **Opcionais:** outra opção de peça ou algo para depois, em seção própria e fora do total.
- **Orçamentos prontos:** a lista `BUDGETS` em `lib/setups/filters.ts`. "Até R$ 6 mil" inclui os mais baratos, com o mais caro primeiro.
- **Google:** cada orçamento e cada plataforma têm página própria indexada; os dois juntos e as faixas digitadas, não.

## Comparações

`/comparacoes` lista as publicadas, e `/comparacoes/<slug>` mostra uma: os produtos com preço, o texto e a ficha lado a lado. A ficha só tem linhas com algum valor. Entre kits, ela é dividida por peça (base, volante, pedais).

## Compatibilidade

`/compatibilidade` aceita qualquer produto, não só bases: `?equipamento=<slug>` mostra o que funciona com ele, pelas mesmas regras do "Funciona com" da página do produto. Sem nada escolhido, `?tipo=pedais` abre a lista naquela categoria.

## Google

- **`SITE_URL`:** configure com o endereço público, sem barra no fim, **antes do build**. Sem ela, o sitemap e os links para o Google saem com `localhost`.
- **`/sitemap.xml`** (`app/sitemap.ts`): páginas fixas, categorias, produtos, setups, reviews e comparações. O que for publicado entra sozinho. Se a API não responder, dá erro em vez de sair incompleto.
- **`/robots.txt`** (`app/robots.ts`): libera tudo. Buscas e filtros ficam fora do Google pelo `noindex` da própria página.
- **Dados estruturados** (`lib/structured-data.ts`): faixa de preço no produto, review, comparação (como artigo), caminho da página e nome do site. Só entra o que o visitante também vê, e produto sem preço atual não leva marcação de preço.

Uma página nova e fixa precisa ser incluída na lista do `app/sitemap.ts`.

## Páginas institucionais

`/sobre` e `/privacidade`, com links no rodapé. O texto fica na própria página.

- **E-mail de contato:** preencha `CONTACT_EMAIL` em `lib/contact.ts` e ele aparece nas duas.
- **Privacidade:** descreve o que o site faz hoje. Ao incluir medição de visitas, anúncios, formulário ou login, atualize o texto e a data.

## Página inicial

Cada seção some quando não tem conteúdo. A base escolhida em "Funciona com o que eu tenho?" vai para a URL (`/?equipamento=base-moza-r5`), então dá para compartilhar o resultado.
