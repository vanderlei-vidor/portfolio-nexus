# ADR 0006: Topologia Dual-Deploy (Vercel Canônico + GitHub Pages em Subpath)

- **Status:** Aceito
- **Data:** 2026-12-30
- **Decisores:** Vanderlei Vidor

## 1. Contexto
O **Portfolio Nexus** (repositório GitHub `vanderlei-vidor/portfolio-aaa`) utiliza exportação estática integral do Next.js (`output: "export"`) e é publicado simultaneamente em dois ambientes ativos:
1. **Vercel (`https://portfolio-nexus-six.vercel.app/`):** servido na raiz (`/`), configurado como origem canônica (`robots.txt`, `sitemap.xml`, `canonical`, Open Graph) e com `@vercel/analytics` e `@vercel/speed-insights`.
2. **GitHub Pages (`/portfolio-aaa/`):** publicado pelo workflow [`.github/workflows/ci.yml`](../../.github/workflows/ci.yml) após aprovação de `lint`, `tsc --noEmit`, Vitest e Playwright E2E sobre o artefato estático `out/`.

Sem documentar essa topologia, melhorias de performance, segurança ou limpeza de assets podem funcionar em um host e quebrar links, fontes, imagens ou PDFs no outro (por exemplo, caminhos absolutos sem `basePath` ou expectativas incorretas sobre headers HTTP).

## 2. Decisão
Manter a exportação estática **dual-deploy** com separação explícita de responsabilidades:
- **Origem canônica / SEO / RUM:** Vercel (`/`), onde serão versionados os headers HTTP de segurança (`vercel.json` na Trilha 4).
- **Espelho de CI/CD e validação em subpath:** GitHub Pages (`/portfolio-aaa/`), construído com `GITHUB_PAGES=true`, `NEXT_PUBLIC_BASE_PATH=/portfolio-aaa` e arquivo `out/.nojekyll`.
- **Portabilidade obrigatória de assets:** todo caminho local em `public/` deve passar por `withBasePath(...)` (`shared/lib/public-path.ts`), evitando 404 sob `/portfolio-aaa`.
- **Nomenclatura do repositório:** manter o slug `vanderlei-vidor/portfolio-aaa` por estabilidade de links externos, histórico de Actions e deploy do GitHub Pages; documentar explicitamente a relação com o nome do produto (**Portfolio Nexus**) no `README.md`.
- **Gate anti-regressão obrigatório:** toda mudança estrutural valida tanto o build raiz quanto o build com subpath `/portfolio-aaa` antes da publicação.

## 3. Consequências

### Positivas
- **Resiliência e transparência:** pipeline público no GitHub Actions testa o export estático em subpath real (incluindo Chromium, Firefox, WebKit e Mobile Safari) antes do deploy.
- **Zero infraestrutura dinâmica:** ambos os hosts servem HTML/JS/CSS/ativos estáticos gerados no mesmo build (`output: "export"`).
- **Validação de portabilidade:** forçar compatibilidade com `basePath` impede acoplamento rígido ao domínio raiz.

### Negativas / Trade-offs
- **Diferença de capacidades entre hosts:** o **GitHub Pages não permite customização de headers HTTP de resposta** (ex.: CSP, `Permissions-Policy`, `X-Frame-Options`). Essas proteções se aplicam apenas na origem canônica (**Vercel**).
- **Endpoints específicos da Vercel:** em execução local (`scripts/serve-static.mjs`) e no GitHub Pages, chamadas a `/_vercel/*` (Analytics/Speed Insights) não existem e devem continuar não bloqueantes.
- **Custo adicional de validação:** alterações relevantes exigem conferência dupla (raiz e subpath `/portfolio-aaa`).
