/**
 * Phase 2: Normalization Extractor Script
 *
 * Reads /dbgf6cwxheafga.json (207 MB PHPMyAdmin JSON dump) using stream-json
 * for memory safety. Extracts published pages and posts, joins with postmeta
 * and taxonomy data, walks Breakdance element trees, cleans WP block markup,
 * and outputs flat JSON files to /content/raw/pages/ and /content/raw/posts/.
 *
 * Usage: npx tsx scripts/normalize-content.ts
 */

import { createReadStream } from "fs";
import { writeFile, mkdir } from "fs/promises";
import { join, resolve } from "path";

// stream-json is CJS, use require via createRequire
import { createRequire } from "module";
const require = createRequire(import.meta.url);
const { parser } = require("stream-json");
const { streamArray } = require("stream-json/streamers/StreamArray");
const { unserialize } = require("php-serialize");

// ─── Configuration ───────────────────────────────────────────────────────────

const PROJECT_ROOT = resolve(__dirname, "..");
const DB_FILE = join(PROJECT_ROOT, "dbgf6cwxheafga.json");
const OUTPUT_PAGES = join(PROJECT_ROOT, "content", "raw", "pages");
const OUTPUT_POSTS = join(PROJECT_ROOT, "content", "raw", "posts");

const SITE_URL = "http://impulsebranding.in";
const SITE_URL_HTTPS = "https://impulsebranding.in";

// Tables we need from the DB
const REQUIRED_TABLES = [
  "yjt_posts",
  "yjt_postmeta",
  "yjt_terms",
  "yjt_term_taxonomy",
  "yjt_term_relationships",
];

// ─── Types ───────────────────────────────────────────────────────────────────

interface WPPost {
  ID: string;
  post_author: string;
  post_date: string;
  post_date_gmt: string;
  post_content: string;
  post_title: string;
  post_excerpt: string;
  post_status: string;
  post_name: string;
  post_parent: string;
  menu_order: string;
  post_type: string;
  post_modified: string;
  post_modified_gmt: string;
  guid: string;
}

interface WPPostMeta {
  meta_id: string;
  post_id: string;
  meta_key: string;
  meta_value: string;
}

interface WPTerm {
  term_id: string;
  name: string;
  slug: string;
}

interface WPTermTaxonomy {
  term_taxonomy_id: string;
  term_id: string;
  taxonomy: string;
  parent: string;
  count: string;
}

interface WPTermRelationship {
  object_id: string;
  term_taxonomy_id: string;
}

interface NormalizedContent {
  id: number;
  slug: string;
  title: string;
  content: string;
  type: "page" | "post";
  status: string;
  date: string;
  modified: string;
  author: string;
  excerpt: string;
  parent: number;
  menuOrder: number;
  seo: {
    title: string;
    description: string;
    canonical: string;
    ogImage: string;
    focusKeyword: string;
    faqSchema: Record<string, unknown> | null;
    articleSchema: Record<string, unknown> | null;
  };
  categories: string[];
  tags: string[];
  images: string[];
  breakdanceSource: boolean;
  manualReviewNeeded: boolean;
  reviewNotes: string[];
}

// ─── Breakdance Element Types ────────────────────────────────────────────────

interface BDNode {
  id: number;
  data?: {
    type?: string;
    properties?: {
      content?: Record<string, unknown>;
      settings?: Record<string, unknown>;
      design?: Record<string, unknown>;
    };
  };
  children?: BDNode[];
}

// ─── Step 1: Stream-Parse the Database ───────────────────────────────────────

