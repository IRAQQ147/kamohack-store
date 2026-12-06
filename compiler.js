import {
  FONT_PRESETS,
  LAYOUT_MODES,
  SECTION_LABELS,
  STARTER_PRESETS,
  normalizeState
} from "./state.js";

export const COMPILER_VERSION = "3.1.0-colorful";

export function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export function escapeAttr(value) {
  return escapeHtml(value).replaceAll("`", "&#96;");
}

export function slugifyAnchor(text, fallback = "section") {
  const cleaned = String(text ?? "")
    .trim()
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s_-]/gu, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
  return cleaned || fallback;
}

export function resolveFontStack(presetId) {
  return (FONT_PRESETS[presetId] || FONT_PRESETS.system).stack;
}

export function renderBrandLogoMarkup(siteTitle) {
  return `<div class="brand-mark">
    <svg width="34" height="34" viewBox="0 0 34 34" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="brandGrad" x1="2" y1="2" x2="32" y2="32" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="var(--accent)" />
          <stop offset="55%" stop-color="#2dd4bf" />
          <stop offset="100%" stop-color="#c084fc" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="30" height="30" rx="10" fill="url(#brandGrad)" />
      <path d="M11 12L17 8.5L23 12V22L17 25.5L11 22V12Z" stroke="#041322" stroke-width="2.2" stroke-linejoin="round" />
      <circle cx="17" cy="17" r="2.8" fill="#041322" />
    </svg>
    <span class="brand-title">${escapeHtml(siteTitle)}</span>
  </div>`;
}

export function compileStylesheet(state) {
  const clean = normalizeState(state);
  const fontStack = resolveFontStack(clean.fontPreset);

  return `:root {
  --bg: ${clean.bg};
  --accent: ${clean.accent};
  --accent-2: #2dd4bf;
  --accent-3: #c084fc;
  --font: ${fontStack};
  --surface: color-mix(in oklab, #ffffff 7%, var(--bg));
  --surface-2: color-mix(in oklab, #ffffff 13%, var(--bg));
  --border: color-mix(in oklab, #ffffff 18%, transparent);
  --text: #f8fafc;
  --muted: #cbd5e1;
  --accent-ink: #041824;
  --glow: color-mix(in oklch, var(--accent) 32%, transparent);
}

* {
  box-sizing: border-box;
  font-family: var(--font);
}

html {
  scroll-behavior: smooth;
}

body {
  margin: 0;
  min-height: 100dvh;
  color: var(--text);
  background-color: var(--bg);
  background-image:
    radial-gradient(circle at 12% 10%, color-mix(in oklch, var(--accent) 26%, transparent), transparent 40%),
    radial-gradient(circle at 88% 14%, color-mix(in oklch, var(--accent-2) 22%, transparent), transparent 42%),
    radial-gradient(circle at 50% 95%, color-mix(in oklch, var(--accent-3) 18%, transparent), transparent 45%);
  line-height: 1.65;
  padding: 24px 16px 56px;
}

.wrap {
  max-width: 1040px;
  margin: 0 auto;
  display: grid;
  gap: 20px;
}

.nav {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 14px 20px;
  border-radius: 20px;
  background: linear-gradient(120deg, color-mix(in oklab, var(--accent) 14%, var(--surface)), color-mix(in oklab, var(--accent-3) 10%, var(--surface)));
  border: 1px solid color-mix(in oklab, var(--accent) 35%, var(--border));
  box-shadow: 0 14px 34px rgba(2, 6, 23, 0.35);
}

.brand-mark {
  display: inline-flex;
  align-items: center;
  gap: 10px;
}

.brand-title {
  font-weight: 900;
  font-size: 1.08rem;
  background: linear-gradient(90deg, #ffffff, var(--accent), var(--accent-2));
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.nav-links {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.nav-links a {
  text-decoration: none;
  color: var(--muted);
  font-size: 0.85rem;
  font-weight: 700;
  padding: 6px 12px;
  border-radius: 10px;
  background: var(--surface-2);
  border: 1px solid var(--border);
  transition: transform 0.16s ease, color 0.18s ease, border-color 0.18s ease;
}

.nav-links a:hover {
  color: var(--accent);
  border-color: var(--accent);
  transform: translateY(-1px);
}

.block {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 22px;
  padding: 26px 24px;
  box-shadow: 0 18px 42px rgba(2, 6, 23, 0.34);
}

.block[data-type="hero"] {
  background:
    radial-gradient(circle at 90% 15%, color-mix(in oklch, var(--accent) 26%, transparent), transparent 48%),
    linear-gradient(135deg, color-mix(in oklab, var(--accent-3) 14%, var(--surface-2)), var(--surface));
  border-color: color-mix(in oklab, var(--accent) 45%, var(--border));
  padding: 34px 26px;
}

.block[data-layout="compact"] {
  padding: 20px;
}

.tag {
  display: inline-block;
  margin-bottom: 10px;
  padding: 4px 11px;
  border-radius: 999px;
  font-size: 0.76rem;
  font-weight: 800;
  color: var(--accent);
  background: color-mix(in oklch, var(--accent) 16%, transparent);
  border: 1px solid color-mix(in oklch, var(--accent) 34%, transparent);
}

.block h1,
.block h2 {
  margin: 0 0 10px;
  line-height: 1.3;
}

.block h1 {
  font-size: clamp(1.55rem, 3vw, 2.3rem);
  font-weight: 900;
}

.block h2 {
  font-size: clamp(1.2rem, 2.1vw, 1.68rem);
  font-weight: 800;
}

.block p {
  margin: 0 0 16px;
  color: var(--muted);
  max-width: 70ch;
}

.items-stack {
  display: grid;
  gap: 10px;
  margin-bottom: 16px;
}

.items-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 12px;
  margin-bottom: 16px;
}

.item {
  padding: 14px 16px;
  border-radius: 14px;
  background: linear-gradient(180deg, var(--surface-2), var(--surface));
  border: 1px solid var(--border);
  border-inline-start: 4px solid var(--accent);
  font-weight: 600;
}

.cta {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 11px 18px;
  border-radius: 12px;
  border: 0;
  text-decoration: none;
  background: linear-gradient(135deg, var(--accent), var(--accent-2));
  color: var(--accent-ink);
  font-weight: 800;
  font-size: 0.92rem;
  cursor: pointer;
  box-shadow: 0 10px 24px var(--glow);
}

form {
  display: grid;
  gap: 12px;
  max-width: 480px;
  margin-bottom: 12px;
}

input,
textarea {
  width: 100%;
  padding: 11px 13px;
  border-radius: 12px;
  border: 1px solid var(--border);
  background: var(--surface-2);
  color: var(--text);
  font-size: 0.92rem;
}

.form-note {
  margin: 0;
  font-size: 0.88rem;
  font-weight: 800;
  color: var(--accent);
}
`;
}

