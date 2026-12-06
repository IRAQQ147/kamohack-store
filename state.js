export const STORAGE_KEY = "MULTI_FILE_SITE_BUILDER_V1";
export const AUTH_STORAGE_KEY = "STUDIO_OFFICIAL_SESSION_V1";
export const MAX_HISTORY = 40;
export const SCHEMA_VERSION = 4;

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
    heading: "نبني مواقع تبقى.",
    body: "نصمّم ونطوّر مواقع ويب احترافية وسريعة بهندسة برمجية واضحة، وتجربة حركة وانتقالات سلسة تمنح مشروعك حضوراً قوياً.",
    cta: "استكشف نماذج المواقع",
    items: Object.freeze([])
  }),
  about: Object.freeze({
    label: "نبذة وأرقام",
    allowCta: false,
    defaultLayout: LAYOUT_MODES.GRID,
    heading: "نحن لا نبني صفحات فقط، بل نصنع منصات ويب تدوم.",
    body: "من الفكرة والهيكلة وحتى الإطلاق والنشر، نعمل على تحويل هوية مشروعك إلى موقع متكامل بدقة عالية وسرعة استجابة.",
    cta: "",
    items: Object.freeze([
      "+10 — سنوات خبرة في بناء المواقع",
      "+80 — موقع ومنصة تم إطلاقها",
      "+4.8B — حجم أعمال وعمليات مدعومة",
      "100% — التزام بالجودة والأداء"
    ])
  }),
  gallery: Object.freeze({
    label: "معرض المواقع",
    allowCta: true,
    defaultLayout: LAYOUT_MODES.GRID,
    heading: "نماذج مواقع تعيد تشكيل حضورك الرقمي.",
    body: "استعراض مختصر لمواقع ومنصات مبنية بمعايير حديثة وتجربة مستخدم سلسة.",
    cta: "اطلب موقعاً مشابهاً",
    items: Object.freeze([
      "مواقع شركات — هوية رقمية متكاملة وصفحات خدمات واضحة",
      "متاجر رقمية — عرض منتجات وتجربة تصفح وطلب سريعة",
      "منصات ولوحات — واجهات تفاعلية منظمة وإدارة محتوى مرنة"
    ])
  }),
  capabilities: Object.freeze({
    label: "الخبرات البرمجية",
    allowCta: false,
    defaultLayout: LAYOUT_MODES.STACKED,
    heading: "خبرات متكاملة تغطي كافة مراحل بناء الموقع.",
    body: "هيكلة نظيفة، حركات انتقال مدروسة، وتوافق كامل مع مختلف الأجهزة.",
    cta: "",
    items: Object.freeze([
      "01 — هندسة الواجهات والحركات التفاعلية: بناء واجهات حديثة بانتقالات سلسة وتجربة استخدام مريحة على جميع الشاشات.",
      "02 — بنية معيارية قابلة للتوسع: تنظيم الكود والبيانات والأنماط بحيث يسهل تطوير الموقع وإضافة أقسام جديدة مستقبلاً.",
      "03 — تحسين السرعة والوصول: اهتمام بزمن التحميل، وضوح الخطوط، وسهولة التنقل بين أقسام الموقع.",
      "04 — الجاهزية للنشر والصيانة: مخرجات واضحة ومرتبة جاهزة للرفع والاستضافة والمتابعة المستمرة."
    ])
  }),
  standards: Object.freeze({
    label: "معايير الجودة",
    allowCta: false,
    defaultLayout: LAYOUT_MODES.GRID,
    heading: "معايير دقيقة تضمن استقرار الموقع وقابليته للنمو.",
    body: "نلتزم بأسس هندسية واضحة في التصميم والبناء والتشغيل.",
    cta: "",
    items: Object.freeze([
      "01 — وضوح الهوية والرسالة: إبراز هوية المشروع وأهدافه بأسلوب بصري متناسق ومقروء.",
      "02 — دقة التنفيذ والانتقالات: حركات وانتقالات متزنة لا تعيق التصفح وتدعم تسلسل المحتوى.",
      "03 — استقرار وأمان البنية: كتابة كود نظيف وموثوق يسهل صيانته وتطويره على المدى الطويل."
    ])
  }),
  pricing: Object.freeze({
    label: "باقات المواقع",
    allowCta: true,
    defaultLayout: LAYOUT_MODES.GRID,
    heading: "باقات إنشاء المواقع",
    body: "خيارات مرنة تناسب المشاريع الناشئة والشركات والمنصات المتقدمة.",
    cta: "ابدأ مشروعك",
    items: Object.freeze([
      "باقة الانطلاقة — موقع تعريفي متجاوب بالأقسام الأساسية",
      "باقة الأعمال — موقع متعدد الأقسام مع معرض وحركات متقدمة",
      "باقة مخصصة — منصة متكاملة بخصائص وأقسام مصممة حسب الطلب"
    ])
  }),
  faq: Object.freeze({
    label: "أسئلة شائعة",
    allowCta: false,
    defaultLayout: LAYOUT_MODES.STACKED,
    heading: "الأسئلة الشائعة",
    body: "إجابات واضحة حول بناء المواقع والتعديل والنشر.",
    cta: "",
    items: Object.freeze([
      "هل الموقع متوافق مع الجوال والكمبيوتر؟ نعم، مصمم ليعمل بسلاسة على مختلف المقاسات.",
      "هل يمكن تعديل الألوان والأقسام لاحقاً؟ نعم، يمكنك تعديل المحتوى والألوان والأقسام بمرونة."
    ])
  }),
  contact: Object.freeze({
    label: "طلب موقع وتواصل",
    allowCta: true,
    defaultLayout: LAYOUT_MODES.COMPACT,
    heading: "هل أنت جاهز لإطلاق موقعك القادم؟",
    body: "أرسل تفاصيل موقعك المطلوب وسنتواصل معك لوضع التصور والخطوات المناسبة.",
    cta: "إرسال طلب الموقع",
    items: Object.freeze([
      "البريد الإلكتروني: studio@webcraft.dev",
      "ساعات العمل: السبت – الخميس، 9:00 ص – 6:00 م",
      "الموقع: كركوك، العراق"
    ])
  })
});

