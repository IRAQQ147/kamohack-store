export const STORAGE_KEY = "MULTI_FILE_SITE_BUILDER_V1";
export const BACKUP_KEY = "MULTI_FILE_SITE_BUILDER_BACKUP_V1";
export const MAX_HISTORY = 40;
export const SCHEMA_VERSION = 2;

const HEX_COLOR_RE = /^#[0-9a-fA-F]{6}$/;

export const LAYOUT_MODES = Object.freeze({
  STACKED: "stacked",
  GRID: "grid",
  COMPACT: "compact"
});

export const FONT_PRESETS = Object.freeze({
  system: Object.freeze({
    id: "system",
    label: "خط النظام القياسي",
    stack: 'system-ui, -apple-system, "Segoe UI", Tahoma, sans-serif'
  }),
  classic: Object.freeze({
    id: "classic",
    label: "خط كلاسيكي واضح",
    stack: 'Tahoma, "Segoe UI", Arial, sans-serif'
  }),
  mono: Object.freeze({
    id: "mono",
    label: "خط تقني برمجي",
    stack: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace'
  })
});

export const SECTION_SCHEMAS = Object.freeze({
  hero: Object.freeze({
    label: "واجهة رئيسية",
    allowCta: true,
    defaultLayout: LAYOUT_MODES.STACKED,
    heading: "أطلق مشروعك ببنية نظيفة وسريعة",
    body: "صفحة مقسمة إلى ملفات مستقلة يسهل تعديلها ونشرها كمشروع ويب متكامل.",
    cta: "ابدأ الآن",
    items: Object.freeze([])
  }),
  features: Object.freeze({
    label: "ميزات",
    allowCta: false,
    defaultLayout: LAYOUT_MODES.GRID,
    heading: "ما الذي يميز البنية؟",
    body: "فصل المحتوى والتصميم والمنطق يمنع تضخم الملف الواحد.",
    cta: "",
    items: Object.freeze([
      "بيانات منفصلة داخل data.json",
      "تنسيق قابل للتوسيع في styles.css",
      "تفاعل خفيف بدون مكتبات ثقيلة"
    ])
  }),
  pricing: Object.freeze({
    label: "باقات",
    allowCta: true,
    defaultLayout: LAYOUT_MODES.GRID,
    heading: "الباقات",
    body: "اختر الخطة المناسبة لحجم الإطلاق.",
    cta: "اطلب الباقة",
    items: Object.freeze([
      "أساسي — صفحة هبوط سريعة",
      "متقدم — صفحات متعددة ونموذج تواصل",
      "مخصص — ربط API ولوحة بيانات"
    ])
  }),
  faq: Object.freeze({
    label: "أسئلة شائعة",
    allowCta: false,
    defaultLayout: LAYOUT_MODES.STACKED,
    heading: "أسئلة شائعة",
    body: "إجابات مختصرة قبل النشر.",
    cta: "",
    items: Object.freeze([
      "هل يعمل على الاستضافات الثابتة؟ نعم مباشرة.",
      "هل يمكن تعديل النصوص بدون لمس HTML؟ نعم من data.json."
    ])
  }),
  contact: Object.freeze({
    label: "تواصل مباشر",
    allowCta: true,
    defaultLayout: LAYOUT_MODES.COMPACT,
    heading: "تواصل مباشر",
    body: "أرسل تفاصيل مشروعك وسنرد بخطة واضحة.",
    cta: "إرسال الرسالة",
    items: Object.freeze(["البريد: hello@example.com", "الموقع: كركوك، العراق"])
  })
});

export const SECTION_LABELS = Object.freeze(
  Object.fromEntries(
    Object.entries(SECTION_SCHEMAS).map(([type, schema]) => [type, schema.label])
  )
);

