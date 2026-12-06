import {
  FONT_PRESETS,
  LAYOUT_MODES,
  SECTION_LABELS,
  STARTER_PRESETS,
  normalizeState
} from "./state.js";

export const COMPILER_VERSION = "3.0.0-enterprise";
export const TARGET_LINE_BUDGET = 1200;

export const BUTTON_STYLES = Object.freeze({
  SOLID: "solid",
  OUTLINE: "outline",
  SOFT: "soft"
});

export const CARD_STYLES = Object.freeze({
  ELEVATED: "elevated",
  BORDERED: "bordered",
  GLASS: "glass"
});

export const COMPILER_DEFAULTS = Object.freeze({
  lang: "ar",
  dir: "rtl",
  maxWidth: "1080px",
  buttonStyle: BUTTON_STYLES.SOLID,
  cardStyle: CARD_STYLES.ELEVATED,
  showNavbar: true,
  showFooter: true,
  includeManifest: true,
  includeRobots: true
});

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
  const preset = FONT_PRESETS[presetId];
  return preset ? preset.stack : FONT_PRESETS.system.stack;
}

export function resolveButtonStyle(style) {
  return Object.values(BUTTON_STYLES).includes(style)
    ? style
    : COMPILER_DEFAULTS.buttonStyle;
}

export function resolveCardStyle(style) {
  return Object.values(CARD_STYLES).includes(style)
    ? style
    : COMPILER_DEFAULTS.cardStyle;
}

export function parseFaqPair(line, index) {
  const raw = String(line ?? "").trim();
  const separators = [" — ", " - ", " – ", " : ", "؟", "?"];
  for (const sep of separators) {
    const idx = raw.indexOf(sep);
    if (idx > 0 && idx < raw.length - 1) {
      const qEnd = sep === "؟" || sep === "?" ? idx + 1 : idx;
      const question = raw.slice(0, qEnd).trim();
      const answer = raw.slice(idx + sep.length).trim();
      if (question && answer) {
        return { question, answer };
      }
    }
  }
  return {
    question: `سؤال ${index + 1}: ${raw}`,
    answer: "تفاصيل إضافية متاحة عند التواصل المباشر أو مراجعة دليل الاستخدام."
  };
}

export function parsePricingLine(line, index) {
  const raw = String(line ?? "").trim();
  const parts = raw.split(/\s+[—–-]\s+/);
  if (parts.length >= 2) {
    return {
      title: parts[0].trim(),
      detail: parts.slice(1).join(" — ").trim(),
      featured: index === 1
    };
  }
  return {
    title: `باقة ${index + 1}`,
    detail: raw,
    featured: index === 1
  };
}

export function parseContactLine(line) {
  const raw = String(line ?? "").trim();
  const colonIdx = raw.indexOf(":");
  if (colonIdx > 0 && colonIdx < raw.length - 1) {
    return {
      label: raw.slice(0, colonIdx).trim(),
      value: raw.slice(colonIdx + 1).trim()
    };
  }
  return {
    label: "معلومة",
    value: raw
  };
}

