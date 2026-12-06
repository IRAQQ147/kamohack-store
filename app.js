import {
  FONT_PRESETS,
  LAYOUT_MODES,
  MAX_HISTORY,
  SECTION_LABELS,
  STARTER_PRESETS,
  cloneSection,
  createSection,
  createStateFromPreset,
  loadState,
  moveSectionByIndex,
  normalizeState,
  removeSectionById,
  saveState,
  updateSectionField
} from "./state.js";
import { compileProject } from "./compiler.js";

let state = loadState();
let undoStack = [];
let redoStack = [];
let activeExportFile = "index.html";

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

function escapeAttrValue(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function ensureStudioControls() {
  const settingsPanel = siteTitleInput?.closest(".panel");
  if (settingsPanel && !document.getElementById("presetSelect")) {
    const presetField = document.createElement("label");
    presetField.className = "field";
    presetField.innerHTML = `
      <span>قالب البدء</span>
      <select id="presetSelect">
        ${Object.values(STARTER_PRESETS)
          .map((preset) => `<option value="${escapeAttrValue(preset.id)}">${escapeAttrValue(preset.title)}</option>`)
          .join("")}
      </select>
    `;

    const fontField = document.createElement("label");
    fontField.className = "field";
    fontField.innerHTML = `
      <span>نوع الخط</span>
      <select id="fontSelect">
        ${Object.values(FONT_PRESETS)
          .map((font) => `<option value="${escapeAttrValue(font.id)}">${escapeAttrValue(font.label)}</option>`)
          .join("")}
      </select>
    `;

    const titleParent = siteTitleInput.parentElement;
    if (titleParent) {
      settingsPanel.insertBefore(presetField, titleParent);
    } else {
      settingsPanel.prepend(presetField);
    }
    settingsPanel.appendChild(fontField);

    document.getElementById("presetSelect").addEventListener("change", (event) => {
      const nextPreset = createStateFromPreset(event.target.value);
      commit(() => {
        state = normalizeState(nextPreset);
      });
    });

    document.getElementById("fontSelect").addEventListener("change", (event) => {
      commit(() => {
        state.fontPreset = event.target.value;
      });
    });
  }
}

function commit(mutator) {
  undoStack.push(JSON.stringify(state));
  if (undoStack.length > MAX_HISTORY) {
    undoStack.shift();
  }
  redoStack = [];
  mutator();
  state = saveState(state);
  render();
}

function getSelectedSection() {
  return state.sections.find((sec) => sec.id === state.selectedId) || state.sections[0] || null;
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
    const statusSuffix = isHidden ? " (مخفي)" : "";

    row.innerHTML = `
      <span>${escapeAttrValue(label + statusSuffix)}</span>
      <div class="sec-actions">
        <button class="icon-btn" data-act="up" type="button" title="تحريك لأعلى">↑</button>
        <button class="icon-btn" data-act="down" type="button" title="تحريك لأسفل">↓</button>
        <button class="icon-btn" data-act="dup" type="button" title="تكرار القسم">⧉</button>
        <button class="icon-btn" data-act="del" type="button" title="حذف القسم">×</button>
      </div>
    `;

    row.addEventListener("click", (event) => {
      const target = event.target instanceof Element ? event.target.closest("[data-act]") : null;
      const act = target?.getAttribute("data-act");

      if (!act) {
        state.selectedId = sec.id;
        render();
        return;
      }

      event.stopPropagation();
      commit(() => {
        if (act === "up") {
          moveSectionByIndex(state.sections, idx, "up");
        } else if (act === "down") {
          moveSectionByIndex(state.sections, idx, "down");
        } else if (act === "dup") {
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

  const currentLayout = sec.layout || LAYOUT_MODES.STACKED;
  const isVisible = sec.visible !== false;

  inspectorBody.innerHTML = `
    <label class="field">
      <span>نمط عرض القسم</span>
      <select id="insLayout">
        <option value="stacked" ${currentLayout === "stacked" ? "selected" : ""}>متراص (Stacked)</option>
        <option value="grid" ${currentLayout === "grid" ? "selected" : ""}>شبكة بطاقات (Grid)</option>
        <option value="compact" ${currentLayout === "compact" ? "selected" : ""}>مضغوط (Compact)</option>
      </select>
    </label>
    <label class="field" style="flex-direction: row; align-items: center; gap: 8px; cursor: pointer;">
      <input id="insVisible" type="checkbox" ${isVisible ? "checked" : ""} style="width: auto;" />
      <span>إظهار القسم في الصفحة</span>
    </label>
    <label class="field">
      <span>العنوان</span>
      <input id="insHeading" type="text" value="${escapeAttrValue(sec.heading)}" />
    </label>
    <label class="field">
      <span>النص</span>
      <textarea id="insBody">${escapeAttrValue(sec.body)}</textarea>
    </label>
    <label class="field">
      <span>نص الزر</span>
      <input id="insCta" type="text" value="${escapeAttrValue(sec.cta || "")}" />
    </label>
    <label class="field">
      <span>العناصر (سطر لكل عنصر)</span>
      <textarea id="insItems">${escapeAttrValue((sec.items || []).join("\n"))}</textarea>
    </label>
  `;

  document.getElementById("insLayout")?.addEventListener("change", (event) => {
    commit(() => {
      updateSectionField(sec, "layout", event.target.value);
    });
  });

  document.getElementById("insVisible")?.addEventListener("change", (event) => {
    commit(() => {
      updateSectionField(sec, "visible", event.target.checked);
    });
  });

  document.getElementById("insHeading")?.addEventListener("input", (event) => {
    commit(() => {
      updateSectionField(sec, "heading", event.target.value);
    });
  });

  document.getElementById("insBody")?.addEventListener("input", (event) => {
    commit(() => {
      updateSectionField(sec, "body", event.target.value);
    });
  });

  document.getElementById("insCta")?.addEventListener("input", (event) => {
    commit(() => {
      updateSectionField(sec, "cta", event.target.value);
    });
  });

  document.getElementById("insItems")?.addEventListener("input", (event) => {
    commit(() => {
      updateSectionField(sec, "items", event.target.value);
    });
  });
}

function renderExportModal() {
  if (!exportModal || !exportTabs || !exportCode) return;
  const { files, audit } = compileProject(state);
  const fileNames = Object.keys(files);

  if (!fileNames.includes(activeExportFile)) {
    activeExportFile = fileNames[0] || "index.html";
  }

  exportTabs.innerHTML = "";
  fileNames.forEach((name) => {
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

  const warningSummary =
    audit?.warnings && audit.warnings.length
      ? `/* تنبيهات التدقيق: ${audit.warnings.join(" | ")} */\n\n`
      : "";

  exportCode.textContent = warningSummary + (files[activeExportFile] || "");
}

function downloadFile(fileName, content) {
  const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = fileName;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}

function render() {
  ensureStudioControls();

  if (siteTitleInput) siteTitleInput.value = state.siteTitle;
  if (accentInput) accentInput.value = state.accent;
  if (bgInput) bgInput.value = state.bg;

  const presetSelect = document.getElementById("presetSelect");
  const fontSelect = document.getElementById("fontSelect");
  if (presetSelect) presetSelect.value = state.presetId || "landing";
  if (fontSelect) fontSelect.value = state.fontPreset || "system";

  renderSectionsList();
  renderInspector();

  const compiled = compileProject(state);
  if (previewFrame) {
    previewFrame.srcdoc = compiled.previewDoc;
  }

  if (exportModal?.classList.contains("open")) {
    renderExportModal();
  }
}

siteTitleInput?.addEventListener("input", (event) => {
  commit(() => {
    state.siteTitle = event.target.value;
  });
});

accentInput?.addEventListener("input", (event) => {
  commit(() => {
    state.accent = event.target.value;
  });
});

bgInput?.addEventListener("input", (event) => {
  commit(() => {
    state.bg = event.target.value;
  });
});

document.querySelectorAll("[data-add]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const type = btn.getAttribute("data-add");
    const nextSection = createSection(type);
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
    if (previewFrame) {
      previewFrame.style.width = btn.getAttribute("data-viewport") || "100%";
    }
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

document.getElementById("exportBtn")?.addEventListener("click", () => {
  exportModal?.classList.add("open");
  renderExportModal();
});

document.getElementById("closeExportBtn")?.addEventListener("click", () => {
  exportModal?.classList.remove("open");
});

document.getElementById("copyFileBtn")?.addEventListener("click", async () => {
  const { files } = compileProject(state);
  const text = files[activeExportFile] || "";
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(text);
  }
});

document.getElementById("downloadFileBtn")?.addEventListener("click", () => {
  const { files } = compileProject(state);
  downloadFile(activeExportFile, files[activeExportFile] || "");
});

document.getElementById("downloadAllBtn")?.addEventListener("click", () => {
  const { files } = compileProject(state);
  Object.entries(files).forEach(([name, content]) => {
    downloadFile(name, content);
  });
});

document.getElementById("closeCenterBtn")?.addEventListener("click", () => {
  centerFloatingBox?.classList.add("hidden");
});

render();
