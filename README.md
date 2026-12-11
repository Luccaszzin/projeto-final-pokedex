# PokéDex Trilha

[![React](https://img.shields.io/badge/React-18.3.1-61DAFB?logo=react&logoColor=white)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-5.4.21-646CFF?logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4.19-38BDF8?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Licença](https://img.shields.io/badge/licen%C3%A7a-MIT-22c55e)](./LICENSE)
[![Deploy](https://img.shields.io/badge/deploy-Vercel-000000?logo=vercel&logoColor=white)](https://projeto-final-pokedex-tawny.vercel.app/)
[![GitHub Pages](https://img.shields.io/badge/espelho-GitHub%20Pages-4f46e5?logo=github)](https://luccaszzin.github.io/projeto-final-pokedex/)

**🔗 Deploy (Vercel):** https://projeto-final-pokedex-tawny.vercel.app/ · **🔁 Espelho (GitHub Pages):** https://luccaszzin.github.io/projeto-final-pokedex/ · **📦 Repositório:** https://github.com/Luccaszzin/projeto-final-pokedex · **🎓 Contexto:** Entregáveis 7 e 8 — Desenvolvimento de Interfaces Dinâmicas e Reativas (FRONTEND FAIXAS AZUIS).

---

## Sumário

- [Sobre o projeto](#sobre-o-projeto)
- [📸 Prints de tela](#-prints-de-tela)
- [Tecnologias](#tecnologias)
- [Arquitetura e estrutura de pastas](#arquitetura-e-estrutura-de-pastas)
- [Como rodar localmente](#como-rodar-localmente)
- [Deploy](#deploy)
- [Parte 4 – Para Pensar (Entregável 7)](#parte-4--para-pensar-entregável-7)
- [Parte 4 – Para Pensar (Entregável 8)](#parte-4--para-pensar-entregável-8)
- [Desafios e aprendizados](#desafios-e-aprendizados)
- [Checklist das entregas](#checklist-das-entregas)
- [Licença](#licença)
- [Trilha de entregáveis](#trilha-de-entregáveis)

---

## Sobre o projeto

A **PokéDex Trilha** é o projeto final da trilha React do curso de Desenvolvimento de Interfaces Dinâmicas e Reativas. A ideia era juntar, num único app, tudo o que os seis entregáveis anteriores ensinaram separadamente: componentes reutilizáveis, estado local, efeitos, elevação de estado, rotas e consumo de API — e fazer isso com acabamento de produto, não com cara de exercício.

O app consome a [PokeAPI](https://pokeapi.co/) e entrega uma Pokédex navegável: listagem paginada com busca e filtro por tipo, página de detalhes com estatísticas em barras animadas, favoritos que sobrevivem ao recarregar a página e um tema claro/escuro que respeita a preferência do sistema na primeira visita. Tudo em português, mobile-first, com skeletons no carregamento, estados de erro com ação de retry e fallback de SPA configurado para o deploy.

### Funcionalidades

- **Pokédex paginada** — 24 Pokémon por página, com botões "Anterior/Próxima" e contador do tipo "mostrando 25–48 de 1302".
- **Busca com debounce de 400 ms** — por nome (`charizard`) ou número (`6`, `#006`), com ordenação por relevância (nome exato → prefixo → contém).
- **Filtro por tipo** — carregado dinamicamente da PokeAPI, com 18 tipos.
- **Página de detalhes** — arte oficial, tipos, altura, peso, habilidades (incluindo as ocultas), 6 estatísticas base com barras animadas e navegação "anterior/próximo".
- **Favoritos persistentes** — coração em cada card, lista dedicada, contador no menu e botão para limpar tudo.
- **Tema claro/escuro** — persistido em `localStorage`, aplicado antes do primeiro paint (sem flash branco) e respeitando `prefers-color-scheme`.
- **Estados de interface** — skeletons, `Alert` de erro com "Tentar novamente" e `EmptyState` com CTA.
- **Acessibilidade** — `aria-label` nos botões de ícone, `aria-current` no link ativo, foco visível, `role="meter"` nas barras e link "Pular para o conteúdo".

---

## 📸 Prints de tela

**Desktop**

| Tela | Print |
| --- | --- |
| Home | ![Home no desktop](./docs/screenshots/desktop-home.png) |
| Listagem da Pokédex | ![Listagem no desktop](./docs/screenshots/desktop-pokedex.png) |
| Página de detalhes | ![Detalhes no desktop](./docs/screenshots/desktop-detalhe.png) |
| Tema escuro | ![Tema escuro no desktop](./docs/screenshots/desktop-dark.png) |

**Mobile**

| Home | Listagem |
| --- | --- |
| <img src="./docs/screenshots/mobile-home.png" width="280" alt="Home no mobile" /> | <img src="./docs/screenshots/mobile-pokedex.png" width="280" alt="Listagem no mobile" /> |

---

## Tecnologias

| Tecnologia | Versão | Para que serve neste projeto |
| --- | --- | --- |
| [React](https://react.dev/) | 18.3.1 | Componentes, hooks, `createRoot` e `StrictMode`. |
| [React Router](https://reactrouter.com/) | 6.30.6 | Rotas aninhadas com `Layout` + `Outlet`, `NavLink` ativo, `useParams` e `useSearchParams`. |
| [Vite](https://vitejs.dev/) | 5.4.21 | Dev server com HMR e build de produção (Rollup). `base` configurável por `VITE_BASE_PATH`. |
| [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react) | 4.7.0 | Transformação de JSX e Fast Refresh em desenvolvimento. |
| [Tailwind CSS](https://tailwindcss.com/) | 3.4.19 | Design system, `darkMode: 'class'`, responsividade mobile-first. |
| [PostCSS](https://postcss.org/) | 8.5.34 | Pipeline do Tailwind + autoprefixer. |
| [Autoprefixer](https://github.com/postcss/autoprefixer) | 10.7.1 | Prefixos de CSS para navegadores mais antigos. |
| [clsx](https://github.com/lukeed/clsx) | 2.1.1 | Composição de classes condicionais no utilitário `cn()`. |
| [ESLint](https://eslint.org/) | ^9 | Lint com flat config (`js`, `react-hooks`, `react-refresh`). |
| [PokeAPI](https://pokeapi.co/) | v2 | Fonte dos dados de Pokémon, tipos e sprites. |

---

## Arquitetura e estrutura de pastas

```txt
07-projeto-final/
├── public/
│   ├── _redirects                 # fallback de SPA (Netlify)
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Footer.jsx
│   │   │   ├── Layout.jsx         # NavBar + <Outlet /> + Footer
│   │   │   ├── NavBar.jsx         # menu hamburguer e NavLink ativo
│   │   │   └── ThemeToggle.jsx
│   │   ├── pokemon/
│   │   │   ├── PokemonCard.jsx
│   │   │   ├── PokemonGrid.jsx    # grade 1 → 2 → 3 → 4 colunas
│   │   │   ├── StatBar.jsx        # barra de status animada
│   │   │   └── TypeBadge.jsx
│   │   └── ui/
│   │       ├── Alert.jsx
│   │       ├── Badge.jsx
│   │       ├── Button.jsx
│   │       ├── Card.jsx
│   │       ├── EmptyState.jsx
│   │       ├── Input.jsx
│   │       ├── Skeleton.jsx
│   │       └── Spinner.jsx
│   ├── contexts/
│   │   ├── FavoritosContext.jsx   # ids favoritos + persistência
│   │   └── ThemeContext.jsx       # tema + persistência
│   ├── hooks/
│   │   ├── useFavoritos.js
│   │   ├── useLocalStorage.js
│   │   ├── usePokemons.js         # paginação + busca + filtro
│   │   └── useTheme.js
│   ├── pages/
│   │   ├── Favoritos.jsx
│   │   ├── Home.jsx
│   │   ├── NotFound.jsx
│   │   ├── Pokedex.jsx
│   │   ├── PokemonDetalhe.jsx
│   │   └── Sobre.jsx
│   ├── services/
│   │   └── api.js                 # única camada que fala com a PokeAPI
│   ├── utils/
│   │   ├── cn.js
│   │   └── pokemon.js             # cores por tipo, formatação, capitalização
│   ├── App.jsx                    # providers + rotas
│   ├── index.css                  # @tailwind + base do dark mode
│   └── main.jsx
├── docs/screenshots/              # prints usados neste README
├── .gitignore
├── eslint.config.js               # flat config
├── index.html
├── LICENSE
├── package.json
├── postcss.config.js
├── README.md
├── tailwind.config.js
├── vercel.json                    # rewrites de SPA (Vercel)
└── vite.config.js
```

A separação existe para deixar cada pergunta com um único lugar para ser respondida:

- **`pages/`** — são as rotas. Cada arquivo sabe *o que* a tela mostra e *quando* buscar dados, mas não sabe desenhar um botão nem montar uma URL de API.
- **`components/`** — são peças burras e reutilizáveis, divididas por assunto: `ui/` (design system), `layout/` (casca do app) e `pokemon/` (domínio). Nenhum componente de `ui/` conhece a PokeAPI.
- **`services/`** — é a fronteira com o mundo externo. `api.js` é o único arquivo que conhece `fetch`, `response.ok`, timeout e os erros `NotFoundError`/`HttpError`. Se a PokeAPI mudar, muda um arquivo.
- **`contexts/`** — estado que **muitas telas leem e poucas escrevem**: tema e favoritos. Os providers ficam por fora das rotas, então sobrevivem à navegação.
- **`hooks/`** — a cola entre as três camadas acima. `usePokemons` junta paginação, busca e filtro e devolve `status`, `pokemons`, `total` e `erro` para a página só renderizar.
- **`utils/`** — funções puras (formatação, cores por tipo, `cn`) que não dependem de React.

### Componentes reutilizáveis

| Componente | Principais props | Para que serve |
| --- | --- | --- |
| `Button` | `as`, `variante`, `tamanho` | Botão do design system; `as={Link}` vira link com o mesmo visual. |
| `Card` | `className`, `children` | Superfície padrão (branco/slate-900) com borda e sombra. |
| `Badge` | `cor` (`indigo`, `violet`, `slate`, `sucesso`) | Etiquetas pequenas e contadores. |
| `Input` | atributos nativos de `<input>` | Campo de texto com foco e dark mode. |
| `Alert` | `tipo`, `titulo`, `mensagem`, `acao` | Mensagem de erro/aviso/info com ação embutida. |
| `Skeleton` | `className` | Bloco pulsante que ocupa o lugar do conteúdo. |
| `Spinner` | `rotulo`, `className` | Indicador de carregamento com texto acessível. |
| `EmptyState` | `titulo`, `descricao`, `acao` | Estado vazio com CTA. |
| `PokemonCard` | `pokemon` | Card com sprite, número, tipos e botão de favoritar. |
| `PokemonGrid` | `pokemons`, `carregando`, `quantidadeEsqueleto` | Grade responsiva com skeletons. |
| `TypeBadge` | `tipo` | Selo colorido do tipo, com nome em português. |
| `StatBar` | `nome`, `valor`, `max` | Barra animada de estatística base. |

---

## Como rodar localmente

**Pré-requisitos:** Node.js 18 ou superior e npm.

```bash
# 1. Clone o repositório
git clone https://github.com/Luccaszzin/projeto-final-pokedex.git
cd projeto-final-pokedex

# 2. Instale as dependências
npm install

# 3. Rode em modo de desenvolvimento (http://localhost:5173)
npm run dev

# 4. Gere o build de produção (saída em dist/)
npm run build

# 5. Sirva o build localmente para conferir o resultado final
npm run preview

# 6. Rode o lint
npm run lint
```

O app não precisa de chave de API nem de `.env`: a PokeAPI é pública. A única variável opcional é `VITE_BASE_PATH`, usada no build para publicar em subpasta.

---

## Deploy

O projeto está publicado na **Vercel** em **https://projeto-final-pokedex-tawny.vercel.app/** e espelhado no **GitHub Pages** em https://luccaszzin.github.io/projeto-final-pokedex/.

Na Vercel a configuração é a padrão do Vite: `npm run build` gera `dist/` e o site vive na raiz do domínio, então o `base` do Vite fica `/` e nenhuma variável de ambiente é necessária.

No Pages o site fica dentro de uma subpasta (`/projeto-final-pokedex/`), então é ali que o `VITE_BASE_PATH` entra:

```bash
VITE_BASE_PATH=/projeto-final-pokedex/ npm run build
```

O script `npm run deploy` (opcional) publica a pasta `dist/` na branch `gh-pages` com o `gh-pages`. O `basename` do `BrowserRouter` vem de `import.meta.env.BASE_URL`, então o mesmo código roda nos dois provedores — na raiz ou em subpasta — sem alterar uma linha de componente.

### Publicar novamente

```bash
npm install -g vercel     # uma única vez
vercel login              # uma única vez, autentica no navegador
vercel --prod             # publica a pasta atual em produção
```

`vercel` sem `--prod` gera um *preview* com URL temporária: o endereço oficial só muda com `--prod`. Para conferir o que está no ar, `vercel ls`; para voltar ao deploy anterior, `vercel rollback`.

### SPA fallback

Uma SPA com `BrowserRouter` tem URLs de verdade (`/pokemon/25`), mas o servidor não tem esses arquivos. Sem fallback, abrir **https://luccaszzin.github.io/projeto-final-pokedex/pokemon/25** direto (colar o link no WhatsApp, atualizar a página com F5) devolve **404** — o servidor procura um arquivo `pokemon/25/index.html` que não existe.

A correção é mandar qualquer rota desconhecida para o `index.html` e deixar o React Router resolver:

- **Netlify** — `public/_redirects` (copiado para `dist/` no build):

  ```txt
  /*  /index.html  200
  ```

- **Vercel** — `vercel.json` na raiz:

  ```json
  { "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }] }
  ```

- **GitHub Pages** — não lê `_redirects` nem `vercel.json`. Por isso o deploy publica na branch `gh-pages` um `404.html` idêntico ao `index.html`: o Pages responde 404 para uma rota desconhecida, serve esse arquivo, o app carrega e o React Router resolve o caminho. É o mesmo efeito do rewrite, com uma diferença que vale registrar: na Vercel `/pokemon/25` responde **200**; no Pages responde **404 com o app renderizado**. A tela funciona igual, mas o status HTTP só é cosmético na Vercel. A alternativa radical seria `HashRouter`, que troca URLs bonitas por `/#/pokemon/25`.

---

## Parte 4 – Para Pensar (Entregável 7)

> **Qual a importância de separar as páginas (pages) dos componentes reutilizáveis (components) e da lógica de API (services) em um projeto React que está crescendo?**

Quando o projeto tinha três telas, eu conseguia segurar tudo na cabeça: sabia de cor que o `fetch` do Pikachu estava dentro do componente da listagem e que o botão de favoritar era um `<button>` desenhado na mão em cada lugar. O problema não aparece no começo — aparece quando eu preciso mudar *uma* coisa e descubro que ela está copiada em cinco arquivos. Separar `pages` de `components` resolve isso pelo motivo mais simples possível: uma página é uma composição, não um desenho. `Pokedex.jsx` decide qual página da API buscar, qual filtro está ativo e o que mostrar quando dá erro; `PokemonCard` só sabe desenhar um Pokémon. Quando mudei o card para incluir o botão de coração, eu mexi em um arquivo e a mudança apareceu na home, na listagem e nos favoritos ao mesmo tempo — porque os três usam o mesmo componente.

A camada de `services` é a que eu mais subestimei. No começo parecia burocracia criar um arquivo só para chamar `fetch`, mas o `api.js` virou o lugar onde eu resolvi os problemas de verdade: conferir `response.ok` antes de ler o JSON, traduzir 404 em `NotFoundError` para a página de detalhes tratar de um jeito diferente de um erro de rede, e cancelar requisições com `AbortController` quando o usuário troca de página ou digita outra busca. Se eu tivesse espalhado isso pelas páginas, cada tela teria uma versão levemente diferente da mesma lógica — e o bug de "resposta antiga sobrescreve a busca nova" apareceria em três lugares em vez de um.

Tem também uma consequência prática de organização mental. Com as pastas separadas, eu sei onde procurar: se o texto de um botão está errado, é `components/`; se a lista não carrega, é `pages/` ou `services/`; se o tema não persiste, é `contexts/`. Isso encurta muito o ciclo de "o que eu quebrei?" — e num projeto que está crescendo, o custo maior nem é escrever código, é descobrir onde ele está. A estrutura de pastas é documentação executável: ela conta a arquitetura antes de qualquer explicação.

Por último, separar deixa o projeto testável e substituível por partes. Como `api.js` não importa nada de React, eu consigo chamá-lo de um script Node puro para conferir se a PokeAPI responde como espero. Como `components/ui` não conhece a API, eu consigo reaproveitar `Button`, `Card` e `Alert` em qualquer tela nova sem arrastar dependência de dados junto. É a diferença entre um projeto que aceita a próxima feature e um que precisa ser refeito para recebê-la.

---

## Parte 4 – Para Pensar (Entregável 8)

> **Qual o impacto de ter um projeto documentado e publicado no seu portfólio como desenvolvedor? Por que o README é a primeira coisa que um recrutador lê?**

Um projeto que só existe no meu computador não prova nada para ninguém. Quando eu mando um link e a pessoa abre a Pokédex no celular dela, em cinco segundos ela vê a lista carregando, toca em um Pokémon e confirma que funciona — isso é prova de execução, e vale mais do que qualquer parágrafo dizendo "sei React". O deploy é o que transforma código em evidência: ele mostra que eu sei fechar o ciclo inteiro, do `npm install` ao build de produção passando por caminhos de asset, `base` do Vite e fallback de SPA. Muita gente sabe escrever componente e trava no deploy; publicar mostra que eu não travei.

O README é a "landing page" do repositório porque é o único arquivo que a pessoa lê antes de decidir se vale a pena olhar o código. Recrutador e avaliador têm dezenas de repositórios para ver e uns cinco segundos para decidir se aquele merece mais tempo. Se a primeira tela é um paredão de texto sem título, sem print e sem link funcionando, o projeto é descartado mesmo sendo bom. Por isso coloquei o deploy no topo, os prints logo abaixo e a explicação das decisões técnicas depois: quem só quer ver funcionando, vê; quem quer avaliar profundidade, desce.

Documentar também é a parte que expõe a comunicação escrita — e comunicação é metade do trabalho de quem desenvolve. Explicar por que usei `AbortController`, o que é o problema do flash de tema no primeiro paint ou por que o deploy de SPA precisa de `_redirects` obriga a organizar o raciocínio e a escrever para quem não estava na minha cabeça. É a mesma habilidade de escrever uma descrição de PR, um ticket ou uma mensagem para o time. E os prints do mobile provam uma coisa que o código sozinho não prova: que a interface foi pensada para telas pequenas, com menu hamburguer funcionando e nada estourando a largura.

Se eu fosse refazer, mudaria algumas coisas. Começaria o README no primeiro dia, escrevendo cada decisão enquanto ela estava fresca, em vez de reconstruir tudo no final — perdi detalhes de por que tinha escolhido certo formato de resposta na API. Também teria tirado os prints assim que cada tela ficou pronta, porque voltar depois para montar cenário, tema escuro e viewport mobile dá mais trabalho do que parece. E teria cuidado melhor da primeira versão do texto: a minha primeira tentativa de README era uma lista de tecnologias sem contexto, e uma documentação mal feita desperdiça um bom projeto — o avaliador não vê o esforço que ficou no código se a porta de entrada não explica o que tem lá dentro.

---

## Desafios e aprendizados

- **404 do SPA no deploy.** Abrir `/pokemon/25` direto no GitHub Pages retornava 404, mesmo com o app funcionando quando se navegava pelo menu. Entendi que o servidor estático não conhece rotas do cliente e que a solução é o fallback: `public/_redirects` no Netlify, `vercel.json` na Vercel e `basename` correto no `BrowserRouter`.
- **Tema piscando no primeiro paint.** A classe `dark` era aplicada só depois que o React montava, então a tela aparecia branca por um instante antes de escurecer. Resolvi com um script minúsculo no `index.html` que lê o `localStorage` e aplica a classe antes de qualquer CSS pintar.
- **Resposta antiga sobrescrevendo busca nova.** Ao digitar rápido, uma requisição lenta chegava depois da mais recente e a lista mostrava o resultado errado. A correção foi debounce de 400 ms na busca + `AbortController` cancelando a requisição anterior a cada mudança.
- **Muitas requisições para montar a grade.** A listagem da PokeAPI traz só nome e URL; tipos e imagem exigem o detalhe de cada Pokémon. Buscar 24 detalhes em paralelo com `Promise.allSettled` deixou a página resiliente: se um detalhe falha, o card ainda aparece com o sprite em vez de derrubar a grade inteira.
- **Timeout silencioso.** Sem limite de tempo, uma conexão ruim deixava o skeleton girando para sempre. O `fetch` agora é abortado depois de 12 segundos e vira um `TimeoutError` com mensagem clara e botão de tentar de novo.
- **Filtro de tipo e busca ao mesmo tempo.** Filtrar por tipo direto na API ignora o texto digitado, e filtrar no cliente ignora a paginação. Resolvi com uma função `carregarPagina` que decide a estratégia (API paginada, índice de nomes ou lista por tipo) e sempre devolve a mesma forma de dados para o hook.

---

## Checklist das entregas

**Entregável 7 — Entrega parcial (arquitetura, rotas, estado e API)**

- [x] Projeto criado do zero (sem `npm create vite`), com React 18.3.1, Vite 5.4.21 e Tailwind 3.4.19 nas versões da disciplina.
- [x] Estrutura de pastas com `components/layout`, `components/ui`, `components/pokemon`, `pages`, `services`, `contexts`, `hooks` e `utils`.
- [x] `react-router-dom` 6.30.6 com `Layout` + `<Outlet />` e 6 rotas: `/`, `/pokedex`, `/pokemon/:id`, `/favoritos`, `/sobre` e `*` (404).
- [x] `NavLink` com estado ativo (`aria-current`) e menu hamburguer no mobile.
- [x] `ThemeContext` com `tema`, `alternarTema()`, persistência em `localStorage` (`trilha-react:tema`) e `darkMode: 'class'`.
- [x] Tema inicial respeitando `prefers-color-scheme` e `color-scheme` aplicado no `<html>`.
- [x] `FavoritosContext` com `alternarFavorito(id)`, `ehFavorito(id)`, `limparFavoritos()` e persistência (`trilha-react:favoritos`).
- [x] Hooks `useTheme` e `useFavoritos` lançando erro claro quando usados fora do provider.
- [x] `services/api.js` com `fetchPokemons`, `fetchPokemon`, `fetchTipos`, checagem de `response.ok`, `NotFoundError`, `HttpError`, timeout e `AbortController`.
- [x] Pokédex com 24 por página, paginação, busca com debounce de 400 ms e filtro por tipo.
- [x] Loading com `Skeleton`, erro com `Alert` + "Tentar novamente" e empty state com "Limpar filtros".
- [x] Página de detalhes com `useParams`, imagem oficial, tipos, altura/peso, habilidades, 6 stats em `StatBar`, favoritar, anterior/próximo e voltar.
- [x] Favoritos carregando os detalhes por id, com empty state e CTA para a Pokédex.
- [x] Home com hero em gradiente, busca rápida que navega para `/pokedex?busca=...` e 6 destaques.
- [x] Responsivo mobile-first: grids 1 → 2 → 3 → 4, imagens com `loading="lazy"` e tipografia fluida.
- [x] Acessibilidade: `aria-label` em botões de ícone, `aria-pressed`, foco visível e contraste no dark mode.

**Entregável 8 — Entrega final (build, deploy e documentação)**

- [x] Build de produção funcionando com `npm run build` (saída em `dist/`).
- [x] `base` configurável por `VITE_BASE_PATH` para publicar em subpasta.
- [x] Deploy público na Vercel: https://projeto-final-pokedex-tawny.vercel.app/
- [x] Espelho no GitHub Pages: https://luccaszzin.github.io/projeto-final-pokedex/
- [x] Fallback de SPA com `public/_redirects` e `vercel.json`.
- [x] README de portfólio com as 14 seções, badges, sumário e tabela de componentes.
- [x] Prints de tela de desktop e mobile documentados em `docs/screenshots/`.
- [x] As duas reflexões da Parte 4 escritas na íntegra (Entregáveis 7 e 8).
- [x] Desafios e aprendizados com problemas reais e como foram resolvidos.
- [x] Checklist das entregas e seção "Trilha de entregáveis".
- [x] `LICENSE` MIT, `.gitignore` completo e `eslint.config.js` (flat config) configurado.

---

## Licença

Distribuído sob a licença **MIT**. Veja [LICENSE](./LICENSE) para o texto completo.

**Autor:** Lucas ([Luccaszzin](https://github.com/Luccaszzin)) · 2026

Os dados e sprites são fornecidos pela [PokeAPI](https://pokeapi.co/); Pokémon é uma marca da Nintendo, Creatures Inc. e GAME FREAK inc. Este é um projeto de estudo, sem fins comerciais.

---

## Trilha de entregáveis

| Entregável | Repositório |
| --- | --- |
| 01 · Fundamentos de React | https://github.com/Luccaszzin/entregavel-01-fundamentos-react |
| 02 · Design System com Tailwind | https://github.com/Luccaszzin/entregavel-02-design-system-tailwind |
| 03 · Interatividade e useState | https://github.com/Luccaszzin/entregavel-03-interatividade-usestate |
| 04 · Lifting State Up e useEffect | https://github.com/Luccaszzin/entregavel-04-lifting-state-useeffect |
| 05 · React Router e SPA | https://github.com/Luccaszzin/entregavel-05-react-router-spa |
| 06 · Consumo de API Pública | https://github.com/Luccaszzin/entregavel-06-consumo-api-publica |
| 07 e 08 · Projeto Final | https://github.com/Luccaszzin/projeto-final-pokedex |
