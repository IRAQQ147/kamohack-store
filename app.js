import {
  FONT_PRESETS,
  LAYOUT_MODES,
  MAX_HISTORY,
  SECTION_LABELS,
  STARTER_PRESETS,
  cloneSection,
  createSection,
  createStateFromPreset,
  loadSession,
  loadState,
  moveSectionByIndex,
  normalizeState,
  removeSectionById,
  saveSession,
  saveState,
  updateSectionField
} from "./state.js";
import { compileProject } from "./compiler.js";

let state = loadState();
let session = loadSession();
let undoStack = [];
let redoStack = [];
let activeExportFile = "index.html";

const presetSelect = document.getElementById("presetSelect");
const fontSelect = document.getElementById("fontSelect");
const siteTitleInput = document.getElementById("siteTitleInput");
const accentInput = document.getElementById("accentInput");
const bgInput = document.getElementById("bgInput");
const sectionsList = document.getElementById("sectionsList");
const inspectorBody = document.getElementById("inspectorBody");
const previewFrame = document.getElementById("previewFrame");
const exportModal = document.getElementById("exportModal");
const exportTabs = document.getElementById("exportTabs");
const exportCode = document.getElementById("exportCode");
const centerFloatingBox = document.getElementById("centerFloatingBox");

const authModal = document.getElementById("authModal");
const authForm = document.getElementById("authForm");
const authStatusPill = document.getElementById("authStatusPill");
const authErrorMsg = document.getElementById("authErrorMsg");