export function buildDesignTokensCss(state, options = {}) {
  const fontStack = resolveFontStack(state.fontPreset);
  const maxWidth = options.maxWidth || COMPILER_DEFAULTS.maxWidth;

  return `:root {
  /* ألوان وهوية المشروع */
  --bg: ${state.bg};
  --accent: ${state.accent};
  --accent-secondary: #2dd4bf;
  --font-sans: ${fontStack};
  --container-max: ${maxWidth};

  /* أسطح متدرجة بالاعتماد على color-mix */
  --surface-1: color-mix(in oklab, #ffffff 5%, var(--bg));
  --surface-2: color-mix(in oklab, #ffffff 10%, var(--bg));
  --surface-3: color-mix(in oklab, #ffffff 15%, var(--bg));
  --surface-glass: color-mix(in oklab, var(--surface-1) 82%, transparent);

  /* النصوص والحدود */
  --text-primary: #f8fafc;
  --text-secondary: #cbd5e1;
  --text-muted: #94a3b8;
  --accent-ink: #041824;

  --border-subtle: color-mix(in oklab, #ffffff 14%, transparent);
  --border-strong: color-mix(in oklab, var(--accent) 42%, var(--border-subtle));

  /* التوهج والظلال والزوايا */
  --accent-glow: color-mix(in oklch, var(--accent) 28%, transparent);
  --accent-soft: color-mix(in oklch, var(--accent) 14%, transparent);
  --shadow-card: 0 18px 44px rgba(2, 6, 23, 0.34);
  --shadow-float: 0 26px 64px rgba(2, 6, 23, 0.52);

  --radius-sm: 10px;
  --radius-md: 14px;
  --radius-lg: 20px;
  --radius-xl: 26px;
  --radius-pill: 999px;

  --ease-out: cubic-bezier(0.22, 1, 0.36, 1);
  --ease-spring: cubic-bezier(0.34, 1.56, 0.64, 1);
}`;
}

export function buildBaseStylesCss() {
  return `*,
*::before,
*::after {
  box-sizing: border-box;
  font-family: var(--font-sans);
}

html {
  scroll-behavior: smooth;
  scrollbar-gutter: stable;
}

body {
  margin: 0;
  min-height: 100dvh;
  color: var(--text-primary);
  background-color: var(--bg);
  background-image:
    radial-gradient(circle at 12% 8%, color-mix(in oklch, var(--accent) 18%, transparent), transparent 38%),
    radial-gradient(circle at 88% 14%, color-mix(in oklch, var(--accent-secondary) 14%, transparent), transparent 42%),
    radial-gradient(circle at 50% 100%, color-mix(in oklch, var(--accent) 10%, transparent), transparent 48%);
  line-height: 1.65;
  overflow-x: clip;
  -webkit-font-smoothing: antialiased;
}

a {
  color: inherit;
}

button,
input,
textarea,
select {
  font: inherit;
  color: inherit;
}

:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

.site-shell {
  max-width: var(--container-max);
  margin: 0 auto;
  padding: 24px 18px 64px;
  display: grid;
  gap: 24px;
}

@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}`;
}

export function buildNavigationAndFooterCss() {
  return `.site-nav {
  position: sticky;
  top: 12px;
  z-index: 20;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  padding: 14px 20px;
  border-radius: var(--radius-lg);
  background: var(--surface-glass);
  border: 1px solid var(--border-subtle);
  backdrop-filter: blur(14px) saturate(135%);
  -webkit-backdrop-filter: blur(14px) saturate(135%);
  box-shadow: var(--shadow-card);
}

.site-brand {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-weight: 900;
  font-size: 1.06rem;
  letter-spacing: -0.01em;
}

.site-brand-dot {
  width: 10px;
  height: 10px;
  border-radius: var(--radius-pill);
  background: var(--accent);
  box-shadow: 0 0 14px var(--accent);
}

.site-nav-links {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
}

.site-nav-links a {
  text-decoration: none;
  font-size: 0.86rem;
  font-weight: 700;
  color: var(--text-secondary);
  padding: 7px 12px;
  border-radius: var(--radius-sm);
  border: 1px solid transparent;
  transition: color 0.18s var(--ease-out), background 0.18s var(--ease-out), border-color 0.18s var(--ease-out);
}

.site-nav-links a:hover {
  color: var(--accent);
  background: var(--surface-2);
  border-color: var(--border-subtle);
}

.site-footer {
  margin-top: 8px;
  padding: 20px 24px;
  border-radius: var(--radius-lg);
  background: var(--surface-1);
  border: 1px solid var(--border-subtle);
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  color: var(--text-muted);
  font-size: 0.86rem;
}

.site-footer-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}`;
}

