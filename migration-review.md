# Migration Review Report

> Generated: 2026-02-21T10:34:25.889Z

---

## 1. Migration Statistics

| Metric | Value |
|---|---|
| Pages migrated | 33 |
| Posts migrated | 18 |
| Total content items | 51 |
| Images copied to /public | 831 |
| Path redirects (next.config.ts) | 32 |
| Query param redirects (proxy.ts) | 51 |
| Total redirects | 83 |

## 2. Route Verification

- Total build HTML files: 54
- Blog index page: Present
- Missing routes: 0

## 3. Broken Image Reference Report

- Total unique image references in content: 154
- Images present in /public: 154
- **Missing images: 0**
- Absolute WordPress URLs remaining: 0

## 4. Manual Review Queue

Total items needing manual review: **23**

### Contact Form 7 (22 occurrences)

These pages contain Contact Form 7 shortcodes that need to be rebuilt as React components.

| Page | Note |
|---|---|
| `3d-signage` | TODO: MANUAL REVIEW - Contact Form 7 shortcode: [contact-form-7 id="1eb72ed" tit |
| `about-us` | TODO: MANUAL REVIEW - Contact Form 7 shortcode: [contact-form-7 id="1eb72ed" tit |
| `carpentry` | TODO: MANUAL REVIEW - Contact Form 7 shortcode: [contact-form-7 id="1eb72ed" tit |
| `commercial-interior-contractor` | TODO: MANUAL REVIEW - Contact Form 7 shortcode: [contact-form-7 id="1eb72ed" tit |
| `contact-us` | TODO: MANUAL REVIEW - Contact Form 7 shortcode: [contact-form-7 id="1eb72ed" tit |
| `corporate-office-and-factory-signage` | TODO: MANUAL REVIEW - Contact Form 7 shortcode: [contact-form-7 id="1eb72ed" tit |
| `digital-printing` | TODO: MANUAL REVIEW - Contact Form 7 shortcode: [contact-form-7 id="1eb72ed" tit |
| `electrical-system-design-implementation` | TODO: MANUAL REVIEW - Contact Form 7 shortcode: [contact-form-7 id="1eb72ed" tit |
| `fire-fighting-design-and-execution` | TODO: MANUAL REVIEW - Contact Form 7 shortcode: [contact-form-7 id="1eb72ed" tit |
| `flex-and-vinyl-printing` | TODO: MANUAL REVIEW - Contact Form 7 shortcode: [contact-form-7 id="1eb72ed" tit |
| `glow-sign-board` | TODO: MANUAL REVIEW - Contact Form 7 shortcode: [contact-form-7 id="1eb72ed" tit |
| `home` | TODO: MANUAL REVIEW - Contact Form 7 shortcode: [contact-form-7 id="1eb72ed" tit |
| `hvac-design-and-installation` | TODO: MANUAL REVIEW - Contact Form 7 shortcode: [contact-form-7 id="1eb72ed" tit |
| `led-sign-boards` | TODO: MANUAL REVIEW - Contact Form 7 shortcode: [contact-form-7 id="1eb72ed" tit |
| `loose-furniture` | TODO: MANUAL REVIEW - Contact Form 7 shortcode: [contact-form-7 id="1eb72ed" tit |
| `mep-design-contracting` | TODO: MANUAL REVIEW - Contact Form 7 shortcode: [contact-form-7 id="1eb72ed" tit |
| `one-way-vision-printing` | TODO: MANUAL REVIEW - Contact Form 7 shortcode: [contact-form-7 id="1eb72ed" tit |
| `plumbing-design-and-contracting` | TODO: MANUAL REVIEW - Contact Form 7 shortcode: [contact-form-7 id="1eb72ed" tit |
| `print-branding` | TODO: MANUAL REVIEW - Contact Form 7 shortcode: [contact-form-7 id="1eb72ed" tit |
| `projects` | TODO: MANUAL REVIEW - Contact Form 7 shortcode: [contact-form-7 id="1eb72ed" tit |
| `stall-fabrication` | TODO: MANUAL REVIEW - Contact Form 7 shortcode: [contact-form-7 id="1eb72ed" tit |
| `turnkey-civil-interior-contractor` | TODO: MANUAL REVIEW - Contact Form 7 shortcode: [contact-form-7 id="1eb72ed" tit |

### Smart Slider (1 occurrences)

| Page | Note |
|---|---|
| `louis-philippe-retail-store-civil-interior-and-mep-execution` | TODO: MANUAL REVIEW - Smart Slider shortcode: [smartslider3 slider="2"] |

## 5. SEO Coverage

| SEO Field | Present | Missing | Coverage |
|---|---|---|---|
| Rank Math title | 37 | 14 | 73% |
| Rank Math description | 37 | 14 | 73% |
| FAQ structured data | 18 | 33 | 35% |
| Build `<title>` tags | 53 | 0 | 98% |

Pages/posts without Rank Math SEO title (using page title as fallback):

- `about-us`
- `aocc-trivandrum-civil-mep-renovation`
- `blogs`
- `contact-us`
- `custom-led-banners-reliance-trends`
- `lucknow-airport-duty-free-fitout`
- `lucknow-airport-t3-lounge-fitout-branding`
- `privacy-policy`
- `project-details`
- `projects`
- `services`
- `testimonials`
- `common-civil-construction-mistakes`
- `learn-how-energy-efficient-mep-systems-reduce-costs`

## 6. Redirect Coverage

- Path-based redirects: 32
- Query param redirects: 51
- Issues found: 0

## 7. Components to Build Manually

These components from the WordPress site need manual recreation:

1. **Navigation/Header/Footer** — Astra theme header/footer builder content does not migrate. Build as React components.
2. **Contact Forms** — Contact Form 7 instances (see Manual Review Queue above) need to be rebuilt using React Hook Form, Formspree, or similar.
3. **Smart Slider** — Slider images are migrated, but the slider UI must be rebuilt (Swiper, Embla Carousel, etc.).
4. **Blog Post Listing** — Pages with `<div class="posts-list">` placeholders need dynamic post rendering.
5. **Testimonial Carousels** — Testimonial content is extracted as HTML, but the carousel/slider behavior needs to be rebuilt.
6. **FAQ Accordion** — FAQ content is in `<details>/<summary>` HTML which works natively, but may need styling.
7. **Google Maps** — Map embeds stored as `<div class="google-map">` need a maps integration (Google Maps API or embed).
8. **Global Styles** — Astra/Breakdance CSS variables and layout styles need translation to Tailwind CSS config.

## 8. Deployment Checklist

- [ ] Set `NEXT_PUBLIC_SITE_URL` environment variable to production domain
- [ ] Verify all images load on production domain
- [ ] Test redirects: `/{post-slug}` → `/blog/{post-slug}`
- [ ] Test redirects: `/?p={id}` → correct slug
- [ ] Test redirects: `/blogs` → `/blog`
- [ ] Submit new sitemap to Google Search Console
- [ ] Monitor 404s in Google Search Console for 30 days
- [ ] Verify structured data (FAQ) with Google Rich Results Test
- [ ] Test OpenGraph previews on social media platforms
- [ ] Build and manually review Contact Form replacements
- [ ] Build navigation/header/footer components
- [ ] Apply Tailwind CSS styling to match original design
- [ ] Set up DNS to point to new hosting

## 9. Project File Inventory

### Application Code

| File | Purpose |
|---|---|
| `app/page.tsx` | Homepage route with SEO + FAQ JSON-LD |
| `app/blog/page.tsx` | Blog index with static metadata |
| `app/blog/[slug]/page.tsx` | Blog post route with dynamic SEO |
| `app/[...slug]/page.tsx` | Catch-all page route with dynamic SEO + FAQ JSON-LD |
| `app/layout.tsx` | Root layout |
| `app/globals.css` | Global styles |
| `lib/content.ts` | Server-safe content loader with React cache() |
| `lib/seo.ts` | SEO metadata builder with fallback chain |
| `lib/image-parser.ts` | Image URL extraction utilities |
| `types/content.ts` | TypeScript type definitions |
| `proxy.ts` | Next.js 16 proxy for ?p=ID redirects |
| `next.config.ts` | Next.js config with path redirects |

### Migration Scripts

| Script | Purpose |
|---|---|
| `scripts/normalize-content.ts` | Phase 2: DB → normalized JSON |
| `scripts/json-to-content.ts` | Phase 3: JSON → MDX conversion |
| `scripts/test-content-loader.ts` | Phase 4: Content loader tests |
| `scripts/migrate-images.ts` | Phase 6: Smart asset pipeline |
| `scripts/generate-redirects.ts` | Phase 7: Redirect map generator |
| `scripts/audit-migration.ts` | Phase 8: This audit script |

### Content & Data

| Path | Count |
|---|---|
| `content/raw/pages/*.json` | 33 files |
| `content/raw/posts/*.json` | 18 files |
| `content/pages/*.mdx` | 33 files |
| `content/posts/*.mdx` | 18 files |
| `public/wp-content/uploads/` | 831 files |
| `redirects.json` | Path-based redirect map |
| `query-redirects.json` | Query param redirect map |

## 10. Known Issues & Remaining TODOs

1. **22 Contact Form 7 instances** need manual rebuild as React components
2. **1 Smart Slider shortcode** — slider images migrated but UI needs rebuild
3. **No styling** — All pages render raw HTML. Tailwind CSS styling matching the original Breakdance/Astra design must be done manually
4. **No navigation** — Header/footer/nav from Astra theme not migrated. Must be built as React components
5. **14 pages/posts** missing Rank Math SEO title — using page title as fallback (functional but not optimized)
6. **14 pages/posts** missing Rank Math SEO description — using excerpt as fallback where available
7. **Blog listing placeholder** — Pages with `posts-list` div need dynamic post rendering component
8. **Author field** — All posts have author `"1"` (numeric ID, not name). Author display needs mapping or manual setup

---

## Summary

| Check | Status |
|---|---|
| Route coverage (51 content → routes) | PASS |
| Image references (154 refs) | PASS |
| Absolute URLs cleaned | PASS |
| No empty content | PASS |
| SEO titles in build | PASS |
| Redirect coverage | PASS |
| **Overall** | **ALL CHECKS PASS** |
