# Migration Analysis — Impulse Branding Solutions

> Generated: 2026-02-19 | Phase 1: Data Discovery & Schema Detection

---

## 1. Source Data Overview

| Property | Value |
|----------|-------|
| **Site Name** | Impulse Branding Solutions |
| **Site URL** | `http://impulsebranding.in` |
| **Home URL** | `http://impulsebranding.in` |
| **Permalink Structure** | `/%category%/%postname%/` |
| **WordPress Root** | `/impulse` |
| **DB Export File** | `/dbgf6cwxheafga.json` (207 MB) |
| **DB Export Format** | PHPMyAdmin JSON (v5.2.2) |
| **Table Prefix** | `yjt_` |
| **Total Tables** | 44 |
| **Total Rows** | ~15,987 |

---

## 2. Database Table Inventory

### Core WordPress Tables
| Table | Rows | Migration Relevance |
|-------|-----:|---------------------|
| `yjt_posts` | 2,486 | **PRIMARY** — All content |
| `yjt_postmeta` | 5,830 | **PRIMARY** — Breakdance data, SEO, custom fields |
| `yjt_terms` | 9 | **PRIMARY** — Category/tag names |
| `yjt_term_taxonomy` | 9 | **PRIMARY** — Taxonomy types |
| `yjt_term_relationships` | 43 | **PRIMARY** — Post-to-category mapping |
| `yjt_termmeta` | 1 | Low — minimal term metadata |
| `yjt_options` | 468 | **SECONDARY** — Site settings, permalink structure |
| `yjt_users` | 2 | Low — author names only |
| `yjt_usermeta` | 90 | Skip |
| `yjt_comments` | 0 | Skip — empty |
| `yjt_commentmeta` | 0 | Skip — empty |
| `yjt_links` | 0 | Skip — empty |

### Plugin Tables
| Table | Rows | Action |
|-------|-----:|--------|
| `yjt_breakdance_icons` | 2,533 | Skip — icon library, not content |
| `yjt_breakdance_icon_sets` | 5 | Skip |
| `yjt_rank_math_analytics_objects` | 51 | Review — SEO analytics |
| `yjt_rank_math_analytics_keyword_manager` | 34 | Skip — keyword tracking |
| `yjt_rank_math_internal_links` | 126 | Skip — auto-generated |
| `yjt_rank_math_internal_meta` | 62 | Skip — auto-generated |
| `yjt_rank_math_404_logs` | 0 | Skip |
| `yjt_nextend2_smartslider3_sliders` | 2 | Review — slider config |
| `yjt_nextend2_smartslider3_slides` | 4 | Review — slide content |
| `yjt_nextend2_smartslider3_sliders_xref` | 1 | Skip |
| `yjt_nextend2_smartslider3_generators` | 0 | Skip |
| `yjt_nextend2_image_storage` | 5 | Skip |
| `yjt_nextend2_section_storage` | 7 | Skip |
| `yjt_e_events` | 0 | Skip — legacy Elementor |
| `yjt_e_notes` | 0 | Skip — legacy Elementor |
| `yjt_e_notes_users_relations` | 0 | Skip — legacy Elementor |
| `yjt_e_submissions` | 6 | Skip — form submissions |
| `yjt_e_submissions_actions_log` | 6 | Skip |
| `yjt_e_submissions_values` | 29 | Skip |
| `yjt_snippets` | 6 | Review — custom code snippets |
| `yjt_actionscheduler_*` | 240 | Skip — WP cron data |
| `yjt_analytics_wp_events` | 28 | Skip |
| `yjt_sgs_log_events` | 2,790 | Skip — SiteGround security logs |
| `yjt_sgs_log_visitors` | 1,100 | Skip — SiteGround visitor logs |
| `yjt_suremails_email_log` | 3 | Skip |
| `yjt_wpforms_*` | 11 | Skip — form data |

---

## 3. Post Types & Statuses

