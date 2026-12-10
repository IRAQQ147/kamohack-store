const STORAGE_KEY = "iq_devs_studio_v3";
let activeExportTab = "html";

const DEFAULT_STATE = {
  title: "نحن شباب عراقيون من نقابة المبرمجين",
  email: "info@iqdevs.com",
  primary: "#38bdf8",
  secondary: "#2dd4bf",
  motion: true,
  selectedId: "sec-1",
  sections: [
    {
      id: "sec-1",
      type: "hero",
      label: "الواجهة الرئيسية",
      heading: "نحن شباب عراقيون من نقابة المبرمجين",
      text: "نبني مواقع وأنظمة ويب متطورة بألوان احترافية وتحركات انسيابية تمنح مشروعك حضوراً رقمياً قوياً.",
      img: "https://sympaweb.com/api/img/3/783.webp",
      btnText: "تواصل عبر البريد"
    },
    {
      id: "sec-2",
      type: "about",
      label: "من نحن",
      heading: "خبرة برمجية عراقية بمعايير حديثة",
      text: "فريق من المبرمجين والمصممين العراقيين نطوّر واجهات تفاعلية، لوحات إدارة، وحلول ويب سريعة ومتجاوبة.",
      img: "https://keytime.sa/wp-content/uploads/2025/07/2-4-1200x775.png",
      btnText: "استكشف خدماتنا"
    },
    {
      id: "sec-3",
      type: "gallery",
      label: "معرض الصور",
      heading: "نماذج من أعمالنا وتطوير الويب",
      text: "تصميم مواقع متكاملة وحلول برمجية قابلة للتوسع مع دعم كامل للغة العربية.",
      img: "https://perfectech-wd.com/wp-content/uploads/2016/10/web_development-perfectech.jpg",
      btnText: "اطلب مشروعك"
    },
    {
      id: "sec-4",
      type: "contact",
      label: "تواصل وبريد info",
      heading: "تواصل معنا مباشرة",
      text: "للاستفسارات الرسمية وطلبات المشاريع البرمجية تواصل عبر بريد info.",
      img: "",
      btnText: "مراسلة info"
    }
  ]
};

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(DEFAULT_STATE);
    return { ...structuredClone(DEFAULT_STATE), ...JSON.parse(raw) };
  } catch {
    return structuredClone(DEFAULT_STATE);
  }
}

let state = loadState();

const frame = document.getElementById("previewFrame");
const sectionsList = document.getElementById("sectionsList");
const inspectorForm = document.getElementById("inspectorForm");

function saveAndSync(toastMsg) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  syncControls();
  renderAll();
  if (toastMsg) showToast(toastMsg);
}

function showToast(msg) {
  const box = document.getElementById("floatingToast");
  document.getElementById("floatingText").textContent = msg;
  box.classList.remove("hidden");
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => box.classList.add("hidden"), 1800);
}

function syncControls() {
  document.getElementById("siteTitle").value = state.title;
  document.getElementById("siteEmail").value = state.email;
  document.getElementById("sitePrimary").value = state.primary;
  document.getElementById("siteSecondary").value = state.secondary;
  document.getElementById("siteMotion").checked = Boolean(state.motion);

  const mailLink = document.getElementById("headerMailLink");
  mailLink.href = `mailto:${state.email}`;
  mailLink.textContent = state.email;
}

