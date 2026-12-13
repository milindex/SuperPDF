# SuperPDF Architecture

> Sections marked GENERATED are produced by `npm run docs:gen` from
> `src/registry/tools.ts` and `src/lib/sw-contract.ts`. Do not hand-edit them —
> edit the source and regenerate. Everything else in this file is
> hand-maintained and should stay short.

## 1. Summary

| Attribute | Value |
|---|---|
| Framework | Next.js (App Router), React, TypeScript, SCSS modules |
| Processing | Service Worker (pdf-lib) + client-direct (WASM/DOM tools) |
| Status | <!-- GENERATED:START:status -->
51
<!-- GENERATED:END:status --> |
| Public surface | Public Beta |
| Release | v3.0.4.20261112 |

## 2. Processing model

Two execution modes only. A tool is assigned one at spec time and does not
change modes without an ADR.

- **Service-Worker-routed**: pdf-lib–based tools. UI calls `sendToSw()` with a
  typed message (see `src/lib/sw-contract.ts`) → SW router
  (`sw-source/index.ts`) → processor (`sw-source/processors/*.ts`) → result.
- **Client-direct**: WASM/DOM-dependent tools (pdfjs render, OCR, docx/xlsx/pptx
  generation, html2pdf). Logic imported straight into `ToolPage.tsx`, no SW
  round-trip.

No third mode without an ADR in `docs/adr/`.

## 3. Presentation layer

- **Root layout** (`src/app/layout.tsx`) loads Instrument Sans, Instrument Serif
  and Geist Mono, applies the stored theme before first paint, and mounts the
  service-worker provider, scroll choreography, ruler, recent tracker, header
  and footer.
- **Design tokens** live in `src/app/globals.scss` (paper/ink, crimson `--app`,
  light/dark sets). Legacy `--color-*` aliases keep older tool modules working.
- **Home page**: numbered `Section` frames supply the sticky folio, rules and
  ticks; `Choreography` reveals content with an IntersectionObserver and
  respects `prefers-reduced-motion`. The hero pairs an asymmetric copy column
  with a `DocumentStack` plate; highlights are a ledger, not a card grid.
- **Scroll ruler** (`components/ScrollRuler`): desktop only (≥ 1024px). Hides
  the native scrollbar, reserves a 60px gutter, draws ticks at 1% of document
  height with labels every 5%, and tracks scroll with a live percentage and
  section markers. Click and keyboard scrolling are supported.
- **Tool shell** (`components/ToolLayout`): wraps `ToolModeScope` and
  `FilePreviewProvider`. The workspace becomes two columns while a file is
  present. `FilePreviewRail` lazily renders the first PDF page with pdf.js;
  `DragNDropRegion` accepts `file`/`fileCount` and collapses after selection.
  Every drag-and-drop tool page passes its current file state.
- **Tool guides** (`components/ToolGuide`): server-rendered content below each
  tool. Hand-written guides in `src/data/tool-guides.ts` cover the metadata
  cluster; other tools get a related-tools block. This keeps a tool page from
  being only an interactive control for search engines.
- **Contact email** (`components/EmailLink`): renders the address after mount so
  Cloudflare Email Obfuscation never rewrites it into a `/cdn-cgi/` link.
- **FAQ search** (`src/lib/faq-search.ts` + `app/faq/FaqBrowser.tsx`): wildcard
  (`*`, `?`) matching, edit-distance tolerance, ranked results and
  nearest-question suggestions.
- **Tools catalogue**: `ToolsFilter` renders the 51 registry tools and appends
  Workflow as a 52nd card; Workflow is a builder, not a registry tool.
- **Theme**: the header toggle writes `data-theme` and
  `localStorage["superpdf-theme"]`; the inline boot script applies the stored
  choice before first paint.
- **Analytics** (`src/lib/analytics`, `src/components/analytics`): anonymous,
  cookieless pageviews through a Cloudflare Pages proxy and the
  `superpdf-track`/`superpdf-analytics` Supabase functions. The footer preview
  and `/analytics` dashboard share one 30-second poll. See
  `docs/ANALYTICS.md`.

## 4. Tool registry