async function extractTables(): Promise<{
  posts: WPPost[];
  postmeta: WPPostMeta[];
  terms: WPTerm[];
  termTaxonomy: WPTermTaxonomy[];
  termRelationships: WPTermRelationship[];
}> {
  return new Promise((resolve, reject) => {
    console.log(`📂 Reading ${DB_FILE}...`);
    const stream = createReadStream(DB_FILE)
      .pipe(parser())
      .pipe(streamArray());

    const tables: Record<string, unknown[]> = {};

    stream.on("data", ({ value }: { value: { type: string; name: string; data: unknown[] } }) => {
      if (value.type === "table" && REQUIRED_TABLES.includes(value.name)) {
        tables[value.name] = value.data;
        console.log(`  -> Loaded ${value.name} (${value.data.length} rows)`);
      }
    });

    stream.on("end", () => {
      resolve({
        posts: (tables["yjt_posts"] || []) as WPPost[],
        postmeta: (tables["yjt_postmeta"] || []) as WPPostMeta[],
        terms: (tables["yjt_terms"] || []) as WPTerm[],
        termTaxonomy: (tables["yjt_term_taxonomy"] || []) as WPTermTaxonomy[],
        termRelationships: (tables["yjt_term_relationships"] || []) as WPTermRelationship[],
      });
    });

    stream.on("error", reject);
  });
}

// ─── Step 2: Build Lookup Maps ───────────────────────────────────────────────

function buildMaps(data: Awaited<ReturnType<typeof extractTables>>) {
  // postmeta grouped by post_id
  const metaByPost = new Map<string, WPPostMeta[]>();
  for (const m of data.postmeta) {
    const existing = metaByPost.get(m.post_id) || [];
    existing.push(m);
    metaByPost.set(m.post_id, existing);
  }

  // term name by term_id
  const termById = new Map<string, string>();
  for (const t of data.terms) {
    termById.set(t.term_id, t.name);
  }

  // taxonomy info by term_taxonomy_id
  const taxonomyById = new Map<string, WPTermTaxonomy>();
  for (const tt of data.termTaxonomy) {
    taxonomyById.set(tt.term_taxonomy_id, tt);
  }

  // term_taxonomy_ids by post (object_id)
  const relsByPost = new Map<string, string[]>();
  for (const r of data.termRelationships) {
    const existing = relsByPost.get(r.object_id) || [];
    existing.push(r.term_taxonomy_id);
    relsByPost.set(r.object_id, existing);
  }

  return { metaByPost, termById, taxonomyById, relsByPost };
}

// ─── Step 3: Breakdance Tree Walker ──────────────────────────────────────────