export const SECTION_LABELS = Object.freeze(
  Object.fromEntries(
    Object.entries(SECTION_SCHEMAS).map(([type, schema]) => [type, schema.label])
  )
);

export const STARTER_PRESETS = Object.freeze({
  webstudio: Object.freeze({
    id: "webstudio",
    title: "استوديو إنشاء مواقع (نفس أسلوب الفيديو)",
    siteTitle: "ويب كرافت — إنشاء المواقع",
    accent: "#d99b26",
    bg: "#0b0d12",
    fontPreset: "system",
    sectionTypes: ["hero", "about", "gallery", "capabilities", "standards", "contact"]
  }),
  agency: Object.freeze({
    id: "agency",
    title: "منصة أعمال وباقات مواقع",
    siteTitle: "منصة بناء المواقع",
    accent: "#d99b26",
    bg: "#0b0d12",
    fontPreset: "system",
    sectionTypes: ["hero", "about", "gallery", "pricing", "faq", "contact"]
  }),
  minimal: Object.freeze({
    id: "minimal",
    title: "واجهة تعريفية سريعة لموقع",
    siteTitle: "بوابة المشروع الرقمي",
    accent: "#d99b26",
    bg: "#0b0d12",
    fontPreset: "classic",
    sectionTypes: ["hero", "about", "contact"]
  })
});

function generateSectionId() {
  return `sec_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`;
}

function sanitizeColor(value, fallback) {
  return typeof value === "string" && HEX_COLOR_RE.test(value.trim()) ? value.trim() : fallback;
}

function sanitizeString(value, fallback = "", maxLength = 4000) {
  if (typeof value !== "string") return fallback;
  return value.length > maxLength ? value.slice(0, maxLength) : value;
}

function sanitizeLayout(layout, fallback = LAYOUT_MODES.STACKED) {
  return Object.values(LAYOUT_MODES).includes(layout) ? layout : fallback;
}

function sanitizeFontPreset(preset, fallback = "system") {
  return FONT_PRESETS[preset] ? preset : fallback;
}

function sanitizeItems(items, fallbackItems = []) {
  if (!Array.isArray(items)) return [...fallbackItems];
  return items
    .filter((item) => typeof item === "string")
    .map((item) => item.trim())
    .filter(Boolean);
}

export function createSection(type, overrides = {}) {
  const resolvedType = SECTION_SCHEMAS[type] ? type : "hero";
  const schema = SECTION_SCHEMAS[resolvedType];
  return {
    id: generateSectionId(),
    type: resolvedType,
    layout: sanitizeLayout(overrides.layout, schema.defaultLayout),
    visible: typeof overrides.visible === "boolean" ? overrides.visible : true,
    heading: sanitizeString(overrides.heading, schema.heading, 240),
    body: sanitizeString(overrides.body, schema.body, 2500),
    cta: schema.allowCta ? sanitizeString(overrides.cta, schema.cta, 120) : "",
    items: overrides.items !== undefined ? sanitizeItems(overrides.items, schema.items) : [...schema.items]
  };
}

export function cloneSection(section) {
  return createSection(section?.type || "hero", {
    layout: section?.layout,
    visible: section?.visible,
    heading: section?.heading,
    body: section?.body,
    cta: section?.cta,
    items: Array.isArray(section?.items) ? [...section.items] : []
  });
}

