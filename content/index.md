---
title: "Nuxtify Starter"
description: A maintainable Nuxt and Vuetify website foundation built with @nuxtify/cms, typed CMS collections, pre-built layouts and page blocks, and technical SEO.
showTitle: false
publishedAt: 2026-12-10T00:00:00Z
updatedAt: 2026-12-10T00:00:00Z
sitemap:
  lastmod: 2026-12-10T00:00:00Z
---

::PageHero
---
align: left
links:
  - text: Read the Docs
    href: https://nuxtify.dev/docs
    target: _blank
    rel: noopener noreferrer
    appendIcon: mdi-chevron-right
    size: x-large
  - text: Build with AI
    href: https://nuxtify.dev/docs/getting-started/build-with-ai
    target: _blank
    rel: noopener noreferrer
    variant: text
    appendIcon: mdi-chevron-right
    size: x-large
---
#title
Your [Nuxtify]{.text-secondary} Site Is Ready

#description
Replace this page in `content/index.md`—or open your coding agent (it'll read `AGENTS.md`) and just start building.
::

::::PageSection
---
title: Make It Yours
description: Start with clean defaults, customize a few local files, and keep layouts, content plumbing, and SEO upgradeable.
---
  :::PageGrid
    ::PageCard
    ---
    title: Branding & Navigation
    description: Update site name, logos, header menus, and footer links in `app/app.config.ts`, and set your production URL under `site` in `nuxt.config.ts`.
    link:
      prependIcon: mdi-compass-outline
    ---
    ::

    ::PageCard
    ---
    title: Theme & Design System
    description: Configure primary and secondary colors, global Vuetify component defaults, and Markdown-registered components in `vuetify.config.ts`.
    link:
      prependIcon: mdi-palette-outline
    ---
    ::

    ::PageCard
    ---
    title: Content & AI Workflow
    description: Author pages, articles, and docs in `content/` using pre-built page blocks—or hand off to your AI coding agent with `AGENTS.md` already configured.
    link:
      prependIcon: mdi-file-code-outline
    ---
    ::
  :::
::::

:::PageSection
---
title: Starter FAQ
---
  ::PageFaq
  ---
  questions:
    - question: How do I customize this site with an AI coding agent?
      answer: |
        This project already includes `AGENTS.md` at the repository root pointing to [`https://nuxtify.dev/llms.txt`](https://nuxtify.dev/llms.txt).

        Share your brand name, colors, and desired pages with Claude Code, Antigravity, Codex, or your preferred agent and ask it to update `app/app.config.ts`, `vuetify.config.ts`, `nuxt.config.ts`, and `content/`. See the [Build with AI Guide](https://nuxtify.dev/docs/getting-started/build-with-ai) for a copy-paste prompt and checklist.

    - question: How do I add pages, articles, or docs?
      answer: |
        Create Markdown files in `content/` for standard pages, `content/articles/` for blog posts (paired with a contributor file in `content/contributors/`), or `content/docs/` for documentation.

        To disable any collection you do not need, set `nuxtifyCms.content.<collection>.enabled: false` in `nuxt.config.ts` so its routes and sitemap entries are excluded automatically. Learn more in the [Collections Guide](https://nuxtify.dev/docs/guides/content/collections).

    - question: How do I customize the header, footer, or layout?
      answer: |
        Nuxtify follows **progressive upgrading**: rely on the built-in layouts and components until you outgrow them, then override a single file by matching its name in `app/components/` (such as `FooterCustom.vue` or `AppHeader.vue`) or `app/layouts/default.vue`.

        Everything you do not override stays upgradeable via `npm update`. See [Overriding Defaults](https://nuxtify.dev/docs/guides/customization/overriding-defaults).

    - question: How do I verify and deploy this site?
      answer: |
        Run `npm run check` to lint ESLint/Markdown and run `nuxt typecheck`, then run `npm run build` for production.

        `nuxt.config.ts` comes pre-configured for Cloudflare Workers (`NAME`) and NuxtHub D1 (`DATABASE_ID`), or adjust `nitro` to deploy to any Nuxt-supported host. See the [Deployment Guide](https://nuxtify.dev/docs/guides/production/deployment).
  ---
  ::
:::

::PageCta
---
title: Explore the Nuxtify Docs
description: Dive into pre-built page blocks, typed content collections, centralized theming, and progressive upgrading.
variant: tonal
links:
  - text: Documentation
    href: https://nuxtify.dev/docs
    target: _blank
    rel: noopener noreferrer
    appendIcon: mdi-arrow-right
    size: large
  - text: Why Nuxtify?
    href: https://nuxtify.dev/why-nuxtify
    target: _blank
    rel: noopener noreferrer
    variant: text
    appendIcon: mdi-chevron-right
    size: large
---
::
