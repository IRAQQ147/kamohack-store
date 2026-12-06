import {
  FONT_PRESETS,
  LAYOUT_MODES,
  SECTION_LABELS,
  STARTER_PRESETS,
  normalizeState
} from "./state.js";

function esc(str) {
  return String(str ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function slug(text, fallback = "sec") {
  const s = String(text ?? "")
    .trim()
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s_-]/gu, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
  return s || fallback;
}

function brandLogo(title) {
  return `<div class="brand">
    <span class="brand-hex" aria-hidden="true"></span>
    <span>${esc(title)}</span>
  </div>`;
}

function splitPair(line, idx) {
  const raw = String(line ?? "").trim();
  const seps = [" — ", " - ", " – "];
  for (const sep of seps) {
    const pos = raw.indexOf(sep);
    if (pos > 0 && pos < raw.length - 1) {
      return {
        head: raw.slice(0, pos).trim(),
        sub: raw.slice(pos + sep.length).trim()
      };
    }
  }
  return { head: `0${idx + 1}`, sub: raw };
}

export function compileProject(rawState) {
  const state = normalizeState(rawState);
  const visibleSections = state.sections.filter((s) => s.visible !== false);
  const fontStack = (FONT_PRESETS[state.fontPreset] || FONT_PRESETS.system).stack;

  const css = `:root {
  --bg-dark: ${state.bg};
  --bg-light: #f5f1ea;
  --accent: ${state.accent};
  --accent-soft: color-mix(in oklab, var(--accent) 16%, transparent);
  --surface-dark: color-mix(in oklab, #ffffff 6%, var(--bg-dark));
  --surface-dark-2: color-mix(in oklab, #ffffff 11%, var(--bg-dark));
  --surface-light: #ffffff;
  --ink-dark: #f8fafc;
  --muted-dark: #cbd5e1;
  --ink-light: #12151c;
  --muted-light: #4b5563;
  --line-dark: rgba(255, 255, 255, 0.12);
  --line-light: rgba(18, 21, 28, 0.12);
  --font: ${fontStack};
  --ease-smooth: cubic-bezier(0.22, 1, 0.36, 1);
}

*, *::before, *::after {
  box-sizing: border-box;
  font-family: var(--font);
}

html {
  scroll-behavior: smooth;
}

body {
  margin: 0;
  background: var(--bg-dark);
  color: var(--ink-dark);
  line-height: 1.65;
  overflow-x: clip;
}

.nav {
  position: sticky;
  top: 0;
  z-index: 30;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 14px 24px;
  background: color-mix(in oklab, var(--bg-dark) 88%, transparent);
  border-bottom: 1px solid var(--line-dark);
  backdrop-filter: blur(12px);
}

.brand {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-weight: 900;
  font-size: 1.05rem;
  color: var(--ink-dark);
}

.brand-hex {
  width: 14px;
  height: 14px;
  transform: rotate(45deg);
  border: 2px solid var(--accent);
  background: var(--accent-soft);
}

.nav-links {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.nav-links a {
  text-decoration: none;
  color: var(--muted-dark);
  font-size: 0.85rem;
  font-weight: 700;
  padding: 6px 12px;
  border-radius: 999px;
  border: 1px solid transparent;
  transition: color 0.25s var(--ease-smooth), border-color 0.25s var(--ease-smooth), background 0.25s var(--ease-smooth), transform 0.25s var(--ease-smooth);
}

.nav-links a:hover {
  color: var(--accent);
  border-color: color-mix(in oklab, var(--accent) 45%, transparent);
  background: var(--surface-dark-2);
  transform: translateY(-1px);
}

.sec {
  position: relative;
  padding: 64px 22px;
  transition: background 0.35s var(--ease-smooth), color 0.35s var(--ease-smooth);
}

.sec-tone-dark {
  background:
    radial-gradient(circle at 85% 15%, color-mix(in oklab, var(--accent) 16%, transparent), transparent 45%),
    var(--bg-dark);
  color: var(--ink-dark);
  border-bottom: 1px solid var(--line-dark);
}

.sec-tone-light {
  background:
    radial-gradient(circle at 15% 15%, color-mix(in oklab, var(--accent) 12%, transparent), transparent 45%),
    var(--bg-light);
  color: var(--ink-light);
  border-bottom: 1px solid var(--line-light);
}

.sec-inner {
  max-width: 1040px;
  margin: 0 auto;
}

.reveal {
  opacity: 0;
  transform: translateY(22px);
  transition: opacity 0.65s var(--ease-smooth), transform 0.65s var(--ease-smooth);
}

.reveal.is-visible {
  opacity: 1;
  transform: translateY(0);
}

.eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 0.78rem;
  font-weight: 800;
  letter-spacing: 0.04em;
  color: var(--accent);
  margin-bottom: 12px;
}

.eyebrow::before {
  content: "";
  width: 18px;
  height: 2px;
  background: var(--accent);
}

.sec h1, .sec h2 {
  margin: 0 0 14px;
  line-height: 1.22;
}

.sec h1 {
  font-size: clamp(1.9rem, 4.2vw, 3.1rem);
  font-weight: 900;
}

.sec h2 {
  font-size: clamp(1.4rem, 2.6vw, 2.15rem);
  font-weight: 800;
}

.lead {
  margin: 0 0 24px;
  max-width: 66ch;
  font-size: 0.98rem;
}

.sec-tone-dark .lead { color: var(--muted-dark); }
.sec-tone-light .lead { color: var(--muted-light); }

.filter-bar {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 20px;
}

.filter-btn {
  border: 1px solid currentColor;
  background: transparent;
  color: inherit;
  opacity: 0.72;
  padding: 6px 14px;
  border-radius: 999px;
  font-size: 0.82rem;
  font-weight: 800;
  cursor: pointer;
  transition: all 0.22s var(--ease-smooth);
}

.filter-btn.active,
.filter-btn:hover {
  opacity: 1;
  background: var(--accent);
  border-color: var(--accent);
  color: #111318;
}

.items-stack {
  display: grid;
  gap: 12px;
  margin-bottom: 22px;
}

.items-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(230px, 1fr));
  gap: 14px;
  margin-bottom: 22px;
}

.card {
  border-radius: 16px;
  padding: 18px;
  transition: transform 0.28s var(--ease-smooth), border-color 0.28s var(--ease-smooth), box-shadow 0.28s var(--ease-smooth);
}

.sec-tone-dark .card {
  background: var(--surface-dark);
  border: 1px solid var(--line-dark);
}

.sec-tone-light .card {
  background: var(--surface-light);
  border: 1px solid var(--line-light);
  box-shadow: 0 10px 28px rgba(18, 21, 28, 0.06);
}

.card:hover {
  transform: translateY(-4px);
  border-color: var(--accent);
}

.card.is-filtered-out {
  display: none;
}

.stat-num {
  font-size: 1.7rem;
  font-weight: 900;
  color: var(--accent);
  margin-bottom: 4px;
}

.cap-row {
  cursor: pointer;
}

.cap-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  font-weight: 800;
  font-size: 1rem;
}

.cap-num {
  color: var(--accent);
  font-weight: 900;
  margin-inline-end: 8px;
}

.cap-body {
  margin-top: 8px;
  font-size: 0.9rem;
  opacity: 0.88;
}

.btn-gold {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 11px 20px;
  border-radius: 10px;
  border: 0;
  text-decoration: none;
  background: var(--accent);
  color: #111318;
  font-weight: 800;
  font-size: 0.9rem;
  cursor: pointer;
  transition: transform 0.22s var(--ease-smooth), filter 0.22s var(--ease-smooth);
}

.btn-gold:hover {
  transform: translateY(-2px);
  filter: brightness(1.06);
}

.contact-wrap {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.3fr);
  gap: 20px;
  align-items: start;
}

@media (max-width: 780px) {
  .contact-wrap { grid-template-columns: 1fr; }
}

.info-box {
  padding: 14px 16px;
  border-radius: 12px;
  background: var(--surface-dark);
  border: 1px solid var(--line-dark);
  margin-bottom: 10px;
  font-size: 0.9rem;
}

form {
  display: grid;
  gap: 12px;
}

input, textarea {
  width: 100%;
  padding: 11px 13px;
  border-radius: 10px;
  border: 1px solid var(--line-dark);
  background: var(--surface-dark-2);
  color: var(--ink-dark);
  font-size: 0.9rem;
}

.note {
  margin: 0;
  font-size: 0.88rem;
  font-weight: 800;
  color: var(--accent);
}

footer {
  padding: 20px 24px;
  background: var(--bg-dark);
  color: var(--muted-dark);
  border-top: 1px solid var(--line-dark);
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 10px;
  font-size: 0.84rem;
}
`;

  const navLinks = visibleSections
    .map((sec, i) => {
      const id = slug(sec.id, `sec-${i + 1}`);
      return `<a href="#${esc(id)}">${esc(SECTION_LABELS[sec.type] || sec.heading || `قسم ${i + 1}`)}</a>`;
    })
    .join("\n      ");

  const sectionsHtml = visibleSections
    .map((sec, i) => {
      const id = slug(sec.id, `sec-${i + 1}`);
      const toneClass = i % 2 === 1 ? "sec-tone-light" : "sec-tone-dark";
      const hTag = sec.type === "hero" ? "h1" : "h2";
      const layout = sec.layout || LAYOUT_MODES.STACKED;
      const listClass = layout === LAYOUT_MODES.GRID ? "items-grid" : "items-stack";
      const label = SECTION_LABELS[sec.type] || sec.type;

      let filterBar = "";
      if (sec.type === "gallery" && sec.items.length) {
        filterBar = `<div class="filter-bar" data-gallery-filters>
          <button type="button" class="filter-btn active" data-filter="all">الكل</button>
          <button type="button" class="filter-btn" data-filter="شركات">مواقع شركات</button>
          <button type="button" class="filter-btn" data-filter="متاجر">متاجر رقمية</button>
          <button type="button" class="filter-btn" data-filter="منصات">منصات ولوحات</button>
        </div>`;
      }

      let bodyContent = "";
      if (sec.type === "contact") {
        const infoCards = (sec.items || [])
          .map((line) => `<div class="info-box">${esc(line)}</div>`)
          .join("\n");
        bodyContent = `<div class="contact-wrap">
          <div>${infoCards}</div>
          <form data-site-form>
            <input type="text" placeholder="الاسم الكامل" required />
            <input type="email" placeholder="البريد الإلكتروني" required />
            <textarea placeholder="اكتب فكرة الموقع أو المزايا المطلوبة..." required></textarea>
            <button class="btn-gold" type="submit">${esc(sec.cta || "إرسال طلب الموقع")}</button>
            <p class="note" data-form-note></p>
          </form>
        </div>`;
      } else if (Array.isArray(sec.items) && sec.items.length) {
        if (sec.type === "about" || sec.type === "standards") {
          bodyContent = `<div class="${listClass}">${sec.items
            .map((it, idx) => {
              const p = splitPair(it, idx);
              return `<article class="card"><div class="stat-num">${esc(p.head)}</div><div>${esc(p.sub)}</div></article>`;
            })
            .join("\n")}</div>`;
        } else if (sec.type === "capabilities") {
          bodyContent = `<div class="${listClass}">${sec.items
            .map((it, idx) => {
              const colonPos = it.indexOf(":");
              const titlePart = colonPos > 0 ? it.slice(0, colonPos).trim() : it;
              const descPart = colonPos > 0 ? it.slice(colonPos + 1).trim() : "تفاصيل متكاملة ضمن مرحلة البناء والتجهيز.";
              return `<article class="card cap-row" data-cap-toggle>
                <div class="cap-head"><span><span class="cap-num">0${idx + 1}</span>${esc(titlePart)}</span><span>+</span></div>
                <div class="cap-body">${esc(descPart)}</div>
              </article>`;
            })
            .join("\n")}</div>`;
        } else {
          bodyContent = `<div class="${listClass}">${sec.items
            .map((it, idx) => {
              const p = splitPair(it, idx);
              return `<article class="card" data-filter-text="${esc(it)}"><div class="cap-head">${esc(p.head)}</div><p class="lead" style="margin:8px 0 0;">${esc(p.sub)}</p></article>`;
            })
            .join("\n")}</div>`;
        }
      }

      const ctaBtn =
        sec.type !== "contact" && sec.cta
          ? `<div style="margin-top:8px;"><a class="btn-gold" href="#${esc(id)}">${esc(sec.cta)}</a></div>`
          : "";

      return `<section id="${esc(id)}" class="sec ${toneClass}" data-type="${esc(sec.type)}" data-layout="${esc(layout)}">
  <div class="sec-inner reveal">
    <div class="eyebrow">${esc(label)}</div>
    <${hTag}>${esc(sec.heading)}</${hTag}>
    <p class="lead">${esc(sec.body)}</p>
    ${filterBar}
    ${bodyContent}
    ${ctaBtn}
  </div>
</section>`;
    })
    .join("\n");

  const js = `const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

document.querySelectorAll("[data-cap-toggle]").forEach((card) => {
  card.addEventListener("click", () => {
    const body = card.querySelector(".cap-body");
    if (body) {
      body.style.display = body.style.display === "none" ? "block" : "none";
    }
  });
});

document.querySelectorAll("[data-gallery-filters]").forEach((bar) => {
  const section = bar.closest("section");
  const cards = section ? Array.from(section.querySelectorAll("[data-filter-text]")) : [];
  bar.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      bar.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const key = btn.getAttribute("data-filter") || "all";
      cards.forEach((card) => {
        const text = card.getAttribute("data-filter-text") || "";
        const match = key === "all" || text.includes(key);
        card.classList.toggle("is-filtered-out", !match);
      });
    });
  });
});

document.querySelectorAll("[data-site-form]").forEach((form) => {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const note = form.querySelector("[data-form-note]");
    if (note) note.textContent = "تم استلام طلب الموقع بنجاح.";
    form.reset();
  });
});
`;

  const presetTitle = (STARTER_PRESETS[state.presetId] || STARTER_PRESETS.webstudio).title;
  const dataJson = JSON.stringify(
    {
      siteTitle: state.siteTitle,
      preset: presetTitle,
      accent: state.accent,
      bg: state.bg,
      fontPreset: state.fontPreset,
      sections: visibleSections
    },
    null,
    2
  );

  const footerHtml = `<footer>
    <span>${esc(state.siteTitle)} — ${esc(presetTitle)}</span>
    <span>الأقسام الظاهرة: ${visibleSections.length} | اللون: ${esc(state.accent)}</span>
  </footer>`;

  const html = `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${esc(state.siteTitle)}</title>
  <link rel="stylesheet" href="styles.css" />
</head>
<body>
  <nav class="nav">
    ${brandLogo(state.siteTitle)}
    <div class="nav-links">
    ${navLinks}
    </div>
  </nav>
  <main>
${sectionsHtml}
  </main>
  ${footerHtml}
  <script type="module" src="app.js"></script>
</body>
</html>`;

  const previewDoc = `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${esc(state.siteTitle)}</title>
  <style>${css}</style>
</head>
<body>
  <nav class="nav">
    ${brandLogo(state.siteTitle)}
    <div class="nav-links">
    ${navLinks}
    </div>
  </nav>
  <main>
${sectionsHtml}
  </main>
  ${footerHtml}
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
