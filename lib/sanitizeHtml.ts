// Copied from TOT_Hygiene_Admin/app/lib/sanitizeHtml.ts (Owner, 18 Nov) so the website renders
// the CMS Terms / Privacy HTML with the same allowlist as the admin app.
//
// Allowlist HTML sanitizer for rich text that is rendered with
// dangerouslySetInnerHTML (Settings → CMS Terms / Privacy, My Profile).
//
// No dependency: the HTML is parsed with DOMParser into an inert document
// (scripts don't run, images don't load) and rebuilt keeping only the tags
// and attributes below. Everything else is dropped — every on* handler,
// javascript:/data: links, iframes, scripts, forms, etc.
//
// Besides the basic formatting tags, the few things the CMS editor itself
// produces are kept so saved content doesn't lose its formatting: <div> line
// breaks, <s>/<strike>, <font color>, inline images (data:image / https
// only) and a strict subset of inline style (color, background-color,
// text-align — no url(), no other properties).

// Kept (with their cleaned attributes)
const ALLOWED_TAGS = new Set([
  "p",
  "br",
  "b",
  "strong",
  "i",
  "em",
  "u",
  "s",
  "strike",
  "ul",
  "ol",
  "li",
  "h1",
  "h2",
  "h3",
  "h4",
  "h5",
  "h6",
  "sub",
  "sup",
  "pre",
  "code",
  "hr",
  "table",
  "thead",
  "tbody",
  "tfoot",
  "tr",
  "th",
  "td",
  "blockquote",
  "a",
  "span",
  "div",
  "font",
  "img",
]);

// Removed together with everything inside them. Any other unknown tag is
// unwrapped: the tag goes, its text stays.
const DROP_WITH_CONTENT = new Set([
  "script",
  "style",
  "iframe",
  "frame",
  "frameset",
  "object",
  "embed",
  "applet",
  "noscript",
  "template",
  "svg",
  "math",
  "link",
  "meta",
  "base",
  "head",
  "title",
  "form",
  "input",
  "button",
  "textarea",
  "select",
  "option",
  "audio",
  "video",
  "source",
  "track",
  "canvas",
]);

const ALIGN_VALUES = new Set(["left", "right", "center", "justify", "start", "end"]);
// Text pasted from Docs / Word / web pages keeps bold, italic and underline
// as inline style — keep these keyword values only
const FONT_WEIGHT_RE = /^(normal|bold|bolder|lighter|[1-9]00)$/i;
const FONT_STYLE_RE = /^(normal|italic|oblique)$/i;
const TEXT_DECORATION_RE = /^(none|underline|line-through|overline)(\s+(underline|line-through|overline))*$/i;
const COLOR_RE = /^(#[0-9a-f]{3,8}|rgba?\(\s*[\d.\s,%]+\)|[a-z]{3,20})$/i;
const IMG_SRC_RE =
  /^(https:\/\/|http:\/\/|data:image\/(png|jpe?g|gif|webp);base64,[a-z0-9+/=\s]+$)/i;

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/** true for http(s):// and mailto: links — the only links kept */
export function isSafeLinkUrl(url: string): boolean {
  return /^(https?:\/\/|mailto:)/i.test((url || "").trim());
}

// Keeps only color / background-color / text-align with plain values
function cleanStyle(style: string): string {
  const kept: string[] = [];
  for (const decl of style.split(";")) {
    const idx = decl.indexOf(":");
    if (idx < 0) continue;
    const prop = decl.slice(0, idx).trim().toLowerCase();
    const value = decl.slice(idx + 1).trim();
    if (!value || /url\(|expression|\\|\/\*|</i.test(value)) continue;
    if ((prop === "color" || prop === "background-color") && COLOR_RE.test(value)) {
      kept.push(`${prop}: ${value}`);
    } else if (prop === "text-align" && ALIGN_VALUES.has(value.toLowerCase())) {
      kept.push(`${prop}: ${value.toLowerCase()}`);
    } else if (prop === "font-weight" && FONT_WEIGHT_RE.test(value)) {
      kept.push(`${prop}: ${value.toLowerCase()}`);
    } else if (prop === "font-style" && FONT_STYLE_RE.test(value)) {
      kept.push(`${prop}: ${value.toLowerCase()}`);
    } else if (
      (prop === "text-decoration" || prop === "text-decoration-line") &&
      TEXT_DECORATION_RE.test(value)
    ) {
      kept.push(`${prop}: ${value.toLowerCase()}`);
    }
  }
  return kept.join("; ");
}

function copyAllowedAttributes(from: Element, to: Element, tag: string) {
  const style = from.getAttribute("style");
  if (style) {
    const cleaned = cleanStyle(style);
    if (cleaned) to.setAttribute("style", cleaned);
  }

  const align = (from.getAttribute("align") || "").trim().toLowerCase();
  if (align && ALIGN_VALUES.has(align) && tag !== "img") {
    to.setAttribute("align", align);
  }

  if (tag === "a") {
    const href = (from.getAttribute("href") || "").trim();
    if (isSafeLinkUrl(href)) {
      to.setAttribute("href", href);
      to.setAttribute("rel", "noopener noreferrer");
    }
  } else if (tag === "img") {
    const src = (from.getAttribute("src") || "").trim();
    if (IMG_SRC_RE.test(src)) to.setAttribute("src", src);
    const alt = from.getAttribute("alt");
    if (alt) to.setAttribute("alt", alt);
  } else if (tag === "font") {
    const color = (from.getAttribute("color") || "").trim();
    if (COLOR_RE.test(color)) to.setAttribute("color", color);
  }
}

function appendClean(node: Node, parent: Element, doc: Document) {
  // 3 = text, 1 = element; comments / processing instructions are dropped
  if (node.nodeType === 3) {
    parent.appendChild(doc.createTextNode(node.textContent ?? ""));
    return;
  }
  if (node.nodeType !== 1) return;

  const el = node as Element;
  const tag = el.tagName.toLowerCase();
  if (DROP_WITH_CONTENT.has(tag)) return;

  if (!ALLOWED_TAGS.has(tag)) {
    el.childNodes.forEach((child) => appendClean(child, parent, doc));
    return;
  }

  const clean = doc.createElement(tag);
  copyAllowedAttributes(el, clean, tag);
  // An image whose source was not allowed is dropped entirely
  if (tag === "img" && !clean.hasAttribute("src")) return;
  el.childNodes.forEach((child) => appendClean(child, clean, doc));
  parent.appendChild(clean);
}

/**
 * Returns a safe version of `html` for dangerouslySetInnerHTML / innerHTML.
 * Client only: on the server (no DOMParser) the input is returned escaped,
 * so it can never inject markup.
 */
export function sanitizeHtml(html: string): string {
  if (!html) return "";
  const input = String(html);
  if (typeof window === "undefined" || typeof DOMParser === "undefined") {
    return escapeHtml(input);
  }
  const doc = new DOMParser().parseFromString(input, "text/html");
  const out = doc.createElement("div");
  doc.body.childNodes.forEach((child) => appendClean(child, out, doc));
  return out.innerHTML;
}