function walkBreakdanceTree(node: BDNode, images: string[], reviewNotes: string[]): string {
  const parts: string[] = [];
  const type = node.data?.type || "";
  const content = node.data?.properties?.content as Record<string, unknown> | undefined;

  // Extract content based on element type
  switch (type) {
    case "EssentialElements\\Heading": {
      const text = (content?.content as { text?: string; tags?: string })?.text || "";
      const tag = (content?.content as { tags?: string })?.tags || "h2";
      if (text) parts.push(`<${tag}>${text}</${tag}>`);
      break;
    }

    case "EssentialElements\\Text": {
      const text = (content?.content as { text?: string })?.text || "";
      if (text) parts.push(`<p>${text}</p>`);
      break;
    }

    case "EssentialElements\\RichText": {
      const text = (content?.content as { text?: string })?.text || "";
      if (text) parts.push(text);
      break;
    }

    case "EssentialElements\\Button": {
      const text = (content?.content as { text?: string })?.text || "";
      const link = (content?.content as { link?: { url?: string } })?.link?.url || "#";
      if (text) parts.push(`<p><a href="${link}">${text}</a></p>`);
      break;
    }

    case "EssentialElements\\Image2":
    case "EssentialElements\\Image": {
      const image = content?.image as { media?: { url?: string; alt?: string } } | undefined;
      const url = image?.media?.url || "";
      const alt = image?.media?.alt || "";
      if (url) {
        images.push(url);
        parts.push(`<img src="${url}" alt="${alt}" />`);
      }
      break;
    }

    case "EssentialElements\\CheckmarkList": {
      const list = (content?.content as { list?: Array<{ text: string }> })?.list;
      if (list && list.length > 0) {
        const items = list.map((item) => `<li>${item.text}</li>`).join("\n");
        parts.push(`<ul>\n${items}\n</ul>`);
      }
      break;
    }

    case "EssentialElements\\FrequentlyAskedQuestions": {
      const settings = node.data?.properties?.content?.settings as {
        questions?: Array<{ question: string; answer: string }>;
      } | undefined;
      const questions = settings?.questions;
      if (questions && questions.length > 0) {
        let faqHtml = '<div class="faq">\n';
        for (const q of questions) {
          faqHtml += `<details>\n<summary>${q.question}</summary>\n<div>${q.answer}</div>\n</details>\n`;
        }
        faqHtml += "</div>";
        parts.push(faqHtml);
      }
      break;
    }

    case "EssentialElements\\IconBox": {
      const title = (content?.content as { title?: string })?.title || "";
      const text = (content?.content as { text?: string })?.text || "";
      const titleTag = (content?.content as { title_tag?: string })?.title_tag || "h4";
      if (title || text) {
        parts.push(`<div class="icon-box"><${titleTag}>${title}</${titleTag}><p>${text}</p></div>`);
      }
      break;
    }

    case "EssentialElements\\WrapperLink": {
      const link = (content?.content as { link?: { url?: string } })?.link?.url;
      if (link) parts.push(`<a href="${link}"></a>`);
      break;
    }

    case "EssentialElements\\FormBuilder": {
      // Extract form structure as semantic HTML for later React rebuild
      const form = node.data?.properties?.content?.form as {
        form_name?: string;
        fields?: Array<{ type?: string; label?: string; advanced?: { required?: boolean; placeholder?: string } }>;
        submit_text?: string;
        success_message?: string;
      } | undefined;
      if (form) {
        let formHtml = `<form data-form-name="${form.form_name || ""}">\n`;
        if (form.fields) {
          for (const field of form.fields) {
            const req = field.advanced?.required ? ' required' : '';
            const ph = field.advanced?.placeholder ? ` placeholder="${field.advanced.placeholder}"` : '';
            const label = field.label || field.type || "field";
            if (field.type === "textarea") {
              formHtml += `<label>${label}<textarea${ph}${req}></textarea></label>\n`;
            } else {
              formHtml += `<label>${label}<input type="${field.type || "text"}"${ph}${req} /></label>\n`;
            }
          }
        }
        formHtml += `<button type="submit">${form.submit_text || "Submit"}</button>\n</form>`;
        parts.push(formHtml);
      }
      break;
    }

    case "EssentialElements\\Shortcode": {
      const shortcode = content?.shortcode as { full_shortcode?: string } | undefined;
      const raw = shortcode?.full_shortcode || "";
      if (raw) {
        const processed = processShortcode(raw, reviewNotes);
        if (processed) parts.push(processed);
      }
      break;
    }

    // ── Testimonials ──────────────────────────────────────────────────────

    case "EssentialElements\\SimpleTestimonial": {
      const testimonial = (content?.content as { testimonial?: string; author?: string; author_info?: string })?.testimonial || "";
      const author = (content?.content as { author?: string })?.author || "";
      const authorInfo = (content?.content as { author_info?: string })?.author_info || "";
      if (testimonial || author) {
        let html = '<div class="testimonial">\n';
        if (testimonial) html += `<blockquote>${testimonial}</blockquote>\n`;
        if (author || authorInfo) {
          html += `<cite>${author}${authorInfo ? `, ${authorInfo}` : ""}</cite>\n`;
        }
        html += '</div>';
        parts.push(html);
      }
      break;
    }

    case "EssentialElements\\FancyTestimonial": {
      const name = (content?.content as { name?: string })?.name || "";
      const occupation = (content?.content as { occupation?: string })?.occupation || "";
      const testimonial = (content?.content as { testimonial?: string })?.testimonial || "";
      const image = (content?.content as { image?: { url?: string; alt?: string } })?.image;
      if (testimonial || name) {
        let html = '<div class="testimonial">\n';
        if (image?.url) {
          images.push(image.url);
          html += `<img src="${image.url}" alt="${image.alt || name}" />\n`;
        }
        if (testimonial) html += `<blockquote>${testimonial}</blockquote>\n`;
        if (name || occupation) {
          html += `<cite>${name}${occupation ? `, ${occupation}` : ""}</cite>\n`;
        }
        html += '</div>';
        parts.push(html);
      }
      break;
    }

    // ── Tabs ──────────────────────────────────────────────────────────────

    case "EssentialElements\\AdvancedTabs": {
      // Extract tab titles from the tabs array; child TabContent nodes hold the content
      const tabs = (content?.content as { tabs?: Array<{ title?: string; content?: string }> })?.tabs;
      if (tabs && tabs.length > 0) {
        let html = '<div class="tabs">\n<ul class="tab-list">\n';
        for (const tab of tabs) {
          html += `<li>${tab.title || "Tab"}</li>\n`;
        }
        html += '</ul>\n';
        // Children (TabContent nodes) will be recursed below and appended
        parts.push(html);
      }
      break;
    }

    // ── Lists ─────────────────────────────────────────────────────────────

    case "EssentialElements\\BasicList": {
      const items = (content?.content as { items?: Array<{ text?: string; link?: { url?: string } }> })?.items;
      if (items && items.length > 0) {
        const listItems = items.map((item) => {
          if (item.link?.url) {
            return `<li><a href="${item.link.url}">${item.text || ""}</a></li>`;
          }
          return `<li>${item.text || ""}</li>`;
        }).join("\n");
        parts.push(`<ul>\n${listItems}\n</ul>`);
      }
      break;
    }

    // ── Image-based elements ──────────────────────────────────────────────

    case "EssentialElements\\ImageBox": {
      const title = (content?.content as { title?: string })?.title || "";
      const text = (content?.content as { text?: string })?.text || "";
      const image = (content?.content as { image?: { url?: string; alt?: string } })?.image;
      const button = (content?.content as { button?: { text?: string; link?: { url?: string } } })?.button;
      let html = '<div class="image-box">\n';
      if (image?.url) {
        images.push(image.url);
        html += `<img src="${image.url}" alt="${image.alt || title}" />\n`;
      }
      if (title) html += `<h4>${title}</h4>\n`;
      if (text) html += `<p>${text}</p>\n`;
      if (button?.text) {
        html += `<a href="${button.link?.url || "#"}">${button.text}</a>\n`;
      }
      html += '</div>';
      parts.push(html);
      break;
    }

    case "EssentialElements\\ImageAccordion": {
      const accordionImages = (content?.content as {
        images?: Array<{ text?: string; title?: string; link?: { url?: string }; image?: { url?: string; alt?: string } }>
      })?.images;
      if (accordionImages && accordionImages.length > 0) {
        let html = '<div class="image-accordion">\n';
        for (const item of accordionImages) {
          html += '<div class="image-accordion-item">\n';
          if (item.image?.url) {
            images.push(item.image.url);
            html += `<img src="${item.image.url}" alt="${item.image.alt || item.text || ""}" />\n`;
          }
          if (item.text) html += `<span>${item.text}</span>\n`;
          if (item.link?.url) html += `<a href="${item.link.url}"></a>\n`;
          html += '</div>\n';
        }
        html += '</div>';
        parts.push(html);
      }
      break;
    }

    // ── Icon & Social ─────────────────────────────────────────────────────

    case "EssentialElements\\Icon": {
      // Icon is decorative; extract SVG for potential use but don't flag for review
      const icon = (content?.icon as { name?: string; svgCode?: string }) || {};
      if (icon.svgCode) {
        parts.push(`<span class="icon" aria-label="${icon.name || "icon"}">${icon.svgCode}</span>`);
      }
      break;
    }

    case "EssentialElements\\SocialIcons": {
      const networks = (content?.content as {
        social_networks?: Array<{ type?: string; link?: { url?: string } }>
      })?.social_networks;
      if (networks && networks.length > 0) {
        let html = '<div class="social-icons">\n';
        for (const net of networks) {
          // Extract platform name from CSS class: bde-social-icons__icon-facebook → facebook
          const platform = net.type?.replace(/^.*icon-/, "") || "link";
          html += `<a href="${net.link?.url || "#"}" aria-label="${platform}">${platform}</a>\n`;
        }
        html += '</div>';
        parts.push(html);
      }
      break;
    }

    // ── Google Map ────────────────────────────────────────────────────────

    case "EssentialElements\\GoogleMap": {
      const address = (content?.content as { address?: string; title?: string; zoom?: number })?.address || "";
      const mapTitle = (content?.content as { title?: string })?.title || "";
      if (address) {
        parts.push(`<div class="google-map" data-address="${address}" data-title="${mapTitle}"><p>${mapTitle || address}</p></div>`);
      }
      break;
    }

    // ── Posts List (dynamic query — output placeholder) ───────────────────

    case "EssentialElements\\Postslist": {
      // Dynamic WordPress query element — output semantic placeholder for React rebuild
      parts.push(`<div class="posts-list" data-element="postslist"><!-- Dynamic posts list — render from posts data --></div>`);
      break;
    }

    // ── Layout containers — just recurse into children ────────────────────
    case "EssentialElements\\Section":
    case "EssentialElements\\Columns":
    case "EssentialElements\\Column":
    case "EssentialElements\\Div":
    case "EssentialElements\\Advancedslider":
    case "EssentialElements\\Slider":
    case "EssentialElements\\Advancedslide":
    case "EssentialElements\\TabContent":
    case "EssentialElements\\Grid":
    case "EssentialElements\\FancyDivider":
    case "":
    case "root":
      break;

    default:
      // Unknown element type — extract text if possible, flag for review
      if (content) {
        const textContent = (content?.content as { text?: string })?.text;
        if (textContent) {
          parts.push(`<p>${textContent}</p>`);
        }
      }
      if (type) {
        reviewNotes.push(
          `TODO: MANUAL REVIEW - Unknown Breakdance element type: ${type} (node ${node.id})`
        );
      }
      break;
  }

  // Recurse into children
  if (node.children) {
    for (const child of node.children) {
      const childHtml = walkBreakdanceTree(child, images, reviewNotes);
      if (childHtml) parts.push(childHtml);
    }
  }

  return parts.join("\n");
}

