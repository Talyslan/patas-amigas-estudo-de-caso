# Patas Amigas — Estudo de Caso

Landing page editorial para adoção responsável de cães, inspirada no site da ONG Patas Amigas. Projeto de estudo construído com Next.js 16 (App Router), React 19, TypeScript strict, Tailwind CSS v4, Motion, Swiper, Lenis e Zustand.

> **Projeto de estudo — não é real.** Estudo de caso inspirado em https://www.patasamigas.org.br/.

## Visão geral

- **Home** (`/`) com hero, estatísticas animadas, galeria de cães em carrossel, apresentação da ONG, etapas de adoção, faixa de declaração e CTA final.
- **Cães** (`/caes`) com banner, busca por nome/raça, filtros por porte, energia e sexo, favoritos, paginação e URLs canônicas.
- **Detalhe do cão** (`/caes/[slug]`) com galeria de fotos, fatos, badges de características, CTA de adoção via WhatsApp e carrossel de cães relacionados.
- **A ONG** (`/ong`) com história, números, compromissos e chamada para conhecer os cães.
- **Como adotar** (`/adocao`) com etapas, orientação responsável e CTA final.
- **Favoritos** persistidos em `localStorage` via Zustand, sem efeitos colaterais no SSR.
- **404s** com navegação de retorno e chrome consistente.
- **Runtime 100% offline**: fontes locais, imagens locais e nenhuma requisição externa até o usuário clicar em um CTA de WhatsApp.

## Stack

| Camada      | Tecnologia                                        |
| ----------- | ------------------------------------------------- |
| Framework   | Next.js 16 (App Router) + React 19                |
| Linguagem   | TypeScript strict                                 |
| Estilo      | Tailwind CSS v4 + tokens próprios                 |
| Componentes | shadcn/ui (primitivos em árvore) + Phosphor Icons |
| Animação    | Motion + Lenis                                    |
| Carrossel   | Swiper                                            |
| Estado      | Zustand (persistência de favoritos)               |
| Testes      | Vitest + React Testing Library + Playwright       |
| Qualidade   | ESLint 9 + Prettier                               |
| Ambiente    | Docker / Docker Compose (Node 24) + pnpm          |

## Arquitetura

O código é organizado em três camadas com regras verificadas pelo ESLint (gate que roda no `prebuild`):

- **L1 — Primitivos** (`src/components/ui/primitives/`): única camada autorizada a renderizar HTML nativo e carregar estilo/Tailwind. Expõe variantes e tamanhos como API.
- **L2 — Componentes secundários** (`src/components/ui/components/`): compõem apenas primitivos, sem HTML nativo, sem estilo e sem importar features.
- **L3 — Features** (`src/features/<nome>/`): compõem L1/L2, concentram estado, dados e fluxos do domínio.

Regras adicionais do projeto:

- Zero comentários no código: clareza via nomenclatura, tipos e extração de componentes.
- Proibição de `useEffect`/`useLayoutEffect` em `src/` — efeitos são resolvidos com callbacks refs, `useSyncExternalStore` e derivação de estado.
- Limites de complexidade e tamanho de arquivo como diretrizes de review.
- Dados falsos ficam nos módulos `data/` e são expostos por classes de serviço em `src/services/` com métodos assíncronos (`Promise<T>`) que simulam chamadas de API; componentes client recebem os dados via props dos Server Components.

### Serviços (mock de API)

- `SiteService`: metadados, marca, navegação, rodapé, contato, chrome compartilhado e dados de 404.
- `DogService`: catálogo, slugs, busca por slug, relacionados, copy/banner da listagem e dados das páginas de listagem/detalhe.
- `NgoService`, `AdoptionService` e `HomeService`: blocos de conteúdo e payloads agregados de cada página.
- `mockApiResponse` devolve uma cópia dos dados após um delay opcional configurável por `NEXT_PUBLIC_MOCK_API_DELAY_MS` (padrão `0`).

### Estrutura de pastas

