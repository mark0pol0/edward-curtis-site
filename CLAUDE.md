# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Edward Curtis Prints — a museum-style gallery and inquiry site for fine art prints by Edward S. Curtis, operated by Mountain Hawk Fine Prints. This is **not an e-commerce site** — there is no cart or checkout. Instead, product pages have an "Inquire About This Print" button that opens a mailto link to `curtisprints@comcast.net` with the print name pre-filled.

The site has 40 products across 4 print types (Goldtones, Platinumtones, Photogravures, Pigmented Ink), ~260 images across 40 subdirectories, and pages for Home, About, Collection, Gallery/Shop, News, and Contact.

## Commands

```bash
npm run dev        # Dev server at localhost:4321
npm run build      # Production build to dist/ (52 static pages, ~1s)
npm run preview    # Preview production build
```

## Design Philosophy — "The Wright Gallery"

The design is inspired by Frank Lloyd Wright, midcentury modern, and Craftsman aesthetics. The artwork must be the primary focus — the site should feel like a museum, not a store.

**Critical design rules:**
- **No orange anywhere. No pure white. No pure black.** All colors come from the palette in `src/styles/tokens.css`
- **Border radius: 0px everywhere** — sharp corners, Wright-inspired geometry
- **Never crop images with `object-fit: cover`** — always use `object-fit: contain`. The prints must display at their natural aspect ratio, never cut off
- **Backgrounds are dark** — most sections use Obsidian (#1a1a18), Carbon (#2c2b28), Charcoal Umber (#3b3835), or Warm Stone (#4a4541). Only About, Contact, News content, and the homepage Mission section use the light Museum Linen (#e8e0d4)
- **Aged Brass (#b08d57)** is the primary accent for links, CTAs, active states, and decorative rules
- Each print category has a subtle color marker: Goldtones (#c9a84c), Platinumtones (#9ca3a8), Photogravures (#a08468), Pigmented Ink (#7d8c72)

## Architecture

**Framework:** Astro 5 (static site generation, zero runtime JS by default). Client-side JS is only used for filtering, lightbox, scroll reveal, mobile nav, and filter bar collapse.

### Data Flow

Product data originates from `/Users/markcarlson/edward-curtis-data/` (scraped site data). It was copied into the project:
- `src/data/products.json` — 40 products with titles, prices, categories, quotes, images, and metadata (Region, Tribal Nation, Subject Matter)
- `src/data/helpers.ts` — typed Product interface and helper functions (getSlug, getLocalImage, getRelatedProducts, getCategoryColor, etc.)
- `public/images/products/` — 40 subdirectories with ~260 images total. Images are referenced by `image_files` paths in the JSON

**Product slugs** are derived from the original WordPress URLs (e.g., `the-vanishing-race-photogravures`). The same title can exist across categories, so slugs include the category.

### Key Patterns

- **Layouts:** Single `BaseLayout.astro` handles `<head>`, nav, footer, scroll-reveal observer
- **CSS:** Design tokens in `tokens.css`, imported by `global.css`. Component styles are scoped in each `.astro` file via `<style>` blocks
- **Typography:** Cormorant Garamond (headings), EB Garamond (Curtis quotes), Inter (body/UI)
- **Scroll reveal:** Elements with class `reveal` + optional `data-delay` attribute are animated by an IntersectionObserver in BaseLayout
- **Filtering (shop page):** Pure vanilla JS. Filter state stored in a `filters` object, applied by toggling `.is-hidden` on grid items. URL hash reflects active filters. The FilterBar component auto-collapses on scroll down
- **Inquiry flow:** Product detail pages link to `mailto:curtisprints@comcast.net?subject=Inquiry: {title} ({category})`. Phone: 720-331-7215

### Pages

| Route | Source | Notes |
|-------|--------|-------|
| `/` | `pages/index.astro` | Hero (Cañon de Chelly goldtone), category grid, featured work, craft, mission |
| `/shop/` | `pages/shop.astro` | All 40 products, collapsible filter bar, 3-column grid |
| `/prints/[slug]/` | `pages/prints/[slug].astro` | Product detail with lightbox, placard, inquiry button, related prints |
| `/collection/` | `pages/collection.astro` | 4 category bands with descriptions |
| `/about/` | `pages/about.astro` | Mountain Hawk story on Museum Linen |
| `/contact/` | `pages/contact.astro` | Form + contact info, accepts `?subject=` query param |
| `/news/` | `pages/news/index.astro` | Article list |
| `/news/[slug]/` | `pages/news/[slug].astro` | Individual posts (content is minimal — titles with brief descriptions) |

## Content & Copy

All copy and content should be preserved as-is from the original site. Paul (the owner) is very particular about the wording. When in doubt, keep existing text unchanged. The brand name is "Edward Curtis Prints" with subtitle "by Mountain Hawk" in the nav.

## Image Handling

Many products have **transparent PNG** images (especially Goldtones) that blend with dark backgrounds. Others are JPGs with white or light backgrounds. Always use `object-fit: contain` — never `cover` — to avoid cropping. The Goldtone "batwing" PNGs are the highest-quality framed product shots.