function escAttr(v) {
  return String(v ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function populateSelectOptions() {
  if (presetSelect && !presetSelect.options.length) {
    presetSelect.innerHTML = Object.values(STARTER_PRESETS)
      .map((p) => `<option value="${escAttr(p.id)}">${escAttr(p.title)}</option>`)
      .join("");
  }
  if (fontSelect && !fontSelect.options.length) {
    fontSelect.innerHTML = Object.values(FONT_PRESETS)
      .map((f) => `<option value="${escAttr(f.id)}">${escAttr(f.label)}</option>`)
      .join("");
  }
}

function renderAuthStatus() {
  if (!authStatusPill) return;
  if (session) {
    authStatusPill.textContent = `${session.name} • ${session.role}`;
  } else {
    authStatusPill.textContent = "وضع الضيف";
  }
}

function openAuthModal() {
  if (!authModal) return;
  const nameEl = document.getElementById("authNameInput");
  const emailEl = document.getElementById("authEmailInput");
  const roleEl = document.getElementById("authRoleSelect");
  if (nameEl) nameEl.value = session?.name || "";
  if (emailEl) emailEl.value = session?.email || "";
  if (roleEl) roleEl.value = session?.role || "مدير النظام";
  if (authErrorMsg) authErrorMsg.textContent = "";
  authModal.classList.add("open");
}

function autoOpenAuthIfGuest() {
  if (!session && authModal && !authModal.classList.contains("open")) {
    openAuthModal();
  }
}

function commit(mutator) {
  undoStack.push(JSON.stringify(state));
  if (undoStack.length > MAX_HISTORY) undoStack.shift();
  redoStack = [];
  mutator();
  state = saveState(state);
  render();
}

function getSelectedSection() {
  return state.sections.find((s) => s.id === state.selectedId) || state.sections[0] || null;
}

function renderSectionsList() {
  if (!sectionsList) return;
  sectionsList.innerHTML = "";

  state.sections.forEach((sec, idx) => {
    const row = document.createElement("div");
    const isHidden = sec.visible === false;
    row.className = "sec-item" + (sec.id === state.selectedId ? " active" : "");
    row.style.opacity = isHidden ? "0.62" : "1";

    const label = SECTION_LABELS[sec.type] || sec.type;
    row.innerHTML = `
      <span>${escAttr(label + (isHidden ? " (مخفي)" : ""))}</span>
      <div class="sec-actions">
        <button class="icon-btn" data-act="up" type="button" title="أعلى">↑</button>
        <button class="icon-btn" data-act="down" type="button" title="أسفل">↓</button>
        <button class="icon-btn" data-act="dup" type="button" title="تكرار">⧉</button>
        <button class="icon-btn" data-act="del" type="button" title="حذف">×</button>
      </div>
    `;

    row.addEventListener("click", (e) => {
      const target = e.target instanceof Element ? e.target.closest("[data-act]") : null;
      const act = target?.getAttribute("data-act");
      if (!act) {
        state.selectedId = sec.id;
        render();
        return;
      }
      e.stopPropagation();
      commit(() => {
        if (act === "up") moveSectionByIndex(state.sections, idx, "up");
        else if (act === "down") moveSectionByIndex(state.sections, idx, "down");
        else if (act === "dup") {
          const copy = cloneSection(sec);
          copy.heading = `${sec.heading} (نسخة)`;
          state.sections.splice(idx + 1, 0, copy);
          state.selectedId = copy.id;
        } else if (act === "del" && state.sections.length > 1) {
          removeSectionById(state.sections, sec.id);
          state.selectedId = state.sections[0].id;
        }
      });
    });

    sectionsList.appendChild(row);
  });
}

function renderInspector() {
  if (!inspectorBody) return;
  const sec = getSelectedSection();
  if (!sec) {
    inspectorBody.innerHTML = "<p>اختر قسماً للتعديل.</p>";
    return;
  }

  const layout = sec.layout || LAYOUT_MODES.STACKED;
  const visible = sec.visible !== false;

  inspectorBody.innerHTML = `
    <label class="field">
      <span>نمط عرض القسم</span>
      <select id="insLayout">
        <option value="stacked" ${layout === "stacked" ? "selected" : ""}>متراص (Stacked)</option>
        <option value="grid" ${layout === "grid" ? "selected" : ""}>شبكة بطاقات (Grid)</option>
        <option value="compact" ${layout === "compact" ? "selected" : ""}>مضغوط (Compact)</option>
      </select>
    </label>
    <label class="field field-check">
      <input id="insVisible" type="checkbox" ${visible ? "checked" : ""} />
      <span>إظهار القسم في الصفحة</span>
    </label>
    <label class="field">
      <span>العنوان</span>
      <input id="insHeading" type="text" value="${escAttr(sec.heading)}" />
    </label>
    <label class="field">
      <span>النص</span>
      <textarea id="insBody">${escAttr(sec.body)}</textarea>
    </label>
    <label class="field">
      <span>نص الزر</span>
      <input id="insCta" type="text" value="${escAttr(sec.cta || "")}" />
    </label>
    <label class="field">
      <span>العناصر (سطر لكل عنصر)</span>
      <textarea id="insItems">${escAttr((sec.items || []).join("\n"))}</textarea>
    </label>
  `;

  document.getElementById("insLayout")?.addEventListener("change", (e) => {
    commit(() => updateSectionField(sec, "layout", e.target.value));
  });
  document.getElementById("insVisible")?.addEventListener("change", (e) => {
    commit(() => updateSectionField(sec, "visible", e.target.checked));
  });
  document.getElementById("insHeading")?.addEventListener("input", (e) => {
    commit(() => updateSectionField(sec, "heading", e.target.value));
  });
  document.getElementById("insBody")?.addEventListener("input", (e) => {
    commit(() => updateSectionField(sec, "body", e.target.value));
  });
  document.getElementById("insCta")?.addEventListener("input", (e) => {
    commit(() => updateSectionField(sec, "cta", e.target.value));
  });
  document.getElementById("insItems")?.addEventListener("input", (e) => {
    commit(() => updateSectionField(sec, "items", e.target.value));
  });
}

function renderExportModal() {
  if (!exportModal || !exportTabs || !exportCode) return;
  const { files } = compileProject(state);
  const names = Object.keys(files);
  if (!names.includes(activeExportFile)) activeExportFile = names[0] || "index.html";

  exportTabs.innerHTML = "";
  names.forEach((name) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "btn btn-ghost" + (name === activeExportFile ? " active" : "");
    btn.textContent = name;
    btn.addEventListener("click", () => {
      activeExportFile = name;
      renderExportModal();
    });
    exportTabs.appendChild(btn);
  });

  exportCode.textContent = files[activeExportFile] || "";
}

function downloadFile(name, content) {
  const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}

function render() {
  populateSelectOptions();
  renderAuthStatus();

  if (presetSelect) presetSelect.value = state.presetId || "landing";
  if (fontSelect) fontSelect.value = state.fontPreset || "system";
  if (siteTitleInput) siteTitleInput.value = state.siteTitle;
  if (accentInput) accentInput.value = state.accent;
  if (bgInput) bgInput.value = state.bg;

  renderSectionsList();
  renderInspector();

  const compiled = compileProject(state);
  if (previewFrame) previewFrame.srcdoc = compiled.previewDoc;
  if (exportModal?.classList.contains("open")) renderExportModal();
}

presetSelect?.addEventListener("change", (e) => {
  const nextPreset = createStateFromPreset(e.target.value);
  commit(() => {
    state = normalizeState(nextPreset);
  });
});

fontSelect?.addEventListener("change", (e) => {
  commit(() => {
    state.fontPreset = e.target.value;
  });
});

siteTitleInput?.addEventListener("input", (e) => commit(() => { state.siteTitle = e.target.value; }));
accentInput?.addEventListener("input", (e) => commit(() => { state.accent = e.target.value; }));
bgInput?.addEventListener("input", (e) => commit(() => { state.bg = e.target.value; }));

document.querySelectorAll("[data-add]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const nextSection = createSection(btn.getAttribute("data-add"));
    commit(() => {
      state.sections.push(nextSection);
      state.selectedId = nextSection.id;
    });
  });
});