export const STARTER_PRESETS = Object.freeze({
  landing: Object.freeze({
    id: "landing",
    title: "صفحة إطلاق منتج",
    siteTitle: "مشروعي الجديد",
    accent: "#38bdf8",
    bg: "#0b1120",
    fontPreset: "system",
    sectionTypes: ["hero", "features", "contact"]
  }),
  agency: Object.freeze({
    id: "agency",
    title: "خدمات وباقات",
    siteTitle: "استوديو الخدمات",
    accent: "#2dd4bf",
    bg: "#07131e",
    fontPreset: "system",
    sectionTypes: ["hero", "features", "pricing", "faq", "contact"]
  }),
  minimal: Object.freeze({
    id: "minimal",
    title: "صفحة تعريفية مختصرة",
    siteTitle: "بطاقة المشروع",
    accent: "#f59e0b",
    bg: "#0c1018",
    fontPreset: "classic",
    sectionTypes: ["hero", "contact"]
  })
});

let idCounter = 0;

function nextSequenceNumber() {
  idCounter = (idCounter + 1) % 100000;
  return idCounter.toString(36);
}

export function generateSectionId(prefix = "sec") {
  const rand = Math.random().toString(36).slice(2, 7);
  const seq = nextSequenceNumber();
  return `${prefix}_${Date.now().toString(36)}_${seq}_${rand}`;
}

export function isValidHexColor(value) {
  return typeof value === "string" && HEX_COLOR_RE.test(value.trim());
}

export function sanitizeColor(value, fallback) {
  if (typeof value !== "string") return fallback;
  const trimmed = value.trim();
  return HEX_COLOR_RE.test(trimmed) ? trimmed : fallback;
}

export function sanitizeString(value, fallback = "", maxLength = 4000) {
  if (typeof value !== "string") return fallback;
  return value.length > maxLength ? value.slice(0, maxLength) : value;
}

export function sanitizeLayout(layout, fallback = LAYOUT_MODES.STACKED) {
  if (typeof layout !== "string") return fallback;
  const valid = Object.values(LAYOUT_MODES);
  return valid.includes(layout) ? layout : fallback;
}

export function sanitizeFontPreset(preset, fallback = "system") {
  if (typeof preset !== "string") return fallback;
  return FONT_PRESETS[preset] ? preset : fallback;
}

export function sanitizeItems(items, fallbackItems = []) {
  if (!Array.isArray(items)) {
    return Array.isArray(fallbackItems) ? [...fallbackItems] : [];
  }
  return items
    .filter((item) => typeof item === "string")
    .map((item) => item.trim())
    .filter(Boolean)
    .slice(0, 100);
}

export function createSection(type, overrides = {}) {
  const resolvedType = SECTION_SCHEMAS[type] ? type : "hero";
  const schema = SECTION_SCHEMAS[resolvedType];
  const baseSection = {
    id: generateSectionId("sec"),
    type: resolvedType,
    layout: sanitizeLayout(overrides.layout, schema.defaultLayout),
    visible: typeof overrides.visible === "boolean" ? overrides.visible : true,
    heading: sanitizeString(overrides.heading, schema.heading, 240),
    body: sanitizeString(overrides.body, schema.body, 2500),
    cta: schema.allowCta
      ? sanitizeString(overrides.cta, schema.cta, 120)
      : "",
    items: overrides.items !== undefined
      ? sanitizeItems(overrides.items, schema.items)
      : [...schema.items]
  };
  return baseSection;
}

export function cloneSection(section) {
  if (!section || typeof section !== "object") return createSection("hero");
  return createSection(section.type, {
    layout: section.layout,
    visible: section.visible,
    heading: section.heading,
    body: section.body,
    cta: section.cta,
    items: Array.isArray(section.items) ? [...section.items] : []
  });
}

export function createStateFromPreset(presetId) {
  const preset = STARTER_PRESETS[presetId] || STARTER_PRESETS.landing;
  const sections = preset.sectionTypes.map((type) => createSection(type));
  return {
    version: SCHEMA_VERSION,
    presetId: preset.id,
    siteTitle: preset.siteTitle,
    accent: preset.accent,
    bg: preset.bg,
    fontPreset: preset.fontPreset,
    selectedId: sections[0].id,
    sections
  };
}

export function initialState() {
  return createStateFromPreset("landing");
}