function extractBreakdanceContent(
  metaValue: string,
  images: string[],
  reviewNotes: string[]
): string {
  try {
    // Double-escaped JSON: parse outer string first
    let outer = metaValue;
    if (typeof outer === "string") {
      outer = JSON.parse(outer);
    }
    if (typeof outer === "string") {
      outer = JSON.parse(outer);
    }

    const obj = outer as { tree_json_string?: string };
    if (!obj.tree_json_string) {
      reviewNotes.push("TODO: MANUAL REVIEW - _breakdance_data has no tree_json_string");
      return "";
    }

    const tree = JSON.parse(obj.tree_json_string) as { root?: BDNode };
    if (!tree.root) {
      reviewNotes.push("TODO: MANUAL REVIEW - Breakdance tree has no root node");
      return "";
    }

    return walkBreakdanceTree(tree.root, images, reviewNotes);
  } catch (e) {
    const msg = e instanceof Error ? e.message : String(e);
    reviewNotes.push(`TODO: MANUAL REVIEW - Failed to parse Breakdance data: ${msg}`);
    return "";
  }
}

// ─── Step 4: WordPress Block Content Cleaner ─────────────────────────────────

function cleanWPBlockContent(html: string, reviewNotes: string[]): string {
  let cleaned = html;

  // Strip WordPress block comments: <!-- wp:paragraph --> etc
  cleaned = cleaned.replace(/<!--\s*\/?wp:[^\s]*?(?:\s+\{[^}]*\})?\s*\/?-->/g, "");

  // Process shortcodes in the content
  cleaned = cleaned.replace(/\[([^\]]+)\]/g, (match) => {
    return processShortcode(match, reviewNotes) || "";
  });

  // Clean up excessive whitespace
  cleaned = cleaned.replace(/\n{3,}/g, "\n\n");

  return cleaned.trim();
}