document.querySelectorAll(".vp-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".vp-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    if (previewFrame) previewFrame.style.width = btn.getAttribute("data-viewport") || "100%";
  });
});

document.getElementById("undoBtn")?.addEventListener("click", () => {
  if (!undoStack.length) return;
  redoStack.push(JSON.stringify(state));
  state = normalizeState(JSON.parse(undoStack.pop()));
  saveState(state);
  render();
});

document.getElementById("redoBtn")?.addEventListener("click", () => {
  if (!redoStack.length) return;
  undoStack.push(JSON.stringify(state));
  state = normalizeState(JSON.parse(redoStack.pop()));
  saveState(state);
  render();
});

document.getElementById("openAuthBtn")?.addEventListener("click", openAuthModal);
document.getElementById("closeAuthBtn")?.addEventListener("click", () => {
  authModal?.classList.remove("open");
  renderAuthStatus();
});

authForm?.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("authNameInput")?.value.trim() || "";
  const email = document.getElementById("authEmailInput")?.value.trim() || "";
  const pass = document.getElementById("authPasswordInput")?.value || "";
  const role = document.getElementById("authRoleSelect")?.value || "مدير النظام";

  if (!name || !email || pass.length < 4) {
    if (authErrorMsg) authErrorMsg.textContent = "أدخل الاسم والبريد وكلمة مرور (4 أحرف على الأقل).";
    return;
  }

  session = saveSession({ name, email, role });
  if (authErrorMsg) authErrorMsg.textContent = "";
  authModal?.classList.remove("open");
  renderAuthStatus();
});

document.getElementById("logoutBtn")?.addEventListener("click", () => {
  session = saveSession(null);
  if (authErrorMsg) authErrorMsg.textContent = "";
  renderAuthStatus();
  openAuthModal();
});

document.getElementById("exportBtn")?.addEventListener("click", () => {
  exportModal?.classList.add("open");
  renderExportModal();
});

document.getElementById("closeExportBtn")?.addEventListener("click", () => {
  exportModal?.classList.remove("open");
});

document.getElementById("copyFileBtn")?.addEventListener("click", async () => {
  const { files } = compileProject(state);
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(files[activeExportFile] || "");
  }
});

document.getElementById("downloadFileBtn")?.addEventListener("click", () => {
  const { files } = compileProject(state);
  downloadFile(activeExportFile, files[activeExportFile] || "");
});

document.getElementById("downloadAllBtn")?.addEventListener("click", () => {
  const { files } = compileProject(state);
  Object.entries(files).forEach(([name, content]) => downloadFile(name, content));
});

document.getElementById("closeCenterBtn")?.addEventListener("click", () => {
  centerFloatingBox?.classList.add("hidden");
});

render();
autoOpenAuthIfGuest();