export function buildSectionsAndComponentsCss(buttonStyle, cardStyle) {
  const cardSurfaceRule =
    cardStyle === CARD_STYLES.GLASS
      ? `background: color-mix(in oklab, var(--surface-1) 72%, transparent); backdrop-filter: blur(12px);`
      : cardStyle === CARD_STYLES.BORDERED
      ? `background: var(--surface-1); border-color: var(--border-strong);`
      : `background: linear-gradient(180deg, var(--surface-2), var(--surface-1));`;

  const btnRule =
    buttonStyle === BUTTON_STYLES.OUTLINE
      ? `background: transparent; color: var(--accent); border: 1.5px solid var(--accent); box-shadow: none;`
      : buttonStyle === BUTTON_STYLES.SOFT
      ? `background: var(--accent-soft); color: var(--accent); border: 1px solid color-mix(in oklab, var(--accent) 35%, transparent); box-shadow: none;`
      : `background: linear-gradient(135deg, var(--accent), color-mix(in oklch, var(--accent) 78%, var(--accent-secondary))); color: var(--accent-ink); border: 0; box-shadow: 0 10px 24px var(--accent-glow);`;

  return `.section-block {
  container-type: inline-size;
  ${cardSurfaceRule}
  border-width: 1px;
  border-style: solid;
  border-color: var(--border-subtle);
  border-radius: var(--radius-xl);
  padding: clamp(22px, 4vw, 38px);
  box-shadow: var(--shadow-card);
  transition: border-color 0.22s var(--ease-out), transform 0.22s var(--ease-out);
}

.section-block:hover {
  border-color: var(--border-strong);
}

.section-block[data-type="hero"] {
  background:
    radial-gradient(circle at 92% 12%, color-mix(in oklch, var(--accent) 22%, transparent), transparent 46%),
    linear-gradient(160deg, var(--surface-2), var(--surface-1));
  border-color: var(--border-strong);
}

.section-block[data-layout="compact"] {
  padding: clamp(18px, 2.5vw, 24px);
}

.section-kicker {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 11px;
  margin-bottom: 12px;
  border-radius: var(--radius-pill);
  font-size: 0.76rem;
  font-weight: 800;
  color: var(--accent);
  background: var(--accent-soft);
  border: 1px solid color-mix(in oklab, var(--accent) 30%, transparent);
}

.section-block h1,
.section-block h2 {
  margin: 0 0 12px;
  line-height: 1.28;
  letter-spacing: -0.015em;
}

.section-block h1 {
  font-size: clamp(1.65rem, 3.4vw, 2.55rem);
  font-weight: 900;
}

.section-block h2 {
  font-size: clamp(1.25rem, 2.2vw, 1.75rem);
  font-weight: 800;
}

.section-lead {
  margin: 0 0 20px;
  max-width: 68ch;
  color: var(--text-secondary);
  font-size: clamp(0.95rem, 1.2vw, 1.05rem);
}

.items-stack {
  display: grid;
  gap: 12px;
  margin-bottom: 20px;
}

.items-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 14px;
  margin-bottom: 20px;
}

@container (max-width: 720px) {
  .items-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@container (max-width: 480px) {
  .items-grid {
    grid-template-columns: 1fr;
  }
}

.item-card {
  padding: 16px 18px;
  border-radius: var(--radius-md);
  background: var(--surface-1);
  border: 1px solid var(--border-subtle);
  transition: transform 0.18s var(--ease-spring), border-color 0.2s var(--ease-out), background 0.2s var(--ease-out);
}

.item-card:hover {
  transform: translateY(-2px);
  border-color: var(--border-strong);
  background: var(--surface-2);
}

.item-card.featured {
  border-color: var(--accent);
  box-shadow: 0 0 0 1px color-mix(in oklch, var(--accent) 25%, transparent), var(--shadow-card);
}

.item-badge {
  display: inline-block;
  margin-bottom: 8px;
  padding: 2px 9px;
  border-radius: var(--radius-pill);
  font-size: 0.72rem;
  font-weight: 800;
  color: var(--accent);
  background: var(--accent-soft);
}

.item-title {
  margin: 0 0 6px;
  font-size: 0.98rem;
  font-weight: 800;
  color: var(--text-primary);
}

.item-desc {
  margin: 0;
  font-size: 0.9rem;
  color: var(--text-secondary);
}

.cta-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
  margin-top: 6px;
}

.cta-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 11px 20px;
  border-radius: var(--radius-md);
  font-weight: 800;
  font-size: 0.92rem;
  cursor: pointer;
  text-decoration: none;
  ${btnRule}
  transition: transform 0.16s var(--ease-spring), filter 0.18s var(--ease-out), background 0.18s var(--ease-out);
}

.cta-btn:hover {
  transform: translateY(-1px);
  filter: brightness(1.06);
}

.cta-btn:active {
  transform: scale(0.98);
}

.contact-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.35fr) minmax(0, 1fr);
  gap: 18px;
  align-items: start;
}

@container (max-width: 680px) {
  .contact-grid {
    grid-template-columns: 1fr;
  }
}

.contact-form {
  display: grid;
  gap: 12px;
}

.field-group {
  display: grid;
  gap: 6px;
}

.field-group label {
  font-size: 0.84rem;
  font-weight: 700;
  color: var(--text-secondary);
}

.field-group input,
.field-group textarea {
  width: 100%;
  padding: 11px 14px;
  border-radius: var(--radius-md);
  border: 1px solid var(--border-subtle);
  background: var(--surface-2);
  color: var(--text-primary);
  font-size: 0.92rem;
  transition: border-color 0.18s var(--ease-out), box-shadow 0.18s var(--ease-out);
}

.field-group input:focus,
.field-group textarea:focus {
  border-color: var(--accent);
  box-shadow: 0 0 0 3px var(--accent-glow);
}

.field-group textarea {
  min-height: 110px;
  resize: vertical;
}

.form-status {
  margin: 4px 0 0;
  min-height: 1.3em;
  font-size: 0.88rem;
  font-weight: 800;
  color: var(--accent);
}

.contact-channels {
  display: grid;
  gap: 10px;
}

.channel-card {
  padding: 14px 16px;
  border-radius: var(--radius-md);
  background: var(--surface-1);
  border: 1px solid var(--border-subtle);
}

.channel-label {
  display: block;
  font-size: 0.78rem;
  font-weight: 700;
  color: var(--text-muted);
  margin-bottom: 4px;
}

.channel-value {
  font-size: 0.92rem;
  font-weight: 800;
  color: var(--text-primary);
}`;
}