### yjt_posts Columns (23 total)
`ID`, `post_author`, `post_date`, `post_date_gmt`, `post_content`, `post_title`, `post_excerpt`, `post_status`, `comment_status`, `ping_status`, `post_password`, `post_name`, `to_ping`, `pinged`, `post_modified`, `post_modified_gmt`, `post_content_filtered`, `post_parent`, `guid`, `menu_order`, `post_type`, `post_mime_type`, `comment_count`

### Post Type Distribution
| post_type | Count | Migrate? |
|-----------|------:|----------|
| revision | 1,828 | No |
| attachment | 539 | No (images handled separately) |
| page | 35 | **Yes** (33 published) |
| post | 21 | **Yes** (18 published) |
| breakdance_form_res | 12 | No — form submissions |
| breakdance_template | 12 | No — builder templates |
| flamingo_inbound | 12 | No — contact form logs |
| breakdance_footer | 6 | No — builder component |
| nav_menu_item | 4 | No — navigation handled in UI |
| elementor_library | 3 | No — legacy |
| flamingo_contact | 4 | No — contact logs |
| wpcf7_contact_form | 2 | No — form definitions |
| elementor-hf | 2 | No — legacy |
| custom_css | 2 | No |
| breakdance_header | 1 | No — builder component |
| rm_content_editor | 1 | No — Rank Math |
| wp_global_styles | 1 | No |
| wp_navigation | 1 | No |

### Post Status Distribution
| post_status | Count |
|-------------|------:|
| inherit | 2,367 |
| publish | 101 |
| unread | 11 |
| draft | 4 |
| auto-draft | 2 |
| read | 1 |

---

## 4. Content Breakdown — Breakdance vs Standard

### Critical Finding
- **32 of 33 published pages** use Breakdance builder (content stored in `_breakdance_data` postmeta, NOT in `post_content`)
- **All 18 published posts** use standard WordPress block editor (content in `post_content` as HTML with `<!-- wp:paragraph -->` etc.)
- **1 page** (Privacy Policy) uses standard WordPress block editor

### Published Pages (33 total — 32 Breakdance, 1 Standard)

#### Top-Level Pages
| ID | Title | Slug | Builder | Parent |
|----|-------|------|---------|--------|
| 1741 | Home | `home` | Breakdance | — |
| 15 | Services | `services` | Breakdance | — |
| 19 | Projects | `projects` | Breakdance | — |
| 1753 | Contact Us | `contact-us` | Breakdance | — |
| 1830 | About Us | `about-us` | Breakdance | — |
| 2029 | Project Details | `project-details` | Breakdance | — |
| 2103 | Testimonials | `testimonials` | Breakdance | — |
| 2372 | Blogs | `blogs` | Breakdance | — |
| 1826 | Privacy Policy | `privacy-policy` | **Standard WP** | — |

#### Service Pages (parent=15, Services)
| ID | Title | Slug |
|----|-------|------|
| 2717 | Print Branding | `print-branding` |
| 2858 | Glow Sign Boards | `glow-sign-board` |
| 3010 | LED Sign Boards | `led-sign-boards` |
| 3021 | MEP Design and Contract | `mep-design-contracting` |
| 3024 | Turnkey Civil Interior Contractor | `turnkey-civil-interior-contractor` |
| 3030 | Flex & Vinyl Printing | `flex-and-vinyl-printing` |
| 3037 | Digital Printing | `digital-printing` |
| 3048 | Corporate, Office & Factory Signage | `corporate-office-and-factory-signage` |
| 3062 | 3D Signage | `3d-signage` |
| 3225 | HVAC Design and Installation | `hvac-design-and-installation` |
| 3235 | Electrical System Design | `electrical-system-design-implementation` |
| 3243 | Plumbing Design & Contracting | `plumbing-design-and-contracting` |
| 3290 | Fire Fighting Design and Execution | `fire-fighting-design-and-execution` |
| 3366 | One way Vision Printing | `one-way-vision-printing` |
| 3372 | Stall Fabrication | `stall-fabrication` |
| 3381 | Commercial Interior Contractor | `commercial-interior-contractor` |
| 3382 | Loose Furniture | `loose-furniture` |
| 3405 | Carpentry | `carpentry` |