function generateSiteCSS() {
  return `*{box-sizing:border-box;margin:0;padding:0;font-family:system-ui,-apple-system,"Segoe UI",Tahoma,sans-serif;scroll-behavior:smooth}
body{background:radial-gradient(circle at top,#14223e,#060b17 55%);color:#f8fafc;line-height:1.75;padding-bottom:3rem;overflow-x:hidden}
header{position:sticky;top:0;z-index:20;display:flex;justify-content:space-between;align-items:center;gap:12px;padding:1rem 6%;background:#0d162ae6;backdrop-filter:blur(12px);border-bottom:1px solid #ffffff1a}
.logo{font-weight:900;color:${state.primary};font-size:1.05rem}
.wrap{max-width:1060px;margin:0 auto;padding:0 6%}
.hero{text-align:center;padding:3.5rem 0 2rem}
.pill{display:inline-block;padding:.3rem .95rem;border-radius:999px;background:${state.primary}22;color:${state.primary};border:1px solid ${state.primary}55;font-size:.84rem;font-weight:800;margin-bottom:.8rem}
h1{font-size:clamp(1.9rem,4vw,3.1rem);font-weight:900;margin-bottom:.8rem;background:linear-gradient(90deg,#fff,${state.primary},${state.secondary});-webkit-background-clip:text;color:transparent}
p{color:#94a3b8;margin-bottom:1.3rem}
.btn{display:inline-block;padding:.65rem 1.45rem;border-radius:10px;background:linear-gradient(135deg,${state.primary},${state.secondary});color:#041824;font-weight:800;text-decoration:none;transition:transform .25s ease}
.btn:hover{transform:translateY(-2px)}
.banner{width:100%;max-height:330px;object-fit:cover;border-radius:18px;margin-top:1.8rem;border:1px solid #ffffff1a}
.card{background:#0d162ae6;border:1px solid #ffffff1a;border-radius:20px;padding:1.8rem;margin:2rem 0}
.grid2{display:grid;grid-template-columns:1.1fr .9fr;gap:1.5rem;align-items:center}
.grid2 img{width:100%;height:220px;object-fit:cover;border-radius:14px}
.contact{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:1rem}
.reveal{opacity:${state.motion ? "0" : "1"};transform:${state.motion ? "translateY(-24px)" : "none"};transition:opacity .75s ease,transform .75s ease}
.reveal.show{opacity:1;transform:translateY(0)}
footer{text-align:center;color:#94a3b8;margin-top:3rem;padding-top:1.5rem;border-top:1px solid #ffffff14;font-size:.9rem}
@media(max-width:768px){.grid2{grid-template-columns:1fr}}`;
}

function generateSiteJS() {
  if (!state.motion) return `document.querySelectorAll('.reveal').forEach(el => el.classList.add('show'));`;
  return `const io = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('show'); });
}, { threshold: 0.1 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));`;
}

function generateSiteHTML() {
  const secsHtml = state.sections.map(s => {
    if (s.type === "hero") {
      return `<section class="hero reveal">
        <span class="pill">🇮🇶 شباب عراقيون من نقابة المبرمجين</span>
        <h1>${s.heading}</h1>
        <p>${s.text}</p>
        <a href="mailto:${state.email}" class="btn">${s.btnText}</a>
        ${s.img ? `<img class="banner" src="${s.img}" alt="${s.heading}">` : ""}
      </section>`;
    }
    if (s.type === "about" || s.type === "gallery") {
      return `<section class="card grid2 reveal">
        <div>
          <h2 style="margin-bottom:.5rem;">${s.heading}</h2>
          <p>${s.text}</p>
          <a href="mailto:${state.email}" class="btn">${s.btnText}</a>
        </div>
        ${s.img ? `<img src="${s.img}" alt="${s.heading}">` : ""}
      </section>`;
    }
    return `<section class="card contact reveal">
      <div><h2 style="margin-bottom:.3rem;">${s.heading}</h2><p style="margin:0;">${s.text}</p></div>
      <a href="mailto:${state.email}" class="btn">${state.email}</a>
    </section>`;
  }).join("\n");

  return `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1.0">
<title>${state.title}</title>
<style>
${generateSiteCSS()}
</style>
</head>
<body>
  <header>
    <div class="logo">${state.title}</div>
    <a href="mailto:${state.email}" class="btn">${state.email}</a>
  </header>
  <main class="wrap">${secsHtml}</main>
  <footer>نحن شباب عراقيون من نقابة المبرمجين — ${state.email} &copy; 2026</footer>
  <script>
${generateSiteJS()}
  <\/script>
</body>
</html>`;
}