```text
src/
├─ app/                    rotas, layouts, fontes locais, 404 e CSS global
├─ components/
│  └─ ui/
│     ├─ primitives/       L1 — HTML nativo, variantes e estilo
│     └─ components/       L2 — composição de primitivos
├─ config/                 contato e envs tipadas (pastas contact/ e env/)
├─ features/
│  ├─ home/                seções da landing page
│  ├─ dogs/                catálogo, filtros, paginação, favoritos e detalhe
│  ├─ ong/                 página da ONG
│  ├─ adoption/            página de adoção
│  └─ shell/               header, navegação, rodapé e localização
├─ lib/                    helpers puros (WhatsApp, contagem, fatos de cão)
├─ services/               classes de serviço com chamadas mock de API
├─ test-utils/             mocks e helpers compartilhados de teste
└─ types/                  tipos de domínio compartilhados
tests/e2e/                 suíte Playwright
public/images/             imagens locais e créditos
```

## Como rodar

O projeto usa containers como único ambiente de execução (dependências não são instaladas no host).

```bash
# sobe o servidor de desenvolvimento em http://localhost:3000
docker compose up -d web
```

Comandos avulsos:

```bash
docker compose run --rm web pnpm lint
docker compose run --rm web pnpm typecheck
docker compose run --rm web pnpm test
docker compose run --rm web pnpm exec playwright test
docker compose run --rm web pnpm verify
```

Se `Dockerfile`, `package.json` ou `.npmrc` mudarem, reconstrua a imagem:

```bash
docker compose build web
```

### Scripts

| Script                              | Descrição                                                                   |
| ----------------------------------- | --------------------------------------------------------------------------- |
| `pnpm dev`                          | Servidor de desenvolvimento                                                 |
| `pnpm build`                        | Build de produção com export estático em `out/` (executa `prebuild` = lint) |
| `pnpm start`                        | Serve o export estático de `out/` em `http://localhost:3000`                |
| `pnpm lint`                         | ESLint com gate de camadas                                                  |
| `pnpm typecheck`                    | Checagem de tipos (`tsc --noEmit`)                                          |
| `pnpm test`                         | Testes unitários com Vitest                                                 |
| `pnpm test:e2e`                     | Testes end-to-end com Playwright                                            |
| `pnpm format` / `pnpm format:check` | Formatação com Prettier                                                     |
| `pnpm verify`                       | `lint` + `typecheck` + `test` + build de produção                           |

## Deploy (GitHub Pages)

O site é um export estático (`output: "export"`) publicado no GitHub Pages pelo workflow [`.github/workflows/pages.yml`](.github/workflows/pages.yml):

- **Pull requests**: rodam lint, typecheck, testes unitários e build estático sem deploy.
- **Push em `main` / execução manual**: repetem a validação e publicam o conteúdo de `out/` via GitHub Pages Actions.
- O domínio customizado é declarado em `public/CNAME` e configurado nas GitHub Pages settings.

## Testes e qualidade

- **Unitários/componentes**: Vitest + React Testing Library, cobrindo primitivos, componentes secundários, features, dados, helpers, store de favoritos e páginas.
- **E2E/visual**: Playwright cobrindo navegação, header reativo, home, galeria, favoritos, listagem, busca, paginação, detalhe, ONG, adoção, rodapé, localização, acessibilidade, responsividade, movimento e scroll suave.
- **Offline**: a suíte verifica ausência de requisições externas antes de interações do usuário.
- **Acessibilidade**: hierarquia de headings, nomes acessíveis, foco, `aria-current`, `aria-live` e respeito a `prefers-reduced-motion`.

## Design e mídia

- Paleta editorial "Editorial de Abrigo" (`ink`, `cream`, `sand`, `clay`, `ochre`, `moss`) definida em `src/app/globals.css`.
- Tipografia local: Anton (display) e Manrope (corpo), licenças OFL em `src/app/fonts/`.
- Imagens WebP locais em `public/images/`, com autores, origens e licenças documentados em `public/images/CREDITS.md` (Pexels License).
- Ilustração de mapa em SVG inline local, sem iframe ou tiles externos.

## Licença e créditos

- Código sob licença MIT — veja [LICENSE](LICENSE).
- Imagens: créditos em [`public/images/CREDITS.md`](public/images/CREDITS.md).
- Projeto de estudo inspirado em [patasamigas.org.br](https://www.patasamigas.org.br/), sem vínculo com a ONG.
