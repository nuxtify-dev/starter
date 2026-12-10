# Project Agent Instructions (`@nuxtify/cms`)

This website is built with **Nuxt 4**, **Vuetify 3**, **Nuxt Content v3**, and **`@nuxtify/cms`**.

Canonical framework docs: `https://nuxtify.dev/llms.txt`

## Core Architecture & Required Files

- `nuxt.config.ts` — Registers `'@nuxt/content'` and `'@nuxtify/cms'` in `modules`, sets `site` (`url`, `name`, `description`), and holds **build-time** `nuxtifyCms` options (`content.<collection>.enabled`, `content.<collection>.routePrefix`). Pre-configured for Cloudflare Workers + NuxtHub D1 (`NAME`, `DATABASE_ID`) and adjustable for any Nuxt-supported host.
- `content.config.ts` — Defines Nuxt Content v3 collections (`pages`, `articles`, `topics`, `contributors`, `docs`, `notes`) importing Zod schemas from `@nuxtify/cms/content`. Any custom collection must merge `createSeoSchema('<collectionName>')`.
- `app/app.config.ts` — Holds **runtime** branding, logos, navigation menus (`primary`, `secondary`, `altPrimary`, `altSecondary`), announcement bar, credits, and contact emails under the `nuxtify` key.
- `vuetify.config.ts` — Centralizes Vuetify theme colors, global component `defaults`, and MDC-used `components` (e.g., `['VBtn', 'VAlert']`) via `defineVuetifyConfiguration`.
- `content/index.md` — Home page (`pages` collection).

## Progressive Upgrading (Override, Don't Duplicate)

- **Do not scaffold custom layouts, headers, footers, or SEO plumbing** unless explicitly requested. Rely on `@nuxtify/pages` and `@nuxtify/cms` defaults so the site stays upgradeable via `npm update`.
- When customization _is_ needed, override a single file by matching its name:
  - Components: `app/components/<ComponentName>.vue` (e.g., `FooterCustom.vue`, `AppHeader.vue`, `ArticleCard.vue`)
  - Layouts: `app/layouts/default.vue`
  - Pages: `app/pages/<route>.vue` (replaces a built-in route or adds a custom route alongside `/:slug?`)
  - Composables / utilities: `app/composables/` or `app/utils/` with the same exported name
- Prefer extension hooks (`FooterCustom.vue`, `ContributorCustomContent.vue`) before replacing whole parent templates.

## Content, MDC, and UI Conventions

- Author standard pages in `content/*.md` and use built-in MDC blocks (`::PageHero`, `::PageSection`, `::PageGrid`, `::PageCard`, `::PageBanner`, `::PageSplitList`, `::PageFaq`, `::PageCta`). Remember to increase colon depth when nesting blocks (`::::PageSection` -> `:::PageGrid` -> `::PageCard`).
- Respect collection Zod schemas from `@nuxtify/cms/content`:
  - `pages`: `publishedAt` is required; set `showTitle: false` on landing pages that render `::PageHero`.
  - `articles` and `notes`: `publishedAt` and `author` (matching a slug in `content/contributors/`) are required.
  - `contributors`: `name` is required.
  - Set `draft: true` for unpublished drafts (excluded automatically in production queries and `sitemap.xml`).
- Always query content collections with `usePublicCollection('<collection>')` rather than raw `queryCollection()` so production draft and scheduled-post filtering stays intact.
- Use Vuetify components, utility classes, MDI icons (`mdi-*`), and `vuetify.config.ts` defaults rather than custom CSS. Write Vue SFCs with `<script setup lang="ts">`.
- Put `content.<collection>.enabled` and `content.<collection>.routePrefix` overrides in `nuxt.config.ts` (never `app/app.config.ts`).

## Verification Commands

Before finishing changes, run:

- `npm run check` — Auto-fixes ESLint/Markdown style issues and runs `nuxt typecheck`.
- `npm run dev` — Start the dev server and verify changed routes render without Vue/Vuetify console errors.