#### Project Pages (parent=19, Projects)
| ID | Title | Slug |
|----|-------|------|
| 1508 | AOCC Project Office in Trivandrum | `aocc-trivandrum-civil-mep-renovation` |
| 2423 | Reliance Trends Ahmedabad - LED Banner | `custom-led-banners-reliance-trends` |
| 2470 | Lucknow Airport - Arrival (Duty Free) | `lucknow-airport-duty-free-fitout` |
| 2545 | LOUNGE - Lucknow Airport T3 Terminal | `lucknow-airport-t3-lounge-fitout-branding` |
| 3746 | Society Tea Retail Project | `society-tea-retail-project-design-build` |
| 3851 | Louis Philippe Retail Store Execution | `louis-philippe-retail-store-civil-interior-and-mep-execution` |

### Published Posts (18 total — all Standard WP Block Editor)
| ID | Title | Slug | Content Length |
|----|-------|------|---------------|
| 2332 | Glow Signs vs. Digital Printing | `glow-signs-vs-digital-printing-guide` | 17,536 |
| 2334 | 5 Common Mistakes in Civil Construction | `common-civil-construction-mistakes` | 22,738 |
| 2362 | Energy-Efficient MEP Systems | `learn-how-energy-efficient-mep-systems-reduce-costs` | 22,341 |
| 3696 | What Is a Backlit Glow Sign Board? | `what-is-backlit-glow-sign-board` | 11,434 |
| 3701 | MEP Contractors Improve Energy Efficiency | `how-mep-contractors-improve-energy-efficiency-in-modern-buildings` | 17,188 |
| 3705 | End-to-End Plumbing Solutions | `plumbing-solutions-for-modern-buildings` | 9,829 |
| 3711 | Flex Glow Sign Boards Guide | `flex-glow-sign-board-price-design-guide` | 22,659 |
| 3716 | Best MEP Consultants in India | `best-mep-consultants-in-india` | 26,147 |
| 3736 | One Way Vision Printing Service | `one-way-vision-printing-service-guide` | 21,404 |
| 3878 | Custom Loose Furniture for Brand Identity | `how-custom-loose-furniture-builds-brand-identity` | 26,050 |
| 3883 | Advertising Signage Board Guide | `advertising-signage-board-types-benefits` | 24,040 |
| 3889 | Top 10 HVAC Companies in Delhi | `best-hvac-company-in-delhi` | 36,539 |
| 3909 | Acrylic Sign Board Guide | `acrylic-sign-board-types-price-uses` | 19,530 |
| 3919 | What Is Flex Printing? | `flex-printing-in-india` | 21,897 |
| 3926 | What Is Vinyl Printing? | `what-is-vinyl-printing` | 26,188 |
| 3941 | Neon Sign Board Guide | `neon-sign-board-guide` | 17,545 |
| 3951 | Top 10 MEP Consultants in Mumbai | `best-mep-consultants-in-mumbai` | 29,433 |
| 3972 | Digital vs Traditional Printing | `digital-vs-traditional-printing` | 15,902 |

---

## 5. Postmeta Analysis

### Breakdance Meta Keys (1,995 total entries)
| Meta Key | Count | Purpose |
|----------|------:|---------|
| `_breakdance_data` | 1,679 | **PRIMARY** — Full page content as nested JSON tree |
| `_breakdance_dependency_cache` | 45 | Skip — build cache |
| `_breakdance_css_file_paths_cache` | 45 | Skip — CSS cache |
| `_breakdance_singularity_meta` | 44 | Skip — internal meta |
| `_breakdance_tags` | 20 | Skip — design library tags |
| `_breakdance_hide_in_design_set` | 20 | Skip — visibility flag |
| `_breakdance_template_settings` | 19 | Review — template type/rules |
| `_breakdance_user_id` | 12 | Skip — form submission data |
| `_breakdance_user_agent` | 12 | Skip — form submission data |
| `_breakdance_uploads` | 12 | Skip — form submission data |
| `_breakdance_referer` | 12 | Skip — form submission data |
| `_breakdance_post_id` | 12 | Skip — form submission data |
| `_breakdance_ip` | 12 | Skip — form submission data |
| `_breakdance_form_settings` | 12 | Skip — form config |
| `_breakdance_form_id` | 12 | Skip — form config |
| `_breakdance_form_actions` | 12 | Skip — form config |
| `_breakdance_fields` | 12 | Skip — form field data |
| `_breakdance_template_last_previewed_item` | 3 | Skip |