export function validateState(raw) {
  const issues = [];
  if (!raw || typeof raw !== "object") {
    issues.push("الحالة ليست كائناً صالحاً.");
    return { ok: false, issues };
  }
  if (!Array.isArray(raw.sections)) {
    issues.push("قائمة الأقسام مفقودة أو ليست مصفوفة.");
  } else if (raw.sections.length === 0) {
    issues.push("قائمة الأقسام فارغة.");
  }
  if (raw.accent !== undefined && !isValidHexColor(raw.accent)) {
    issues.push("اللون الأساسي لا يطابق صيغة HEX.");
  }
  if (raw.bg !== undefined && !isValidHexColor(raw.bg)) {
    issues.push("لون الخلفية لا يطابق صيغة HEX.");
  }
  return { ok: issues.length === 0, issues };
}

export function normalizeState(raw) {
  const base = initialState();
  if (!raw || typeof raw !== "object") return base;

  const seenIds = new Set();
  const rawSections = Array.isArray(raw.sections) ? raw.sections : [];

  const normalizedSections = rawSections
    .filter((sec) => sec && typeof sec === "object")
    .map((sec) => {
      const type = SECTION_SCHEMAS[sec.type] ? sec.type : "hero";
      const schema = SECTION_SCHEMAS[type];
      let candidateId = typeof sec.id === "string" && sec.id.trim()
        ? sec.id.trim()
        : generateSectionId("sec");

      if (seenIds.has(candidateId)) {
        candidateId = generateSectionId("sec");
      }
      seenIds.add(candidateId);

      return {
        id: candidateId,
        type,
        layout: sanitizeLayout(sec.layout, schema.defaultLayout),
        visible: typeof sec.visible === "boolean" ? sec.visible : true,
        heading: sanitizeString(sec.heading, schema.heading, 240),
        body: sanitizeString(sec.body, schema.body, 2500),
        cta: schema.allowCta
          ? sanitizeString(sec.cta, schema.cta, 120)
          : "",
        items: sanitizeItems(sec.items, schema.items)
      };
    });

  const sections = normalizedSections.length > 0 ? normalizedSections : base.sections;
  const selectedExists = sections.some((sec) => sec.id === raw.selectedId);
  const cleanTitle = sanitizeString(raw.siteTitle, base.siteTitle, 160).trim();

  return {
    version: SCHEMA_VERSION,
    presetId: typeof raw.presetId === "string" && STARTER_PRESETS[raw.presetId]
      ? raw.presetId
      : "landing",
    siteTitle: cleanTitle || base.siteTitle,
    accent: sanitizeColor(raw.accent, base.accent),
    bg: sanitizeColor(raw.bg, base.bg),
    fontPreset: sanitizeFontPreset(raw.fontPreset, "system"),
    selectedId: selectedExists ? raw.selectedId : sections[0].id,
    sections
  };
}

export function cloneState(state) {
  return normalizeState(JSON.parse(JSON.stringify(normalizeState(state))));
}

function safeStorageGet(key) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function safeStorageSet(key, value) {
  try {
    localStorage.setItem(key, value);
    return true;
  } catch {
    return false;
  }
}

export function loadState() {
  const primaryRaw = safeStorageGet(STORAGE_KEY);
  if (primaryRaw) {
    try {
      return normalizeState(JSON.parse(primaryRaw));
    } catch {
      // محاولة الاستعادة من النسخة الاحتياطية عند تلف البيانات الأساسية
    }
  }

  const backupRaw = safeStorageGet(BACKUP_KEY);
  if (backupRaw) {
    try {
      return normalizeState(JSON.parse(backupRaw));
    } catch {
      // الرجوع إلى الحالة الافتراضية الآمنة
    }
  }

  return initialState();
}

export function saveState(state) {
  const clean = normalizeState(state);
  const serialized = JSON.stringify(clean);
  safeStorageSet(STORAGE_KEY, serialized);
  safeStorageSet(BACKUP_KEY, serialized);
  return clean;
}

export function resetSavedState() {
  try {
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem(BACKUP_KEY);
  } catch {
    // تجاهل أخطاء التخزين
  }
  return initialState();
}