<!-- GENERATED:START:tool-table -->
| id | category | status | mode |
|---|---|---|---|
| merge-pdf | Organize | implemented | sw-routed |
| split-pdf | Organize | implemented | sw-routed |
| rotate-pdf | Organize | implemented | sw-routed |
| delete-pages | Organize | implemented | sw-routed |
| reorder-pages | Organize | implemented | sw-routed |
| extract-pages | Organize | implemented | sw-routed |
| organize-pages | Organize | implemented | sw-routed |
| add-page-numbers | Organize | implemented | sw-routed |
| flatten-pdf | Organize | implemented | sw-routed |
| sign-pdf | Edit | implemented | sw-routed |
| crop-pdf | Edit | implemented | sw-routed |
| redact-pdf | Edit | implemented | sw-routed |
| watermark-pdf | Edit | implemented | sw-routed |
| page-size | Edit | implemented | sw-routed |
| protect-pdf | Security | implemented | client-direct |
| unlock-pdf | Security | implemented | client-direct |
| remove-metadata | Security | implemented | sw-routed |
| edit-metadata | Security | implemented | sw-routed |
| text-to-pdf | Convert To PDF | implemented | sw-routed |
| csv-to-pdf | Convert To PDF | implemented | sw-routed |
| repair-pdf | Optimization | implemented | sw-routed |
| fill-forms | Create & Forms | implemented | sw-routed |
| pdf-to-text | Convert From PDF | implemented | client-direct |
| pdf-to-markdown | Convert From PDF | implemented | client-direct |
| pdf-to-jpg | Convert From PDF | implemented | client-direct |
| pdf-to-png | Convert From PDF | implemented | client-direct |
| extract-images | Convert From PDF | implemented | client-direct |
| pdf-to-word | Convert From PDF | implemented | client-direct |
| pdf-to-powerpoint | Convert From PDF | implemented | client-direct |
| pdf-to-excel | Convert From PDF | implemented | client-direct |
| pdf-to-svg | Convert From PDF | implemented | client-direct |
| pdf-to-html | Convert From PDF | implemented | client-direct |
| jpg-to-pdf | Convert To PDF | implemented | client-direct |
| png-to-pdf | Convert To PDF | implemented | client-direct |
| webp-to-pdf | Convert To PDF | implemented | client-direct |
| svg-to-pdf | Convert To PDF | implemented | client-direct |
| heic-to-pdf | Convert To PDF | implemented | client-direct |
| tiff-to-pdf | Convert To PDF | implemented | client-direct |
| excel-to-pdf | Convert To PDF | implemented | client-direct |
| word-to-pdf | Convert To PDF | implemented | client-direct |
| webpage-to-pdf | Convert To PDF | implemented | client-direct |
| compress-pdf | Optimization | implemented | client-direct |
| ocr-pdf | Optimization | implemented | client-direct |
| pdf-to-pdfa | Optimization | implemented | client-direct |
| scan-to-pdf | Create & Forms | implemented | client-direct |
| bmp-to-pdf | Convert To PDF | implemented | client-direct |
| html-to-pdf | Convert To PDF | implemented | client-direct |
| inspect-metadata | Security | implemented | client-direct |
| export-thumbnails | Extraction | implemented | client-direct |
| remove-restrictions | Security | implemented | client-direct |
| create-pdf | Create & Forms | implemented | client-direct |
<!-- GENERATED:END:tool-table -->

## 5. Per-tool spec format

Each tool gets a short spec (not a full product doc — see §8 for where
personas/SEO/monetization content lives instead). Template:

```markdown
### {Tool Name}
- **Mode:** SW-routed | client-direct
- **Input:** ...
- **Output:** ...
- **Algorithm:** 1–3 sentences, or link to logic.ts if self-explanatory
- **Known limitations:** anything lossy/destructive/partial — must also be
  surfaced in the UI, not just here
- **Edge cases handled:** bullet list
```

Keep each spec under ~15 lines. If you're writing more, it belongs in code
comments or a separate product doc, not here.

## 6. Directory structure

```
src/tools/{tool-id}/       logic.ts, ToolPage.tsx, __tests__/
src/components/            shell, Section, ScrollRuler, FilePreview, FAQ, tools UI
src/app/faq/               FAQ page + FaqBrowser search UI
src/lib/faq-search.ts      wildcard/fuzzy FAQ scoring and suggestions
src/app/globals.scss       design tokens, themes, choreography, ruler gutter
sw-source/                 index.ts (router), processors/*.ts
src/lib/sw-contract.ts     shared message types
src/registry/tools.ts      single source of truth for status/metadata
docs/adr/                  architecture decisions, append-only
```

## 7. Build & CI invariants

- `public/sw.js` is generated from `sw-source/` via `npm run build:sw`. CI
  fails if it's stale relative to source.
- Docs regenerate via `npm run docs:gen`. CI fails (`--check` mode) if
  generated sections don't match current source.
- Every SW-routed tool's `sendToSw()` calls are checked against router-handled
  types in CI (see `Agent.md` §5).

## 8. What's deliberately NOT in this doc

Personas, search intent, SEO strategy, and monetization details live in a
separate `docs/product/` doc, not here. This file is for anyone (human or
agent) implementing or debugging processing logic — keep it about how the
system works, not why it's marketed the way it is.

## 9. Current gaps

<!-- GENERATED:START:gaps -->
_(no known gaps)_
<!-- GENERATED:END:gaps -->

## 10. ADR index

See `docs/adr/`. Any change to the processing model, routing strategy, or
execution-mode assignment requires a new ADR here before implementation.