### Breakdance Data Structure
The `_breakdance_data` value is a **double-escaped JSON string** containing:
```
{
  "tree_json_string": "{\"root\": {\"id\": 1, \"data\": {...}, \"children\": [...]}}"
}
```
The inner `tree_json_string` must be parsed separately to extract the element tree.

### Rank Math SEO Meta Keys (344 total entries)
| Meta Key | Count | Purpose |
|----------|------:|---------|
| `rank_math_internal_links_processed` | 54 | Skip — auto-generated |
| `rank_math_analytic_object_id` | 53 | Skip — analytics ID |
| `rank_math_seo_score` | 46 | Skip — score only |
| `rank_math_title` | 38 | **MIGRATE** — SEO title |
| `rank_math_description` | 38 | **MIGRATE** — Meta description |
| `rank_math_focus_keyword` | 35 | **MIGRATE** — Focus keyword |
| `rank_math_schema_FAQPage` | 19 | **MIGRATE** — FAQ structured data |
| `rank_math_schema_Article` | 19 | **MIGRATE** — Article structured data |
| `rank_math_og_content_image` | 4 | **MIGRATE** — OG image |
| `rank_math_shortcode_schema_s-*` | 26 | Review — shortcode schema blocks |

### Legacy Elementor Meta Keys (809 entries — IGNORE ALL)
| Meta Key | Count | Action |
|----------|------:|--------|
| `_elementor_source_image_hash` | 186 | Skip |
| `_elementor_template_type` | 113 | Skip |
| `_elementor_edit_mode` | 113 | Skip |
| `_elementor_version` | 110 | Skip |
| `_elementor_data` | 105 | Skip |
| `_elementor_pro_version` | 86 | Skip |
| `_elementor_page_settings` | 85 | Skip |
| `_elementor_controls_usage` | 6 | Skip |
| `_elementor_source` | 3 | Skip |
| `_elementor_popup_display_settings` | 1 | Skip |
| `_elementor_conditions` | 1 | Skip |

---

## 6. Taxonomy Structure

### Terms
| term_id | Name | Slug | Taxonomy | Count |
|---------|------|------|----------|------:|
| 1 | Uncategorized | `uncategorized` | category | 0 |
| 7 | blogs | `blogs` | category | 18 |
| 3 | Primary Menu | `primary-menu` | nav_menu | 4 |
| 2 | astra | `astra` | wp_theme | 1 |
| 4 | page | `page` | elementor_library_type | 0 |
| 5 | popup | `popup` | elementor_library_type | 1 |
| 6 | container | `container` | elementor_library_type | 1 |
| 8 | Contact Form 7 | `contact-form-7` | flamingo_inbound_channel | 0 |
| 9 | Newform 1 | `contact-form-1_copy` | flamingo_inbound_channel | 12 |

### Key Findings:
- **Only 1 content category exists:** "blogs" (term_id=7) with 18 posts
- All 18 published posts belong to the "blogs" category
- No tags are defined
- The "Uncategorized" category has 0 posts

---

## 7. SEO Coverage

**37 of 51 published items** have Rank Math SEO data (72.5%).

### Items WITH Rank Math SEO (37):
- Home page + all 18 service pages + 4 of 5 project pages
- All 18 blog posts (except 3 older ones: IDs 2334, 2362 — wait, they do have it)
- All posts have `rank_math_title` and `rank_math_description`