export function compileStylesheet(state, options = {}) {
  const clean = normalizeState(state);
  const buttonStyle = resolveButtonStyle(options.buttonStyle);
  const cardStyle = resolveCardStyle(options.cardStyle);

  return [
    "/* Generated by Modular Site Compiler v" + COMPILER_VERSION + " */",
    buildDesignTokensCss(clean, options),
    buildBaseStylesCss(),
    buildNavigationAndFooterCss(),
    buildSectionsAndComponentsCss(buttonStyle, cardStyle)
  ].join("\n\n");
}

export function renderItemsMarkup(section) {
  if (!Array.isArray(section.items) || section.items.length === 0) {
    return "";
  }

  const layout = section.layout || LAYOUT_MODES.STACKED;
  const containerClass = layout === LAYOUT_MODES.GRID ? "items-grid" : "items-stack";

  if (section.type === "pricing") {
    const cards = section.items
      .map((item, idx) => {
        const parsed = parsePricingLine(item, idx);
        const badge = parsed.featured
          ? `<span class="item-badge">الأكثر طلباً</span>`
          : `<span class="item-badge">خطة ${idx + 1}</span>`;
        const featClass = parsed.featured ? "item-card featured" : "item-card";
        return `<article class="${featClass}">
  ${badge}
  <h3 class="item-title">${escapeHtml(parsed.title)}</h3>
  <p class="item-desc">${escapeHtml(parsed.detail)}</p>
</article>`;
      })
      .join("\n");
    return `<div class="${containerClass}">\n${cards}\n</div>`;
  }

  if (section.type === "faq") {
    const cards = section.items
      .map((item, idx) => {
        const parsed = parseFaqPair(item, idx);
        return `<article class="item-card">
  <h3 class="item-title">${escapeHtml(parsed.question)}</h3>
  <p class="item-desc">${escapeHtml(parsed.answer)}</p>
</article>`;
      })
      .join("\n");
    return `<div class="${containerClass}">\n${cards}\n</div>`;
  }

  const cards = section.items
    .map((item, idx) => {
      return `<article class="item-card">
  <span class="item-badge">0${idx + 1}</span>
  <p class="item-desc">${escapeHtml(item)}</p>
</article>`;
    })
    .join("\n");

  return `<div class="${containerClass}">\n${cards}\n</div>`;
}