export function exportStateJson(state, pretty = true) {
  const clean = normalizeState(state);
  return JSON.stringify(clean, null, pretty ? 2 : 0);
}

export function importStateJson(jsonText) {
  if (typeof jsonText !== "string" || !jsonText.trim()) {
    return { ok: false, error: "النص المدخل فارغ.", state: null };
  }
  try {
    const parsed = JSON.parse(jsonText);
    const normalized = normalizeState(parsed);
    return { ok: true, error: "", state: normalized };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : "تعذّر تحليل JSON.",
      state: null
    };
  }
}

export function findSectionIndex(sections, sectionId) {
  if (!Array.isArray(sections) || !sectionId) return -1;
  return sections.findIndex((sec) => sec && sec.id === sectionId);
}

export function findSectionById(sections, sectionId) {
  const idx = findSectionIndex(sections, sectionId);
  return idx >= 0 ? sections[idx] : null;
}

export function updateSectionField(section, field, rawValue) {
  if (!section || typeof section !== "object") return false;

  switch (field) {
    case "heading":
      section.heading = sanitizeString(rawValue, "", 240);
      return true;
    case "body":
      section.body = sanitizeString(rawValue, "", 2500);
      return true;
    case "cta": {
      const allowCta = SECTION_SCHEMAS[section.type]?.allowCta ?? true;
      section.cta = allowCta ? sanitizeString(rawValue, "", 120) : "";
      return true;
    }
    case "layout":
      section.layout = sanitizeLayout(rawValue, section.layout || LAYOUT_MODES.STACKED);
      return true;
    case "visible":
      section.visible = Boolean(rawValue);
      return true;
    case "items":
      section.items = sanitizeItems(
        String(rawValue ?? "")
          .split("\n")
          .map((line) => line.trim())
          .filter(Boolean),
        []
      );
      return true;
    default:
      return false;
  }
}

export function addSectionItem(section, itemText) {
  if (!section || !Array.isArray(section.items)) return false;
  const clean = typeof itemText === "string" ? itemText.trim() : "";
  if (!clean || section.items.length >= 100) return false;
  section.items.push(clean);
  return true;
}

export function removeSectionItem(section, itemIndex) {
  if (!section || !Array.isArray(section.items)) return false;
  if (itemIndex < 0 || itemIndex >= section.items.length) return false;
  section.items.splice(itemIndex, 1);
  return true;
}

export function moveSectionByIndex(sections, fromIndex, direction) {
  if (!Array.isArray(sections)) return false;
  const targetIndex = direction === "up" ? fromIndex - 1 : fromIndex + 1;
  if (fromIndex < 0 || fromIndex >= sections.length) return false;
  if (targetIndex < 0 || targetIndex >= sections.length) return false;
  [sections[fromIndex], sections[targetIndex]] = [sections[targetIndex], sections[fromIndex]];
  return true;
}

export function moveSectionToIndex(sections, fromIndex, toIndex) {
  if (!Array.isArray(sections)) return false;
  if (fromIndex < 0 || fromIndex >= sections.length) return false;
  if (toIndex < 0 || toIndex >= sections.length || fromIndex === toIndex) return false;
  const [moved] = sections.splice(fromIndex, 1);
  sections.splice(toIndex, 0, moved);
  return true;
}

export function removeSectionById(sections, sectionId) {
  if (!Array.isArray(sections) || sections.length <= 1) return false;
  const idx = findSectionIndex(sections, sectionId);
  if (idx < 0) return false;
  sections.splice(idx, 1);
  return true;
}

export function summarizeState(state) {
  const clean = normalizeState(state);
  const visibleCount = clean.sections.filter((s) => s.visible).length;
  const totalItems = clean.sections.reduce((acc, s) => acc + s.items.length, 0);
  return {
    siteTitle: clean.siteTitle,
    sectionCount: clean.sections.length,
    visibleCount,
    hiddenCount: clean.sections.length - visibleCount,
    totalItems,
    accent: clean.accent,
    bg: clean.bg,
    fontPreset: clean.fontPreset
  };
}