### Items WITHOUT Rank Math SEO (14):
- Services hub (ID=15), Projects hub (ID=19)
- Contact Us (ID=1753), About Us (ID=1830)
- Project Details (ID=2029), Testimonials (ID=2103)
- Blogs hub (ID=2372), Privacy Policy (ID=1826)
- AOCC Trivandrum project (ID=1508)
- Reliance Trends project (ID=2423)
- Lucknow Airport projects (IDs=2470, 2545)
- 2 older blog posts (IDs=2334, 2362)

> These will need fallback SEO metadata generated from post_title and post_excerpt.

### Sample Rank Math Data
```
Title:  "Print Branding Services in India | Powerful Custom Signage & Premium Digital Printing"
Desc:   "Enhance your business visibility with premium print branding services from Impulse Branding Solutions..."
```

---

## 8. WP → Next.js Field Mapping

### Pages
| WordPress Source | Next.js Target | Notes |
|-----------------|----------------|-------|
| `post_title` | `title` | HTML entity decode needed (`&amp;` → `&`) |
| `post_name` | `slug` | Already URL-safe |
| `_breakdance_data` → tree walk | `content` | Extract text from Breakdance element tree |
| `post_content` (Privacy Policy only) | `content` | Strip `<!-- wp:* -->` block comments |
| `post_excerpt` | `excerpt` | May be empty for Breakdance pages |
| `post_date` | `date` | ISO format |
| `post_modified` | `modified` | ISO format |
| `post_parent` | `parent` | 0=top-level, 15=Services child, 19=Projects child |
| `menu_order` | `menuOrder` | For sorting |
| `rank_math_title` | `seo.title` | Fallback: `post_title` |
| `rank_math_description` | `seo.description` | Fallback: `post_excerpt` |
| `rank_math_focus_keyword` | `seo.focusKeyword` | Optional |
| `rank_math_og_content_image` | `seo.ogImage` | Optional |
| `rank_math_schema_FAQPage` | `seo.faqSchema` | JSON structured data |
| `rank_math_schema_Article` | `seo.articleSchema` | JSON structured data |

### Posts
| WordPress Source | Next.js Target | Notes |
|-----------------|----------------|-------|
| `post_title` | `title` | HTML entity decode |
| `post_name` | `slug` | Already URL-safe |
| `post_content` | `content` | Strip `<!-- wp:* -->` comments, keep HTML |
| `post_excerpt` | `excerpt` | |
| `post_date` | `date` | |
| `post_modified` | `modified` | |
| category via term_relationships | `categories` | All posts → "blogs" category |
| `rank_math_title` | `seo.title` | Fallback: `post_title` |
| `rank_math_description` | `seo.description` | Fallback: `post_excerpt` |
| All other Rank Math fields | Same as pages | |

---

## 9. URL Mapping (Permalink Structure: `/%category%/%postname%/`)

### Current WP URLs → Next.js Routes

**Pages:**
| Current WP URL | Next.js Route |
|----------------|---------------|
| `/` (home) | `/` |
| `/services/` | `/services` |
| `/services/print-branding/` | `/services/print-branding` |
| `/services/glow-sign-board/` | `/services/glow-sign-board` |
| `/projects/` | `/projects` |
| `/projects/aocc-trivandrum-civil-mep-renovation/` | `/projects/aocc-trivandrum-civil-mep-renovation` |
| `/contact-us/` | `/contact-us` |
| `/about-us/` | `/about-us` |
| `/privacy-policy/` | `/privacy-policy` |

**Posts (current: `/%category%/%postname%/`):**
| Current WP URL | Next.js Route | Redirect Needed? |
|----------------|---------------|------------------|
| `/blogs/glow-signs-vs-digital-printing-guide/` | `/blog/glow-signs-vs-digital-printing-guide` | Yes — `/blogs/*` → `/blog/*` |
| `/blogs/common-civil-construction-mistakes/` | `/blog/common-civil-construction-mistakes` | Yes |
| ...all 18 posts follow this pattern | | |

> **IMPORTANT:** WordPress uses `/blogs/` (plural) as the category slug, but Next.js convention is `/blog/` (singular). A redirect from `/blogs/*` to `/blog/*` is needed in Phase 7.

---

## 10. Identified Risks & Edge Cases