export function renderContactMarkup(section) {
  const submitLabel = escapeHtml(section.cta || "إرسال الرسالة");
  const channels = Array.isArray(section.items) && section.items.length > 0
    ? section.items
        .map((line) => {
          const ch = parseContactLine(line);
          return `<div class="channel-card">
  <span class="channel-label">${escapeHtml(ch.label)}</span>
  <span class="channel-value">${escapeHtml(ch.value)}</span>
</div>`;
        })
        .join("\n")
    : `<div class="channel-card">
  <span class="channel-label">التواصل</span>
  <span class="channel-value">متاح عبر النموذج المباشر</span>
</div>`;

  return `<div class="contact-grid">
  <form class="contact-form" data-site-form novalidate>
    <div class="field-group">
      <label for="sender-${escapeAttr(section.id)}">الاسم الكامل</label>
      <input id="sender-${escapeAttr(section.id)}" name="name" type="text" placeholder="اكتب اسمك" required />
    </div>
    <div class="field-group">
      <label for="email-${escapeAttr(section.id)}">البريد الإلكتروني</label>
      <input id="email-${escapeAttr(section.id)}" name="email" type="email" placeholder="name@example.com" required />
    </div>
    <div class="field-group">
      <label for="msg-${escapeAttr(section.id)}">تفاصيل الرسالة</label>
      <textarea id="msg-${escapeAttr(section.id)}" name="message" placeholder="اكتب رسالتك هنا..." required></textarea>
    </div>
    <div class="cta-row">
      <button class="cta-btn" type="submit">${submitLabel}</button>
    </div>
    <p class="form-status" data-form-status role="status" aria-live="polite"></p>
  </form>
  <aside class="contact-channels" aria-label="قنوات التواصل">
    ${channels}
  </aside>
</div>`;
}

export function renderSectionMarkup(section, index) {
  const isHero = section.type === "hero";
  const headingTag = isHero ? "h1" : "h2";
  const layout = section.layout || LAYOUT_MODES.STACKED;
  const sectionId = slugifyAnchor(section.id, `section-${index + 1}`);
  const typeLabel = SECTION_LABELS[section.type] || section.type;

  const kicker = !isHero
    ? `<span class="section-kicker">${escapeHtml(typeLabel)}</span>`
    : `<span class="section-kicker">${escapeHtml(typeLabel)}</span>`;

  const bodyHtml = section.body
    ? `<p class="section-lead">${escapeHtml(section.body)}</p>`
    : "";

  const contentHtml =
    section.type === "contact"
      ? renderContactMarkup(section)
      : renderItemsMarkup(section);

  const ctaHtml =
    section.type !== "contact" && section.cta
      ? `<div class="cta-row">
  <a class="cta-btn" href="#${escapeAttr(sectionId)}">${escapeHtml(section.cta)}</a>
</div>`
      : "";

  return `<section id="${escapeAttr(sectionId)}" class="section-block" data-type="${escapeAttr(section.type)}" data-layout="${escapeAttr(layout)}">
  ${kicker}
  <${headingTag}>${escapeHtml(section.heading)}</${headingTag}>
  ${bodyHtml}
  ${contentHtml}
  ${ctaHtml}
</section>`;
}