// ─── Step 5: Shortcode Processor ─────────────────────────────────────────────

function processShortcode(raw: string, reviewNotes: string[]): string {
  // Breakdance block shortcodes — strip
  if (raw.includes("breakdance_block")) {
    const idMatch = raw.match(/blockid="(\d+)"/);
    return `<!-- Breakdance block reference removed: blockid=${idMatch?.[1] || "unknown"} -->`;
  }

  // Oxygen component shortcodes — strip (legacy)
  if (raw.includes("oxygen_component")) {
    const idMatch = raw.match(/blockid="(\d+)"/);
    return `<!-- Oxygen component reference removed: blockid=${idMatch?.[1] || "unknown"} -->`;
  }

  // Contact Form 7
  if (raw.includes("contact-form-7")) {
    reviewNotes.push(`TODO: MANUAL REVIEW - Contact Form 7 shortcode: ${raw}`);
    return `<!-- TODO: MANUAL REVIEW - Contact Form 7: ${escapeHtmlComment(raw)} -->`;
  }

  // WPForms
  if (raw.includes("wpforms")) {
    reviewNotes.push(`TODO: MANUAL REVIEW - WPForms shortcode: ${raw}`);
    return `<!-- TODO: MANUAL REVIEW - WPForms: ${escapeHtmlComment(raw)} -->`;
  }

  // Smart Slider
  if (raw.includes("smartslider3")) {
    reviewNotes.push(`TODO: MANUAL REVIEW - Smart Slider shortcode: ${raw}`);
    return `<!-- TODO: MANUAL REVIEW - Smart Slider: ${escapeHtmlComment(raw)} -->`;
  }

  // Breakdance launcher in post_content (just a marker, no real content)
  if (raw.includes("breakdance/block-breakdance-launcher")) {
    return "";
  }

  // Any other unknown shortcode
  if (raw.match(/^\[[\w-]+/)) {
    reviewNotes.push(`TODO: MANUAL REVIEW - Unknown shortcode: ${raw}`);
    return `<!-- TODO: MANUAL REVIEW - Unknown shortcode: ${escapeHtmlComment(raw)} -->`;
  }

  return raw;
}

function escapeHtmlComment(str: string): string {
  return str.replace(/--/g, "\\-\\-");
}

// ─── Step 6: HTML Entity Decoder ─────────────────────────────────────────────

function decodeHtmlEntities(str: string): string {
  return str
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#039;/g, "'")
    .replace(/&nbsp;/g, " ");
}

// ─── Step 7a: Normalize URLs in HTML Content ─────────────────────────────────

function normalizeContentUrls(html: string): string {
  // Replace both http and https variants of the site URL in src/href attributes
  return html
    .replace(new RegExp(SITE_URL_HTTPS + "/", "g"), "/")
    .replace(new RegExp(SITE_URL + "/", "g"), "/");
}

// ─── Step 7b: Normalize a single URL string ──────────────────────────────────

function normalizeUrl(url: string): string {
  return url
    .replace(SITE_URL_HTTPS + "/", "/")
    .replace(SITE_URL + "/", "/");
}

// ─── Step 7c: Strip Rank Math template variables from schema objects ──────────

function cleanSchemaObject(obj: unknown): unknown {
  if (obj === null || obj === undefined) return obj;
  if (typeof obj === "string") {
    // Replace Rank Math template placeholders with empty strings
    if (obj.match(/^%[a-zA-Z_().,\-: ]+%$/)) return "";
    return obj;
  }
  if (Array.isArray(obj)) {
    return obj.map(cleanSchemaObject);
  }
  if (typeof obj === "object") {
    const cleaned: Record<string, unknown> = {};
    for (const [key, val] of Object.entries(obj as Record<string, unknown>)) {
      // Strip the internal "metadata" key (Rank Math internal, not Schema.org)
      if (key === "metadata") continue;
      cleaned[key] = cleanSchemaObject(val);
    }
    return cleaned;
  }
  return obj;
}

// ─── Step 7d: Extract Image URLs from HTML ───────────────────────────────────

function extractImageUrls(html: string): string[] {
  const urls: string[] = [];
  const regex = /(?:src|href)=["']([^"']*?(?:\.png|\.jpg|\.jpeg|\.webp|\.gif|\.svg)[^"']*?)["']/gi;
  let match;
  while ((match = regex.exec(html)) !== null) {
    urls.push(match[1]);
  }
  return urls;
}

// ─── Step 8: Main Normalization Pipeline ─────────────────────────────────────

async function main() {
  console.log("=== Phase 2: Content Normalization ===\n");

  // Extract tables
  const data = await extractTables();
  console.log(`\n  Total posts rows: ${data.posts.length}`);
  console.log(`  Total postmeta rows: ${data.postmeta.length}\n`);

  // Build lookup maps
  const { metaByPost, termById, taxonomyById, relsByPost } = buildMaps(data);

  // Filter to published pages and posts
  const publishedContent = data.posts.filter(
    (p) => p.post_status === "publish" && (p.post_type === "page" || p.post_type === "post")
  );

  console.log(`  Published pages: ${publishedContent.filter((p) => p.post_type === "page").length}`);
  console.log(`  Published posts: ${publishedContent.filter((p) => p.post_type === "post").length}\n`);

  // Ensure output directories exist
  await mkdir(OUTPUT_PAGES, { recursive: true });
  await mkdir(OUTPUT_POSTS, { recursive: true });

  const results = { pages: 0, posts: 0, reviewNeeded: 0 };

  for (const post of publishedContent) {
    const meta = metaByPost.get(post.ID) || [];
    const images: string[] = [];
    const reviewNotes: string[] = [];

    // --- Get meta values ---
    const getMeta = (key: string): string => {
      const entry = meta.find((m) => m.meta_key === key);
      return entry?.meta_value || "";
    };

    // --- Determine content source ---
    const hasBreakdance = meta.some((m) => m.meta_key === "_breakdance_data");
    let content = "";

    if (hasBreakdance) {
      const bdData = getMeta("_breakdance_data");
      content = extractBreakdanceContent(bdData, images, reviewNotes);
      if (!content.trim()) {
        reviewNotes.push(
          `// TODO: MANUAL REBUILD - Breakdance page extracted no content. May need full UI rebuild.`
        );
      }
    } else {
      content = cleanWPBlockContent(post.post_content, reviewNotes);
    }

    // --- Normalize absolute site URLs in content HTML ---
    content = normalizeContentUrls(content);

    // --- Extract images from content HTML ---
    const contentImages = extractImageUrls(content);
    images.push(...contentImages);

    // Deduplicate and normalize image URLs
    const uniqueImages = [
      ...new Set(
        images.map((url) => {
          // Normalize to relative path
          return url.replace(SITE_URL, "").replace(/^\//, "");
        })
      ),
    ];

    // --- Get categories ---
    const postTermIds = relsByPost.get(post.ID) || [];
    const categories: string[] = [];
    for (const ttId of postTermIds) {
      const taxonomy = taxonomyById.get(ttId);
      if (taxonomy && taxonomy.taxonomy === "category") {
        const termName = termById.get(taxonomy.term_id);
        if (termName) categories.push(termName);
      }
    }

    // --- Build SEO data (deserialize PHP serialized fields) ---
    const rawOgImage = getMeta("rank_math_og_content_image");
    let ogImage = "";
    if (rawOgImage) {
      try {
        const parsed = unserialize(rawOgImage) as { images?: (string | number)[] };
        const firstImage = parsed?.images?.[0];
        if (typeof firstImage === "string") {
          ogImage = firstImage;
        }
        // If firstImage is a number (attachment ID), we can't resolve it here — leave empty
      } catch {
        // Not serialized, use as plain string
        ogImage = rawOgImage;
      }
    }

    const rawFaqSchema = getMeta("rank_math_schema_FAQPage");
    let faqSchema: Record<string, unknown> | null = null;
    if (rawFaqSchema) {
      try {
        faqSchema = unserialize(rawFaqSchema) as Record<string, unknown>;
      } catch {
        reviewNotes.push(`TODO: MANUAL REVIEW - Failed to deserialize faqSchema for post ${post.ID}`);
      }
    }

    const rawArticleSchema = getMeta("rank_math_schema_Article");
    let articleSchema: Record<string, unknown> | null = null;
    if (rawArticleSchema) {
      try {
        articleSchema = unserialize(rawArticleSchema) as Record<string, unknown>;
      } catch {
        reviewNotes.push(`TODO: MANUAL REVIEW - Failed to deserialize articleSchema for post ${post.ID}`);
      }
    }

    // Normalize ogImage URL
    if (ogImage) {
      ogImage = normalizeUrl(ogImage);
    }

    // Clean Rank Math template variables from schema objects
    const cleanedFaqSchema = faqSchema ? cleanSchemaObject(faqSchema) as Record<string, unknown> : null;
    const cleanedArticleSchema = articleSchema ? cleanSchemaObject(articleSchema) as Record<string, unknown> : null;

    const seo = {
      title: getMeta("rank_math_title") || "",
      description: getMeta("rank_math_description") || "",
      canonical: "",
      ogImage,
      focusKeyword: getMeta("rank_math_focus_keyword") || "",
      faqSchema: cleanedFaqSchema,
      articleSchema: cleanedArticleSchema,
    };

    // --- Build normalized output ---
    const normalized: NormalizedContent = {
      id: parseInt(post.ID, 10),
      slug: post.post_name,
      title: decodeHtmlEntities(post.post_title),
      content,
      type: post.post_type as "page" | "post",
      status: post.post_status,
      date: post.post_date,
      modified: post.post_modified,
      author: post.post_author,
      excerpt: decodeHtmlEntities(post.post_excerpt),
      parent: parseInt(post.post_parent, 10),
      menuOrder: parseInt(post.menu_order, 10),
      seo,
      categories,
      tags: [],
      images: uniqueImages,
      breakdanceSource: hasBreakdance,
      manualReviewNeeded: reviewNotes.length > 0,
      reviewNotes,
    };

    // --- Write output ---
    const outputDir = post.post_type === "page" ? OUTPUT_PAGES : OUTPUT_POSTS;
    const fileName = `${normalized.slug}.json`;
    const filePath = join(outputDir, fileName);

    await writeFile(filePath, JSON.stringify(normalized, null, 2), "utf-8");

    const typeLabel = post.post_type.toUpperCase().padEnd(4);
    const bdLabel = hasBreakdance ? "[BD]" : "[WP]";
    const reviewLabel = reviewNotes.length > 0 ? ` (${reviewNotes.length} review notes)` : "";
    console.log(`  ${typeLabel} ${bdLabel} ${normalized.slug}${reviewLabel}`);

    if (post.post_type === "page") results.pages++;
    else results.posts++;
    if (reviewNotes.length > 0) results.reviewNeeded++;
  }

  // --- Summary ---
  console.log("\n=== Normalization Complete ===");
  console.log(`  Pages written: ${results.pages} -> ${OUTPUT_PAGES}`);
  console.log(`  Posts written: ${results.posts} -> ${OUTPUT_POSTS}`);
  console.log(`  Items needing review: ${results.reviewNeeded}`);
  console.log(`  Total: ${results.pages + results.posts} files`);
}

main().catch((e) => {
  console.error("FATAL:", e);
  process.exit(1);
});