export function createStateFromPreset(presetId) {
  const preset = STARTER_PRESETS[presetId] || STARTER_PRESETS.webstudio;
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
  return createStateFromPreset("webstudio");
}

export function normalizeState(raw) {
  const base = initialState();
  if (!raw || typeof raw !== "object") return base;

  const rawSections = Array.isArray(raw.sections) ? raw.sections : [];
  const normalized = rawSections
    .filter((sec) => sec && typeof sec === "object")
    .map((sec) => {
      const type = SECTION_SCHEMAS[sec.type] ? sec.type : "hero";
      const schema = SECTION_SCHEMAS[type];
      return {
        id: typeof sec.id === "string" && sec.id.trim() ? sec.id.trim() : generateSectionId(),
        type,
        layout: sanitizeLayout(sec.layout, schema.defaultLayout),
        visible: typeof sec.visible === "boolean" ? sec.visible : true,
        heading: sanitizeString(sec.heading, schema.heading, 240),
        body: sanitizeString(sec.body, schema.body, 2500),
        cta: schema.allowCta ? sanitizeString(sec.cta, schema.cta, 120) : "",
        items: sanitizeItems(sec.items, schema.items)
      };
    });

  const sections = normalized.length ? normalized : base.sections;
  const hasSelected = sections.some((sec) => sec.id === raw.selectedId);
  const title = sanitizeString(raw.siteTitle, base.siteTitle, 160).trim();

  return {
    version: SCHEMA_VERSION,
    presetId: STARTER_PRESETS[raw.presetId] ? raw.presetId : "webstudio",
    siteTitle: title || base.siteTitle,
    accent: sanitizeColor(raw.accent, base.accent),
    bg: sanitizeColor(raw.bg, base.bg),
    fontPreset: sanitizeFontPreset(raw.fontPreset, "system"),
    selectedId: hasSelected ? raw.selectedId : sections[0].id,
    sections
  };
}

export function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return initialState();
    return normalizeState(JSON.parse(raw));
  } catch {
    return initialState();
  }
}

export function saveState(state) {
  const clean = normalizeState(state);
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(clean));
  } catch {
    // تجاهل أخطاء التخزين
  }
  return clean;
}

export function updateSectionField(section, field, rawValue) {
  if (!section || typeof section !== "object") return;
  if (field === "heading") section.heading = sanitizeString(rawValue, "", 240);
  else if (field === "body") section.body = sanitizeString(rawValue, "", 2500);
  else if (field === "cta") {
    const allowCta = SECTION_SCHEMAS[section.type]?.allowCta ?? true;
    section.cta = allowCta ? sanitizeString(rawValue, "", 120) : "";
  } else if (field === "layout") section.layout = sanitizeLayout(rawValue, section.layout);
  else if (field === "visible") section.visible = Boolean(rawValue);
  else if (field === "items") {
    section.items = sanitizeItems(String(rawValue ?? "").split("\n"));
  }
}

export function moveSectionByIndex(sections, fromIndex, direction) {
  if (!Array.isArray(sections)) return false;
  const targetIndex = direction === "up" ? fromIndex - 1 : fromIndex + 1;
  if (fromIndex < 0 || fromIndex >= sections.length) return false;
  if (targetIndex < 0 || targetIndex >= sections.length) return false;
  [sections[fromIndex], sections[targetIndex]] = [sections[targetIndex], sections[fromIndex]];
  return true;
}

export function removeSectionById(sections, sectionId) {
  if (!Array.isArray(sections) || sections.length <= 1) return false;
  const idx = sections.findIndex((s) => s.id === sectionId);
  if (idx < 0) return false;
  sections.splice(idx, 1);
  return true;
}

export function loadSession() {
  try {
    const raw = localStorage.getItem(AUTH_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed.email === "string" && parsed.email.trim()) {
      return {
        name: sanitizeString(parsed.name, "مستخدم رسمي", 80).trim() || "مستخدم رسمي",
        email: parsed.email.trim(),
        role: sanitizeString(parsed.role, "مدير النظام", 40).trim() || "مدير النظام"
      };
    }
    return null;
  } catch {
    return null;
  }
}

export function saveSession(session) {
  try {
    if (!session) {
      localStorage.removeItem(AUTH_STORAGE_KEY);
      return null;
    }
    const clean = {
      name: sanitizeString(session.name, "مستخدم رسمي", 80).trim() || "مستخدم رسمي",
      email: String(session.email || "").trim(),
      role: sanitizeString(session.role, "مدير النظام", 40).trim() || "مدير النظام"
    };
    localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(clean));
    return clean;
  } catch {
    return null;
  }
}