export function renderNavbarMarkup(state, visibleSections) {
  if (!visibleSections.length) return "";
  const links = visibleSections
    .map((sec, idx) => {
      const anchor = slugifyAnchor(sec.id, `section-${idx + 1}`);
      const title = sec.heading || SECTION_LABELS[sec.type] || `قسم ${idx + 1}`;
      return `<a href="#${escapeAttr(anchor)}">${escapeHtml(title)}</a>`;
    })
    .join("\n      ");

  return `<header>
    <nav class="site-nav" aria-label="التنقل الرئيسي">
      <div class="site-brand">
        <span class="site-brand-dot" aria-hidden="true"></span>
        <span>${escapeHtml(state.siteTitle)}</span>
      </div>
      <div class="site-nav-links">
      ${links}
      </div>
    </nav>
  </header>`;
}

export function renderFooterMarkup(state, visibleSections) {
  const year = new Date().getFullYear();
  return `<footer class="site-footer">
    <span>${escapeHtml(state.siteTitle)} — جميع الحقوق محفوظة © ${year}</span>
    <div class="site-footer-meta">
      <span>الأقسام الظاهرة: ${visibleSections.length}</span>
      <span>السمة: ${escapeHtml(state.accent)}</span>
    </div>
  </footer>`;
}

export function compileRuntimeScript() {
  return `async function hydrateProjectData() {
  try {
    const response = await fetch("./data.json", { cache: "no-store" });
    if (!response.ok) return;
    const payload = await response.json();
    if (payload && typeof payload.siteTitle === "string" && payload.siteTitle.trim()) {
      document.title = payload.siteTitle.trim();
    }
  } catch {
    // يعمل بسلاسة حتى عند المعاينة المباشرة بدون خادم JSON
  }
}

function bindContactForms() {
  const forms = document.querySelectorAll("[data-site-form]");
  forms.forEach((form) => {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const statusEl = form.querySelector("[data-form-status]");
      const nameInput = form.querySelector('input[name="name"]');
      const messageInput = form.querySelector('textarea[name="message"]');

      const senderName = nameInput ? nameInput.value.trim() : "";
      const messageText = messageInput ? messageInput.value.trim() : "";

      if (!senderName || !messageText) {
        if (statusEl) statusEl.textContent = "يرجى إدخال الاسم ونص الرسالة قبل الإرسال.";
        return;
      }

      if (statusEl) {
        statusEl.textContent = "تم استلام رسالة " + senderName + " بنجاح.";
      }
      form.reset();
    });
  });
}

function bindSmoothAnchors() {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (event) => {
      const targetId = anchor.getAttribute("href")?.slice(1);
      if (!targetId) return;
      const targetEl = document.getElementById(targetId);
      if (targetEl) {
        event.preventDefault();
        targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });
}

hydrateProjectData();
bindContactForms();
bindSmoothAnchors();
`;
}

export function compileDataJson(state, visibleSections) {
  const presetInfo = STARTER_PRESETS[state.presetId] || STARTER_PRESETS.landing;
  return JSON.stringify(
    {
      compilerVersion: COMPILER_VERSION,
      schemaVersion: state.version,
      siteTitle: state.siteTitle,
      preset: {
        id: presetInfo.id,
        title: presetInfo.title
      },
      appearance: {
        accent: state.accent,
        background: state.bg,
        fontPreset: state.fontPreset
      },
      stats: {
        totalSections: state.sections.length,
        visibleSections: visibleSections.length
      },
      sections: visibleSections.map((sec, idx) => ({
        id: sec.id,
        anchor: slugifyAnchor(sec.id, `section-${idx + 1}`),
        type: sec.type,
        label: SECTION_LABELS[sec.type] || sec.type,
        layout: sec.layout,
        heading: sec.heading,
        body: sec.body,
        cta: sec.cta,
        items: [...sec.items]
      }))
    },
    null,
    2
  );
}