function getExportContentByTab() {
  if (activeExportTab === "css") return generateSiteCSS();
  if (activeExportTab === "js") return generateSiteJS();
  return generateSiteHTML();
}

function updateExportTabView() {
  document.getElementById("exportedCode").textContent = getExportContentByTab();
  document.querySelectorAll("[data-tab]").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.tab === activeExportTab);
  });
}

function renderAll() {
  frame.srcdoc = generateSiteHTML();
  renderSectionsList();
  renderInspector();
  if (document.getElementById("exportModal").classList.contains("open")) {
    updateExportTabView();
  }
}

function renderSectionsList() {
  sectionsList.innerHTML = "";
  state.sections.forEach((sec, idx) => {
    const item = document.createElement("div");
    item.className = `sec-item ${sec.id === state.selectedId ? "active" : ""}`;
    item.innerHTML = `
      <span>${idx + 1}. ${sec.label}</span>
      <div class="sec-actions">
        <button class="icon-btn" title="أعلى" data-up="${idx}">↑</button>
        <button class="icon-btn" title="أسفل" data-down="${idx}">↓</button>
        <button class="icon-btn" title="تكرار" data-dup="${idx}">⧉</button>
        <button class="icon-btn" title="حذف" data-del="${idx}">✕</button>
      </div>`;
    item.addEventListener("click", e => {
      if (e.target.closest("button")) return;
      state.selectedId = sec.id;
      saveAndSync();
    });
    sectionsList.appendChild(item);
  });

  sectionsList.querySelectorAll("[data-up]").forEach(btn => {
    btn.onclick = () => {
      const i = Number(btn.dataset.up);
      if (i <= 0) return;
      [state.sections[i - 1], state.sections[i]] = [state.sections[i], state.sections[i - 1]];
      saveAndSync("تم تحريك القسم للأعلى");
    };
  });

  sectionsList.querySelectorAll("[data-down]").forEach(btn => {
    btn.onclick = () => {
      const i = Number(btn.dataset.down);
      if (i >= state.sections.length - 1) return;
      [state.sections[i + 1], state.sections[i]] = [state.sections[i], state.sections[i + 1]];
      saveAndSync("تم تحريك القسم للأسفل");
    };
  });

  sectionsList.querySelectorAll("[data-dup]").forEach(btn => {
    btn.onclick = () => {
      const i = Number(btn.dataset.dup);
      const copy = { ...state.sections[i], id: "sec-" + Date.now(), label: state.sections[i].label + " (نسخة)" };
      state.sections.splice(i + 1, 0, copy);
      state.selectedId = copy.id;
      saveAndSync("تم تكرار القسم");
    };
  });

  sectionsList.querySelectorAll("[data-del]").forEach(btn => {
    btn.onclick = () => {
      const i = Number(btn.dataset.del);
      state.sections.splice(i, 1);
      state.selectedId = state.sections[0]?.id || null;
      saveAndSync("تم حذف القسم");
    };
  });
}

function renderInspector() {
  const sec = state.sections.find(s => s.id === state.selectedId);
  if (!sec) {
    inspectorForm.innerHTML = `<p style="color:var(--muted);font-size:.85rem;">اختر قسماً من القائمة لتعديل خصائصه أو أضف قسماً جديداً.</p>`;
    return;
  }
  inspectorForm.innerHTML = `
    <div class="field"><label>اسم القسم في القائمة</label><input id="inpLabel" value="${sec.label}"></div>
    <div class="field"><label>عنوان القسم</label><input id="inpHeading" value="${sec.heading}"></div>
    <div class="field"><label>النص التوضيحي</label><textarea id="inpText">${sec.text}</textarea></div>
    <div class="field"><label>رابط الصورة</label><input id="inpImg" value="${sec.img || ""}" dir="ltr"></div>
    <div class="field"><label>نص الزر</label><input id="inpBtn" value="${sec.btnText}"></div>
  `;

  document.getElementById("inpLabel").oninput = e => { sec.label = e.target.value; saveAndSync(); };
  document.getElementById("inpHeading").oninput = e => { sec.heading = e.target.value; saveAndSync(); };
  document.getElementById("inpText").oninput = e => { sec.text = e.target.value; saveAndSync(); };
  document.getElementById("inpImg").oninput = e => { sec.img = e.target.value; saveAndSync(); };
  document.getElementById("inpBtn").oninput = e => { sec.btnText = e.target.value; saveAndSync(); };
}

