# Nuxtify Starter

The official starter template and preferred starting point for [`@nuxtify/cms`](https://github.com/nuxtify-dev/cms)—a maintainable [Nuxt](https://nuxt.com/) and [Vuetify](https://vuetifyjs.com/) website foundation built for humans and AI coding agents. Pre-configured and ready to deploy to **Cloudflare Workers**, while remaining a standard Nuxt project you can deploy anywhere.

[![Made with Nuxtify CMS](https://img.shields.io/badge/Made%20with-Nuxtify%20CMS-00DC82?labelColor=020420)](https://nuxtify.dev)
[![📖 Docs](https://img.shields.io/badge/%F0%9F%93%96_Docs-nuxtify.dev-00DC82?labelColor=020420)](https://nuxtify.dev/docs)
[![License](https://img.shields.io/github/license/nuxtify-dev/starter?style=flat&colorA=020420&colorB=00DC82)](https://github.com/nuxtify-dev/starter/blob/main/LICENSE)

## ✨ What's Included

- **CMS, Content & SEO:** Pre-wired [`@nuxtify/cms`](https://github.com/nuxtify-dev/cms), [Nuxt Content (v3)](https://content.nuxt.com/) with typed collections (`pages`, `articles`, `topics`, `contributors`, `docs`), and [Nuxt SEO](https://nuxtseo.com/)
- **Established Design System:** Centralized [Vuetify 3](https://vuetifyjs.com/) theme colors, component defaults, and Markdown-registered components in `vuetify.config.ts`
- **AI-Ready by Default:** Pre-installed [`AGENTS.md`](./AGENTS.md) encoding Nuxtify's progressive-upgrading rules, plus [`nuxt-ai-ready`](https://nuxtseo.com/ai-ready) for `/llms.txt` generation
- **Quality & Tooling:** ESLint + `mdclint`, TypeScript (`nuxt typecheck`), `@nuxt/a11y`, `@nuxt/hints`, and Nitro redirects in `redirects.config.ts`
- **Edge-Ready Deployment:** Pre-configured for Cloudflare Workers and [NuxtHub](https://hub.nuxt.com/) D1 (SQLite), or switch to any [Nuxt-supported host](https://nuxt.com/deploy)

## 🚀 Quick Start

Click **"Use this template"** on [`nuxtify-dev/starter`](https://github.com/nuxtify-dev/starter) or scaffold locally with `giget`:

```bash
npx giget@latest gh:nuxtify-dev/starter my-site
cd my-site
npm install
```

Run the development server and verification checks:

```bash
# Start the local dev server at http://localhost:3000
npm run dev

# Auto-fix ESLint/Markdown issues and run typecheck
npm run check

# Build for production
npm run build

# Pre-render static routes
npm run generate
```

## 🤖 Build with an AI Agent

This starter ships with [`AGENTS.md`](./AGENTS.md) at the project root pointing to [`https://nuxtify.dev/llms.txt`](https://nuxtify.dev/llms.txt) so Claude Code, Antigravity, Codex, and other coding agents work within Nuxtify's constraints instead of creating unnecessary layout boilerplate.

> **Using Claude Code?** Reference `AGENTS.md` from a root `CLAUDE.md` file with `@AGENTS.md`.

Paste a brief like this into your coding agent after cloning:

```text
Customize this Nuxtify CMS starter for my project. Follow AGENTS.md and read https://nuxtify.dev/llms.txt when checking module options or page block props.

Project brief:
- Brand name: [Acme Studio]
- Site URL: [https://example.com]
- Tagline: [One-sentence description of what you offer and who it is for]
- Brand colors: primary [#0F172A], secondary [#10B981]
- Pages to create: [Home (/), About (/about), Services (/services), Contact (/contact)]
- Collections: [Keep articles/docs enabled or disable unused collections in nuxt.config.ts]

Update app/app.config.ts, vuetify.config.ts, nuxt.config.ts, and content/, then run `npm run check` and verify the dev server renders cleanly.
```

Read the full [Build with AI Guide](https://nuxtify.dev/docs/getting-started/build-with-ai) for more patterns and troubleshooting tips.

## 📁 Key Files

| File | Purpose |
| --- | --- |
| `app/app.config.ts` | Runtime branding, logos, announcement bar, header menus, and footer links (`nuxtify`) |
| `vuetify.config.ts` | Centralized Vuetify theme colors, global component defaults, and MDC-registered components |
| `nuxt.config.ts` | Site metadata (`site`), build-time `nuxtifyCms` options (`enabled`, `routePrefix`), Nitro, and NuxtHub config |
| `content.config.ts` | Nuxt Content v3 collections wired to `@nuxtify/cms/content` schemas |
| `content/index.md` | Home page authored in Markdown with pre-built page blocks |
| `redirects.config.ts` | Nitro `routeRules` redirects |
| `AGENTS.md` | Project instructions keeping AI coding agents aligned with Nuxtify conventions |

## 🌐 Deployment

`nuxt.config.ts` is pre-configured for **Cloudflare Workers** (`cloudflare_module`) and **NuxtHub D1 (SQLite)**. Before deploying to Cloudflare, configure these environment variables:

- `NAME` — Cloudflare Worker name (`nitro.cloudflare.wrangler.name`)
- `DATABASE_ID` — Cloudflare D1 database ID (`hub.db.connection.databaseId`)

Because this is a standard Nuxt project, you can deploy to any Node.js, static, or edge provider by updating the `nitro` and `hub` blocks in `nuxt.config.ts`. See the [Deployment Guide](https://nuxtify.dev/docs/guides/production/deployment) for details.

## 📚 Learn More

- [Why Nuxtify?](https://nuxtify.dev/why-nuxtify) — Generating code is cheap; maintaining it isn't
- [Documentation](https://nuxtify.dev/docs) — Configuration, collections, and API references
- [Authoring & Page Blocks](https://nuxtify.dev/docs/guides/content/authoring-and-page-blocks) — Composing pages in Markdown
- [Overriding Defaults](https://nuxtify.dev/docs/guides/customization/overriding-defaults) — Single-file progressive upgrading
- [`nuxtify.dev` Source](https://github.com/nuxtify-dev/nuxtify.dev) — Live production reference built with `@nuxtify/cms`

## ⚖️ License

[MIT](https://github.com/nuxtify-dev/starter/blob/main/LICENSE)