export function compileManifestJson(state) {
  return JSON.stringify(
    {
      name: state.siteTitle,
      short_name: state.siteTitle.slice(0, 24),
      lang: COMPILER_DEFAULTS.lang,
      dir: COMPILER_DEFAULTS.dir,
      start_url: "./index.html",
      display: "standalone",
      background_color: state.bg,
      theme_color: state.accent
    },
    null,
    2
  );
}

export function compileRobotsTxt() {
  return ["User-agent: *", "Allow: /", ""].join("\n");
}

export function compileHtmlDocument(state, visibleSections, options = {}) {
  const showNavbar = options.showNavbar ?? COMPILER_DEFAULTS.showNavbar;
  const showFooter = options.showFooter ?? COMPILER_DEFAULTS.showFooter;
  const includeManifest = options.includeManifest ?? COMPILER_DEFAULTS.includeManifest;

  const navHtml = showNavbar ? renderNavbarMarkup(state, visibleSections) : "";
  const footerHtml = showFooter ? renderFooterMarkup(state, visibleSections) : "";
  const bodySectionsHtml = visibleSections
    .map((sec, idx) => renderSectionMarkup(sec, idx))
    .join("\n\n");

  const manifestTag = includeManifest
    ? `\n  <link rel="manifest" href="manifest.webmanifest" />`
    : "";

  return `<!DOCTYPE html>
<html lang="${COMPILER_DEFAULTS.lang}" dir="${COMPILER_DEFAULTS.dir}">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="theme-color" content="${escapeAttr(state.accent)}" />
  <title>${escapeHtml(state.siteTitle)}</title>${manifestTag}
  <link rel="stylesheet" href="styles.css" />
</head>
<body>
  <div class="site-shell">
    ${navHtml}
    <main id="main-content">
      <div style="display:grid;gap:20px;">
${bodySectionsHtml}
      </div>
    </main>
    ${footerHtml}
  </div>
  <script type="module" src="app.js"></script>
</body>
</html>`;
}

export function auditCompiledProject(state, files) {
  const warnings = [];
  const clean = normalizeState(state);
  const visibleCount = clean.sections.filter((s) => s.visible !== false).length;

  if (!clean.siteTitle.trim()) {
    warnings.push("عنوان المشروع فارغ.");
  }
  if (visibleCount === 0) {
    warnings.push("جميع الأقسام مخفية حالياً ولن يظهر محتوى في الصفحة.");
  }
  const hasHero = clean.sections.some((s) => s.type === "hero" && s.visible !== false);
  if (!hasHero) {
    warnings.push("لا يوجد قسم واجهة رئيسية (Hero) ظاهر حالياً.");
  }

  const totalBytes = Object.values(files).reduce(
    (sum, content) => sum + new Blob([String(content ?? "")]).size,
    0
  );

  return {
    ok: warnings.length === 0,
    warnings,
    fileCount: Object.keys(files).length,
    visibleSections: visibleCount,
    totalBytes
  };
}

export function compileProject(rawState, options = {}) {
  const state = normalizeState(rawState);
  const mergedOptions = { ...COMPILER_DEFAULTS, ...options };
  const visibleSections = state.sections.filter((sec) => sec.visible !== false);

  const html = compileHtmlDocument(state, visibleSections, mergedOptions);
  const css = compileStylesheet(state, mergedOptions);
  const js = compileRuntimeScript();
  const dataJson = compileDataJson(state, visibleSections);

  const files = {
    "index.html": html,
    "styles.css": css,
    "app.js": js,
    "data.json": dataJson
  };

  if (mergedOptions.includeManifest) {
    files["manifest.webmanifest"] = compileManifestJson(state);
  }
  if (mergedOptions.includeRobots) {
    files["robots.txt"] = compileRobotsTxt();
  }

  const previewDoc = html
    .replace(
      '<link rel="stylesheet" href="styles.css" />',
      `<style>${css}</style>`
    )
    .replace(
      '<script type="module" src="app.js"></script>',
      `<script type="module">${js}</script>`
    );

  const audit = auditCompiledProject(state, files);

  return {
    compilerVersion: COMPILER_VERSION,
    files,
    previewDoc,
    audit
  };
}