// ربط إعدادات الهوية العامة
document.getElementById("siteTitle").oninput = e => { state.title = e.target.value; saveAndSync(); };
document.getElementById("siteEmail").oninput = e => { state.email = e.target.value; saveAndSync(); };
document.getElementById("sitePrimary").oninput = e => { state.primary = e.target.value; saveAndSync(); };
document.getElementById("siteSecondary").oninput = e => { state.secondary = e.target.value; saveAndSync(); };
document.getElementById("siteMotion").onchange = e => { state.motion = e.target.checked; saveAndSync("تم تحديث إعداد الحركة"); };

// إضافة أقسام جديدة
document.querySelectorAll("[data-add]").forEach(btn => {
  btn.onclick = () => {
    const type = btn.dataset.add;
    const id = "sec-" + Date.now();
    state.sections.push({
      id,
      type,
      label: btn.textContent.replace("+ ", ""),
      heading: "عنوان القسم الجديد",
      text: "اكتب وصف القسم هنا ليظهر مباشرة في المعاينة الحية.",
      img: type === "contact" ? "" : "https://keytime.sa/wp-content/uploads/2025/07/2-4-1200x775.png",
      btnText: "تواصل الآن"
    });
    state.selectedId = id;
    saveAndSync("تمت إضافة القسم");
  };
});

// تبديل وضع العرض (سطح المكتب / هاتف)
document.querySelectorAll("[data-view]").forEach(btn => {
  btn.onclick = () => {
    document.querySelectorAll("[data-view]").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    frame.style.width = btn.dataset.view;
  };
});

// إعادة ضبط المشروع
document.getElementById("resetBtn").onclick = () => {
  localStorage.removeItem(STORAGE_KEY);
  state = structuredClone(DEFAULT_STATE);
  saveAndSync("تمت إعادة ضبط المشروع");
};

// نافذة الدخول
const authModal = document.getElementById("authModal");
document.getElementById("openAuthBtn").onclick = () => {
  document.getElementById("authError").textContent = "";
  authModal.classList.add("open");
};
document.getElementById("closeAuthBtn").onclick = () => authModal.classList.remove("open");
document.getElementById("guestAuthBtn").onclick = () => {
  authModal.classList.remove("open");
  showToast("تم الدخول كضيف");
};
document.getElementById("confirmAuthBtn").onclick = () => {
  const code = document.getElementById("authCodeInput").value.trim();
  if (code === "1234" || code === "IQDEVS") {
    document.getElementById("authStatus").textContent = "مدير النظام ✓";
    authModal.classList.remove("open");
    showToast("تم تفعيل وضع الإدارة");
  } else {
    document.getElementById("authError").textContent = "رمز التفعيل غير صحيح (جرّب 1234)";
  }
};

// نافذة التصدير والتحميل
const exportModal = document.getElementById("exportModal");
document.getElementById("openExportBtn").onclick = () => {
  updateExportTabView();
  exportModal.classList.add("open");
};
document.getElementById("closeExportBtn").onclick = () => exportModal.classList.remove("open");

document.querySelectorAll("[data-tab]").forEach(btn => {
  btn.onclick = () => {
    activeExportTab = btn.dataset.tab;
    updateExportTabView();
  };
});

document.getElementById("copyCodeBtn").onclick = () => {
  navigator.clipboard.writeText(getExportContentByTab());
  showToast("تم نسخ الكود");
};

document.getElementById("downloadSiteBtn").onclick = () => {
  const blob = new Blob([generateSiteHTML()], { type: "text/html;charset=utf-8" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "index.html";
  a.click();
  showToast("بدأ تحميل ملف index.html");
};

syncControls();
renderAll();