export function compileRuntimeScript() {
  return `document.querySelectorAll("[data-contact-form]").forEach((form) => {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const note = form.querySelector("[data-form-note]");
    if (note) note.textContent = "تم استلام رسالتك بنجاح.";
    form.reset();
  });
});
`;
}

export function compileDataJson(state, visibleSections) {
  const presetInfo = STARTER_PRESETS[state.presetId] || STARTER_PRESETS.landing;
  return JSON.stringify(
    {
      compilerVersion: COMPILER_VERSION,
      siteTitle: state.siteTitle,
      preset: presetInfo.title,
      accent: state.accent,
      bg: state.bg,
      fontPreset: state.fontPreset,
      sections: visibleSections
    },
    null,
    2
  );
}

export function compileProject(rawState) {
  const state = normalizeState(rawState);
  const visibleSections = state.sections.filter((sec) => sec.visible !== false);

  const navLinks = visibleSections
    .map((sec, idx) => {
      const id = slugifyAnchor(sec.id, `sec-${idx + 1}`);
      return `<a href="#${escapeAttr(id)}">${escapeHtml(sec.heading || SECTION_LABELS[sec.type] || `قسم ${idx + 1}`)}</a>`;
    })
    .join("\n      ");

  const sectionsHtml = visibleSections
    .map((sec, idx) => {
      const id = slugifyAnchor(sec.id, `sec-${idx + 1}`);
      const hTag = sec.type === "hero" ? "h1" : "h2";
      const layout = sec.layout || LAYOUT_MODES.STACKED;
      const listClass = layout === LAYOUT_MODES.GRID ? "items-grid" : "items-stack";
      const label = SECTION_LABELS[sec.type] || sec.type;

      const itemsHtml =
        sec.type !== "contact" && Array.isArray(sec.items) && sec.items.length
          ? `<div class="${listClass}">${sec.items.map((it) => `<div class="item">${escapeHtml(it)}</div>`).join("")}</div>`
          : "";

      const contactHtml =
        sec.type === "contact"
          ? `<form data-contact-form>
               <input type="text" placeholder="الاسم" required />
               <textarea placeholder="الرسالة" required></textarea>
               <button class="cta" type="submit">${escapeHtml(sec.cta || "إرسال")}</button>
               <p class="form-note" data-form-note></p>
             </form>`
          : "";

      const ctaHtml =
        sec.type !== "contact" && sec.cta
          ? `<a class="cta" href="#${escapeAttr(id)}">${escapeHtml(sec.cta)}</a>`
          : "";

      return `<section id="${escapeAttr(id)}" class="block" data-type="${escapeAttr(sec.type)}" data-layout="${escapeAttr(layout)}">
  <span class="tag">${escapeHtml(label)}</span>
  <${hTag}>${escapeHtml(sec.heading)}</${hTag}>
  <p>${escapeHtml(sec.body)}</p>
  ${itemsHtml}
  ${contactHtml}
  ${ctaHtml}
</section>`;
    })
    .join("\n");

  const css = compileStylesheet(state);
  const js = compileRuntimeScript();
  const dataJson = compileDataJson(state, visibleSections);

  const html = `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(state.siteTitle)}</title>
  <link rel="stylesheet" href="styles.css" />
</head>
<body>
  <main class="wrap">
    <nav class="nav">
      ${renderBrandLogoMarkup(state.siteTitle)}
      <div class="nav-links">
      ${navLinks}
      </div>
    </nav>
${sectionsHtml}
  </main>
  <script type="module" src="app.js"></script>
</body>
</html>`;

  const previewDoc = `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(state.siteTitle)}</title>
  <style>${css}</style>
</head>
<body>
  <main class="wrap">
    <nav class="nav">
      ${renderBrandLogoMarkup(state.siteTitle)}
      <div class="nav-links">
      ${navLinks}
      </div>
    </nav>
${sectionsHtml}
  </main>
  <script>${js}</script>
</body>
</html>`;

  return {
    files: {
      "index.html": html,
      "styles.css": css,
      "app.js": js,
      "data.json": dataJson
    },
    previewDoc
  };
}