### HIGH Risk
1. **Breakdance Tree Extraction (32 pages):** Content is stored as nested JSON element trees. Extracting readable HTML requires walking the tree and handling unknown element types. Pages with complex layouts (sliders, tabs, accordions) may not extract cleanly → mark for `MANUAL REBUILD`.

2. **Permalink Mismatch:** WordPress uses `/%category%/%postname%/` for posts. Current blog URLs are `/blogs/slug/` but Next.js will use `/blog/slug`. Must generate 301 redirects.

### MEDIUM Risk
3. **Double-Escaped JSON:** `_breakdance_data` values are double-escaped (`\\\"` inside `\"` inside the JSON). The normalizer must handle 2 levels of JSON.parse().

4. **Missing SEO on 14 items:** Hub pages and some project pages have no Rank Math data. Need fallback metadata generation.

5. **Contact Forms:** 2 contact forms exist (Contact Form 7 + WPForms). These must be manually rebuilt as React components.

6. **Smart Slider 3:** 2 sliders with 4 slides exist. Slider UI must be manually rebuilt; images are migrated in Phase 6.

### LOW Risk
7. **HTML Entities:** `post_title` contains HTML entities (`&amp;`, etc.). Must decode during extraction.

8. **Legacy Elementor Data (809 entries):** Still in postmeta from a previous setup. Must be explicitly ignored — do NOT attempt to parse or migrate.

9. **Empty Categories:** "Uncategorized" category exists with 0 posts. Can be ignored.

10. **Breakdance Shortcodes:** `[breakdance_block blockid="..."]` and `[oxygen_component blockid="..."]` may appear in `post_content`. Must be stripped.

---

## 11. Shortcode Inventory

| Shortcode | Source | Count | Action |
|-----------|--------|-------|--------|
| `<!-- wp:breakdance/block-breakdance-launcher /-->` | post_content (pages) | 32 | Strip — content is in postmeta |
| `<!-- wp:paragraph -->` / `<!-- wp:heading -->` etc. | post_content (posts) | 18 posts | Strip comments, keep HTML |
| `[breakdance_block blockid="..."]` | post_content | Unknown | Strip → HTML comment |
| `[oxygen_component blockid="..."]` | post_content | Unknown | Strip → HTML comment |
| `[contact-form-7 ...]` | post_content | Possible | Preserve as TODO comment |
| `[wpforms ...]` | post_content | Possible | Preserve as TODO comment |
| `[smartslider3 ...]` | post_content | Possible | Preserve as TODO comment |

---

## 12. Upload Directory Summary

- **Total files:** ~2,385
- **Year folders (content to migrate):** 2018, 2021, 2022, 2025, 2026
- **Heaviest month:** 2025/06 with 720 files
- **Plugin folders to COPY:** `slider/`, `slider2/`
- **Plugin folders to SKIP:** `breakdance/`, `elementor/`, `rank-math/`, `astra-sites/`, `astra-docs/`, `ast-block-templates-json/`, `wpforms/`, `wpcf7_uploads/`, `ai-builder/`, `theplus-addons/`, `siteground-optimizer-assets/`
- **Thumbnail regex to skip:** `-\d+x\d+\.(png|jpg|jpeg|webp)$`

---

## 13. Phase 2 Input Summary

The normalizer script needs to:
1. Stream-parse the 207 MB JSON file using `stream-json`
2. Extract tables: `yjt_posts`, `yjt_postmeta`, `yjt_terms`, `yjt_term_taxonomy`, `yjt_term_relationships`
3. Filter to `post_status='publish'` and `post_type` in (`page`, `post`)
4. For 32 Breakdance pages: parse `_breakdance_data` meta → walk tree → extract content
5. For 18 blog posts + 1 standard page: use `post_content` directly, strip WP block comments
6. Join with Rank Math SEO meta: `rank_math_title`, `rank_math_description`, `rank_math_focus_keyword`, `rank_math_og_content_image`, `rank_math_schema_*`
7. Join with term relationships for categories
8. Output 33 page JSON files + 18 post JSON files
