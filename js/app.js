/*
  App: loads profile files, wires toolbar, formatting controls, ATS check,
  tabs (Resume, Cover Letter, Emails, Reason for Change, Answers, Tracker), and exports.
*/
const TEMPLATES = {
  "ats-jakes": "01 · Jake's Resume (LaTeX SWE ★)",
  "ats-harvard": "02 · Harvard OCS Classic",
  "ats-faangpath": "03 · FAANGPath Minimal",
  "ats-swiss": "04 · Swiss Clean Minimal",
  "ats-minimal": "05 · ATS Minimal (B&W)",
  "ats-compact": "06 · ATS Compact (1-page)",
  "ats-classic": "07 · ATS Classic (Blue)",
  "ats-modern": "08 · ATS Modern (Teal)",
  "ats-executive": "09 · ATS Executive (Serif)"
};
const TEMPLATE_SHORT = {
  "ats-jakes": "Jake's Resume",
  "ats-harvard": "Harvard OCS",
  "ats-faangpath": "FAANGPath",
  "ats-swiss": "Swiss Minimal",
  "ats-minimal": "ATS Minimal",
  "ats-compact": "ATS Compact",
  "ats-classic": "ATS Classic",
  "ats-modern": "ATS Modern",
  "ats-executive": "ATS Executive"
};

const THEME_PRESETS = [
  { name: "Indigo", hex: "#1d4ed8", dark: "#0f172a", mid: "#1e293b", tint: "#eff6ff", border: "#bfdbfe" },
  { name: "Emerald", hex: "#0f766e", dark: "#0b2523", mid: "#133a37", tint: "#ecfdf5", border: "#a7f3d0" },
  { name: "Violet", hex: "#6d28d9", dark: "#1b1033", mid: "#2d1a54", tint: "#f5f3ff", border: "#ddd6fe" },
  { name: "Charcoal", hex: "#334155", dark: "#0f172a", mid: "#1e293b", tint: "#f1f5f9", border: "#cbd5e1" },
  { name: "Crimson", hex: "#be123c", dark: "#2b0c16", mid: "#4c1324", tint: "#fff1f2", border: "#fecdd3" },
  { name: "Ocean", hex: "#0369a1", dark: "#0a2233", mid: "#103752", tint: "#f0f9ff", border: "#bae6fd" }
];

function applyAppTheme(hex) {
  const root = document.documentElement;
  const preset = THEME_PRESETS.find(p => p.hex.toLowerCase() === String(hex).toLowerCase());
  root.style.setProperty("--brand", hex);
  root.style.setProperty("--brand-dark", preset ? preset.dark : `color-mix(in srgb, ${hex} 26%, #090d16)`);
  root.style.setProperty("--brand-mid", preset ? preset.mid : `color-mix(in srgb, ${hex} 42%, #111827)`);
  root.style.setProperty("--brand-tint", preset ? preset.tint : `color-mix(in srgb, ${hex} 10%, white)`);
  root.style.setProperty("--brand-border", preset ? preset.border : `color-mix(in srgb, ${hex} 30%, white)`);
  document.querySelectorAll(".swatch").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.hex.toLowerCase() === String(hex).toLowerCase());
  });
  if ($("customThemeColor")) $("customThemeColor").value = hex;
  const fav = document.querySelector('link[rel="icon"]');
  if (fav) {
    const enc = encodeURIComponent(hex);
    fav.href = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='8' fill='${enc}'/%3E%3Cpath d='M10 7h8.5L23 11.5V24a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 9 24V8.5A1.5 1.5 0 0 1 10.5 7Z' fill='none' stroke='white' stroke-width='2' stroke-linejoin='round'/%3E%3Cpath d='M18 7v5h5M13 15.5h6M13 19.5h6M13 22.5h3.5' fill='none' stroke='white' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E`;
  }
  store.set("themeColor", hex);
}

function applyColorMode(mode) {
  const dark = mode === "dark";
  document.documentElement.dataset.mode = dark ? "dark" : "light";
  const btn = $("modeToggleBtn");
  if (btn) btn.textContent = dark ? "☀️ Light" : "🌙 Dark";
  store.set("colorMode", dark ? "dark" : "light");
}

function applyRevisionPanel(open) {
  const ws = document.querySelector(".workspace");
  const panel = $("revisionPanel");
  const btn = $("toggleRevisionBtn");
  if (ws) ws.classList.toggle("rev-closed", !open);
  if (panel) panel.hidden = !open;
  if (btn) btn.textContent = open ? "Hide Key Points" : "Show Key Points";
  store.set("revOpen", open);
  updatePageEstimate();
}

function initThemePicker() {
  const wrap = $("themeSwatches");
  if (!wrap) return;
  wrap.innerHTML = THEME_PRESETS.map(p =>
    `<button type="button" class="swatch" data-hex="${p.hex}" title="${p.name}" style="background:${p.hex}" aria-label="${p.name} theme"></button>`
  ).join("");
  wrap.addEventListener("click", e => {
    const btn = e.target.closest(".swatch");
    if (btn) applyAppTheme(btn.dataset.hex);
  });
  $("customThemeColor").addEventListener("input", e => applyAppTheme(e.target.value));
  applyAppTheme(store.get("themeColor", THEME_PRESETS[0].hex));

  // Dark / Light mode
  applyColorMode(store.get("colorMode", "light"));
  $("modeToggleBtn").addEventListener("click", () => {
    const next = document.documentElement.dataset.mode === "dark" ? "light" : "dark";
    applyColorMode(next);
  });

  // Right-side Key Points panel open/close
  applyRevisionPanel(store.get("revOpen", true));
  $("toggleRevisionBtn").addEventListener("click", () => {
    applyRevisionPanel($("revisionPanel").hidden);
  });
  $("revisionPanel").addEventListener("click", e => {
    if (e.target.id === "closeRevisionBtn") applyRevisionPanel(false);
  });
}

const CONTACT_MODES = {
  "icons": "Icons with embedded links",
  "icon-label": "Icon + label",
  "icon-url": "Icon + URL",
  "text": "Plain text URLs (max ATS)"
};
const FONTS = {
  "": "",
  arial: "Arial, Helvetica, sans-serif",
  calibri: 'Calibri, Carlito, "Segoe UI", Arial, sans-serif',
  helvetica: "Helvetica, Arial, sans-serif",
  georgia: 'Georgia, "Times New Roman", serif',
  garamond: 'Garamond, "EB Garamond", Georgia, serif',
  times: '"Times New Roman", Times, serif'
};

const SECTION_LABELS = {
  summary: "Summary",
  skills: "Skills",
  experience: "Experience",
  projects: "Projects",
  certifications: "Certifications",
  education: "Education",
  strengths: "Strengths"
};

const store = {
  get(key, fallback) { try { return JSON.parse(localStorage.getItem(`rb.${key}`)) ?? fallback; } catch { return fallback; } },
  set(key, value) { try { localStorage.setItem(`rb.${key}`, JSON.stringify(value)); } catch { /* private mode */ } }
};

const $ = id => document.getElementById(id);
const state = {
  candidateId: null,
  profileId: null,
  template: "ats-classic",
  contactMode: store.get("contactMode", "icons"),
  tab: store.get("tab", "resume"),
  format: { fontSize: 100, spacing: 1, font: "" },
  hiddenSections: [],
  editMode: false,
  job: { company: "", role: "", manager: "", recruiterEmail: "", source: "" },
  tracker: []
};

// Candidate-scoped localStorage (falls back to legacy unscoped key so existing data is preserved)
const cStore = {
  get(key, fallback) {
    const scoped = state.candidateId ? store.get(`c.${state.candidateId}.${key}`, null) : null;
    if (scoped !== null) return scoped;
    return state.candidateId === "raman-shakya" ? store.get(key, fallback) : fallback;
  },
  set(key, value) {
    if (state.candidateId) store.set(`c.${state.candidateId}.${key}`, value);
  }
};

function currentCandidate() {
  return ResumeBuilder.candidates.find(c => c.id === state.candidateId) || ResumeBuilder.candidates[0];
}

function loadScript(src) {
  return new Promise(resolve => {
    const s = document.createElement("script");
    s.src = src;
    s.onload = resolve;
    s.onerror = () => { console.error(`Could not load ${src}`); resolve(); };
    document.body.appendChild(s);
  });
}

function currentProfile() {
  return ResumeBuilder.profiles.find(p => p.id === state.profileId) || ResumeBuilder.profiles[0] || { id: "master", label: "Master" };
}

let toastTimer;
function showToast(msg) {
  const el = $("toast");
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 2000);
}

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    showToast("Copied to clipboard");
  } catch {
    const ta = Object.assign(document.createElement("textarea"), { value: text });
    ta.style.cssText = "position:fixed;opacity:0";
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    ta.remove();
    showToast("Copied to clipboard");
  }
}

/* ---------- Formatting (font size, spacing, font family) ---------- */
function applyFormatting() {
  const fs = (state.format.fontSize / 100).toFixed(2);
  const sp = String(state.format.spacing);
  const fontVal = FONTS[state.format.font] || "";
  [$("resume"), $("coverLetter")].forEach(el => {
    el.style.setProperty("--fs", fs);
    el.style.setProperty("--sp", sp);
    if (fontVal) el.style.setProperty("--font-override", fontVal);
    else el.style.removeProperty("--font-override");
  });
  $("fsValue").textContent = `${state.format.fontSize}%`;
  $("spacingSelect").value = String(state.format.spacing);
  $("fontSelect").value = state.format.font;
  cStore.set("format", state.format);
  updatePageEstimate();
}

function estimatePages(el = $("resume")) {
  if (!el || !el.offsetWidth) return 1;
  const printableWidthPx = 794 - 2 * 37.8;
  const scale = printableWidthPx / el.offsetWidth;
  return (el.scrollHeight * scale) / (1123 - 2 * 37.8);
}

function updatePageEstimate() {
  const isLetter = state.tab === "letter";
  const target = isLetter ? $("coverLetter") : $("resume");
  const pages = estimatePages(target);
  $("pageInfo").hidden = !["resume", "letter"].includes(state.tab);
  if (!$("pageInfo").hidden) {
    $("pageEstimate").textContent = `≈ ${pages.toFixed(1)} page${pages > 1.05 ? "s" : ""}`;
    $("pageEstimate").className = pages > 1.05 && state.template === "ats-compact" ? "over-one" : "";
  }
}

function fitToOnePage() {
  setTab("resume");
  // Start from current spacing or tighten to 0.75, then step fontSize down until <= 1.0 page
  state.format.spacing = 0.75;
  state.format.fontSize = 100;
  applyFormatting();
  while (estimatePages($("resume")) > 1.0 && state.format.fontSize > 75) {
    state.format.fontSize -= 5;
    applyFormatting();
  }
  const pages = estimatePages($("resume"));
  showToast(pages <= 1.02 ? `Fitted to 1 page (${state.format.fontSize}% font)` : `At minimum (${state.format.fontSize}%) — try ATS Compact or trim bullets`);
}

/* ---------- Duplicate check & Tracker ---------- */
function checkDuplicate() {
  const co = state.job.company.trim().toLowerCase();
  const warn = $("dupWarning");
  if (!co) { warn.hidden = true; return; }
  const matches = state.tracker.filter(a => a.company.trim().toLowerCase() === co);
  if (!matches.length) { warn.hidden = true; return; }
  const last = matches[0];
  warn.hidden = false;
  warn.innerHTML = `<strong>Already applied:</strong> ${escapeHtml(last.company)} (${escapeHtml(last.role)}) on ${escapeHtml(last.date)} — status: <em>${escapeHtml(last.status)}</em>.`;
}

function renderTracker() {
  $("trackerPane").innerHTML = renderTrackerHtml(state.tracker);
  $("trackerCount").textContent = state.tracker.length ? String(state.tracker.length) : "";
  checkDuplicate();
}

function logCurrentApplication() {
  const company = state.job.company.trim();
  const profile = currentProfile();
  const role = state.job.role.trim() || profile.application?.targetRole || "Software Engineer";
  if (!company) {
    $("jobCompany").focus();
    showToast("Enter a Company name first");
    return;
  }
  const entry = {
    id: `${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    date: new Date().toISOString().slice(0, 10),
    company,
    role,
    source: state.job.source.trim(),
    profileId: profile.id,
    profileLabel: profile.label,
    template: state.template,
    templateLabel: TEMPLATES[state.template] || state.template,
    status: "Applied",
    notes: state.job.recruiterEmail ? `HR: ${state.job.recruiterEmail}` : ""
  };
  state.tracker.unshift(entry);
  cStore.set("tracker", state.tracker);
  renderTracker();
  showToast(`Logged ${company} in Tracker`);
}

function exportTrackerCsv() {
  const cols = ["date", "company", "role", "source", "profileLabel", "templateLabel", "status", "notes"];
  const esc = v => `"${String(v ?? "").replace(/"/g, '""')}"`;
  const lines = [cols.join(","), ...state.tracker.map(r => cols.map(c => esc(r[c])).join(","))];
  const prefix = (currentCandidate()?.displayName || "Candidate").replace(/\s+/g, "_");
  download(`${prefix}_Applications_${new Date().toISOString().slice(0, 10)}.csv`, lines.join("\n"), "text/csv;charset=utf-8");
}

/* ---------- Main render ---------- */
function renderSectionToggles(available) {
  const el = $("sectionToggles");
  if (!el) return;
  el.innerHTML = available.map(key => {
    const checked = !state.hiddenSections.includes(key);
    return `<label class="toggle-chip"><input type="checkbox" data-section="${key}"${checked ? " checked" : ""}><span>${escapeHtml(SECTION_LABELS[key] || key)}</span></label>`;
  }).join("");
}

function renderAudit(resolved) {
  const pages = estimatePages($("resume"));
  const { issues, problems } = auditResume(resolved, $("resume").innerText, pages, state.contactMode);
  const badge = $("auditBadge");
  badge.textContent = problems ? String(problems) : "✓";
  badge.className = `badge ${problems ? "warn-badge" : "ok-badge"}`;
  $("auditList").innerHTML = issues.map(i => `<div class="audit-item ${i.level}">${escapeHtml(i.msg)}</div>`).join("");
}

function setEditMode(on) {
  state.editMode = on;
  const resume = $("resume");
  resume.contentEditable = on ? "true" : "false";
  resume.classList.toggle("is-editing", on);
  $("toggleEditMode").textContent = on ? "Done editing" : "Edit on page";
  $("toggleEditMode").classList.toggle("primary", on);
  $("resetLiveEdit").hidden = !on;
  $("editHint").hidden = !on;
  $("editHint").textContent = "Editing live — click anywhere on the resume to tweak text for this company. Download PDF prints your edits; Reset restores from file.";
}

function renderQuickTemplates(profile) {
  const wrap = $("quickTemplates");
  if (!wrap) return;
  const picks = (profile.recommendedTemplates?.length ? profile.recommendedTemplates : ["ats-jakes", "ats-faangpath", "ats-harvard"])
    .filter(k => TEMPLATES[k]);
  wrap.innerHTML = picks.map(key =>
    `<button type="button" class="quick-pill${state.template === key ? " active" : ""}" data-quick-tpl="${key}">${escapeHtml(TEMPLATE_SHORT[key] || key)}</button>`
  ).join("");
}

function render() {
  const profile = currentProfile();
  const baseResolved = resolveResume(ResumeBuilder.master, profile);
  renderSectionToggles(baseResolved.sections);
  const resolved = {
    ...baseResolved,
    sections: baseResolved.sections.filter(s => !state.hiddenSections.includes(s))
  };

  if (state.editMode) setEditMode(false);
  const resume = $("resume");
  resume.className = `resume ${state.template}`;
  resume.innerHTML = renderResumeHtml(resolved, state.contactMode);

  const letter = $("coverLetter");
  letter.className = `resume letter-doc ${state.template}`;
  letter.innerHTML = renderCoverLetterHtml(resolved, state.job, state.contactMode);

  $("emailsPane").innerHTML = renderEmailsHtml(resolved, state.job, profile);
  $("reasonPane").innerHTML = renderReasonHtml(resolved, state.job);
  $("answersPane").innerHTML = renderAnswersHtml(resolved, state.job);
  $("hrPane").innerHTML = renderHrInfoHtml(resolved, state.job);
  $("prepPane").innerHTML = renderInterviewPrepHtml(resolved, state.job, profile);
  if ($("revisionPanel")) $("revisionPanel").innerHTML = renderRevisionPanelHtml(resolved, profile);

  $("templateName").textContent = `${profile.label} · ${TEMPLATES[state.template]}`;
  $("iconWarning").hidden = state.contactMode !== "icons";
  renderQuickTemplates(profile);
  applyFormatting();
  renderAudit(resolved);
  runAtsCheck();
  checkDuplicate();
}

function setTab(tab) {
  state.tab = tab;
  store.set("tab", tab);
  document.body.dataset.tab = tab;
  document.querySelectorAll("[data-tab]").forEach(b => b.classList.toggle("active", b.dataset.tab === tab));
  document.querySelectorAll("[data-pane]").forEach(p => p.classList.toggle("active", p.dataset.pane === tab));
  if ($("headerGuideBtn")) $("headerGuideBtn").classList.toggle("is-active", tab === "guide");
  $("printResume").textContent = tab === "letter" ? "Download Letter PDF" : "Download PDF";
  updatePageEstimate();
}

/* ---------- ATS keyword check ---------- */
const COMMON_KEYWORDS = [
  "TypeScript", "JavaScript", "Angular", "AngularJS", "React", "Next.js", "Vue", "Svelte", "NgRx", "Redux", "RxJS", "Signals",
  "HTML", "CSS", "SCSS", "Tailwind", "Bootstrap", "Material UI", "Angular Material", "Webpack", "Vite", "SSR", "PWA",
  "Micro Frontends", "Module Federation", "Accessibility", "WCAG", "i18n", "Responsive Design", "Performance Optimization",
  "Node.js", "Express", "NestJS", "Python", "Flask", "Django", "FastAPI", "Java", "Spring Boot", "Spring Security", "Hibernate",
  "JPA", "Microservices", "REST", "RESTful", "GraphQL", "gRPC", "WebSockets", "JWT", "OAuth", "RBAC", "SSO",
  "SQL", "NoSQL", "PostgreSQL", "MySQL", "MongoDB", "Redis", "Elasticsearch", "Kafka", "RabbitMQ", "Celery", "SQLAlchemy",
  "Docker", "Kubernetes", "Helm", "Terraform", "Ansible", "Jenkins", "GitHub Actions", "GitLab CI", "CI/CD", "AWS", "EC2", "S3",
  "Lambda", "Azure", "GCP", "Google Cloud", "Linux", "Nginx", "Bash", "Serverless", "Prometheus", "Grafana", "Monitoring",
  "Jest", "Jasmine", "Karma", "Cypress", "Playwright", "Selenium", "Pytest", "JUnit", "Unit Testing", "E2E Testing", "TDD", "Postman",
  "Git", "GitHub", "GitLab", "Bitbucket", "Jira", "Agile", "Scrum", "Code Review", "System Design", "Design Patterns", "OOP",
  "Data Structures", "Multi-Tenant", "Nx", "Monorepo", "LLM", "Generative AI", "OpenAI", "LangChain", "RAG", "MCP", "Claude"
];

function keywordUniverse() {
  const fromMaster = ResumeBuilder.master.skills.flatMap(s => s.items.split(","));
  const fromProfiles = ResumeBuilder.profiles.flatMap(p => (p.skills || []).filter(s => typeof s === "object" && s.items).flatMap(s => s.items.split(",")));
  const seen = new Map();
  [...COMMON_KEYWORDS, ...fromMaster, ...fromProfiles].forEach(raw => {
    const term = raw.replace(/\(.*?\)/g, "").trim();
    if (term.length > 1 && !seen.has(term.toLowerCase())) seen.set(term.toLowerCase(), term);
  });
  return [...seen.values()];
}

function containsTerm(haystack, term) {
  const variants = new Set([term.toLowerCase(), term.toLowerCase().replace(/s$/, "")]);
  return [...variants].some(v => {
    if (v.length < 2) return false;
    const escaped = v.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    return new RegExp(`(^|[^a-z0-9+#])${escaped}($|[^a-z0-9+#])`, "i").test(haystack);
  });
}

function profilePlainText(profile) {
  const r = resolveResume(ResumeBuilder.master, profile);
  return [
    r.headline,
    ...r.summary,
    ...r.skills.map(s => `${s.label} ${s.items}`),
    ...r.experience.flatMap(j => [j.role, j.project, j.stack, ...j.groups.flatMap(g => [g.title, ...g.bullets])]),
    r.strengths
  ].filter(Boolean).join(" ");
}

function runAtsCheck() {
  const jd = $("jdInput").value.trim();
  const out = $("atsResult");
  if (!jd) { out.innerHTML = '<p class="small">Paste a job description to score all profiles and see missing keywords.</p>'; return; }
  const resumeText = $("resume").innerText;
  const masterText = JSON.stringify(ResumeBuilder.master);
  const found = keywordUniverse().filter(t => containsTerm(jd, t));
  const matched = [], inMaster = [], missing = [];
  found.forEach(t => {
    if (containsTerm(resumeText, t)) matched.push(t);
    else if (containsTerm(masterText, t)) inMaster.push(t);
    else missing.push(t);
  });
  const score = found.length ? Math.round((matched.length / found.length) * 100) : 0;

  // Score every profile against this JD so the user can 1-click switch to the best match
  const ranked = ResumeBuilder.profiles.map(p => {
    const txt = profilePlainText(p);
    const hits = found.filter(t => containsTerm(txt, t)).length;
    const pct = found.length ? Math.round((hits / found.length) * 100) : 0;
    return { id: p.id, label: p.label, pct };
  }).sort((a, b) => b.pct - a.pct);

  const rankRows = ranked.map((r, idx) => {
    const active = r.id === state.profileId;
    return `<div class="rank-row${active ? " is-active" : ""}">
      <span>${idx === 0 ? "★ " : ""}${escapeHtml(r.label)}</span>
      <span class="rank-right"><strong>${r.pct}%</strong>${active ? '<em class="small">active</em>' : `<button class="btn-xs" data-switch-profile="${escapeHtml(r.id)}">Use</button>`}</span>
    </div>`;
  }).join("");

  const chips = (list, cls) => list.map(t => `<span class="chip ${cls}">${escapeHtml(t)}</span>`).join("") || '<span class="small">—</span>';
  out.innerHTML = `
    <div class="score"><strong>${score}%</strong> keyword match <span class="small">(${matched.length}/${found.length})</span></div>
    ${found.length ? `<div class="chip-label">Best profile for this JD</div><div class="rank-list">${rankRows}</div>` : ""}
    <div class="chip-label">In this resume</div><div class="chips">${chips(matched, "ok")}</div>
    <div class="chip-label">In master content, not this profile</div><div class="chips">${chips(inMaster, "warn")}</div>
    <div class="chip-label">Not in your content (add only if true)</div><div class="chips">${chips(missing, "bad")}</div>`;
}

/* ---------- Toolbar & exports ---------- */
function fillSelect(el, entries, value) {
  el.innerHTML = entries.map(([v, label]) => `<option value="${escapeHtml(v)}">${escapeHtml(label)}</option>`).join("");
  if (value !== null) el.value = value;
}

function selectProfile(id) {
  state.profileId = id;
  const profile = currentProfile();
  const saved = cStore.get("templateByProfile", {});
  state.template = saved[profile.id] || profile.template || "ats-classic";
  if (!TEMPLATES[state.template]) state.template = "ats-classic";
  $("templateSelect").value = state.template;
  cStore.set("profile", profile.id);
  render();
}

async function standaloneHtml() {
  let css = "";
  try { css = await fetch("styles.css").then(r => r.text()); } catch {
    try { css = [...document.styleSheets].flatMap(s => [...s.cssRules].map(r => r.cssText)).join("\n"); } catch { /* blocked on file:// */ }
  }
  if (!css) throw new Error("css");
  const target = state.tab === "letter" ? $("coverLetter") : $("resume");
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${escapeHtml(ResumeBuilder.master.name)}</title><style>${css}</style></head><body class="standalone"><main class="workspace"><section class="preview-area">${target.outerHTML}</section></main></body></html>`;
}

function download(name, content, type) {
  const url = URL.createObjectURL(new Blob([content], { type }));
  const a = Object.assign(document.createElement("a"), { href: url, download: name });
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function fileBase() {
  const p = currentProfile();
  const base = p.fileName || `${ResumeBuilder.master.name.replace(/\s+/g, "_")}_${p.id}_Resume`;
  if (state.tab === "letter") {
    const co = state.job.company.trim().replace(/[^a-z0-9]+/gi, "_").replace(/^_|_$/g, "");
    return `${ResumeBuilder.master.name.replace(/\s+/g, "_")}_Cover_Letter${co ? `_${co}` : ""}`;
  }
  return base;
}

async function init() {
  // Load candidate files from candidates/index.js
  for (const file of ResumeBuilder.candidateFiles) {
    const before = ResumeBuilder.candidates.length;
    await loadScript(`candidates/${file}`);
    if (ResumeBuilder.candidates.length > before) {
      ResumeBuilder.candidates[ResumeBuilder.candidates.length - 1].fileName = file;
    }
  }
  // Load any uploaded candidate files saved in browser localStorage
  const loadUploaded = () => store.get("uploadedCandidates", []);
  for (const u of loadUploaded()) ResumeBuilder.addCandidate({ ...u, uploaded: true }, true);

  if (!ResumeBuilder.candidates.length) {
    $("resume").innerHTML = "<p>No candidate files loaded. Check <code>candidates/index.js</code>.</p>";
    return;
  }

  const refreshCandidateDropdown = () => {
    fillSelect($("candidateSelect"), ResumeBuilder.candidates.map(c => [c.id, c.uploaded ? `${c.displayName} (uploaded)` : c.displayName]), state.candidateId);
  };
  initThemePicker();
  refreshCandidateDropdown();
  fillSelect($("templateSelect"), Object.entries(TEMPLATES), "ats-classic");
  fillSelect($("contactSelect"), Object.entries(CONTACT_MODES), state.contactMode);
  $("jdInput").value = store.get("jd", "");

  document.querySelectorAll("[data-job]").forEach(input => {
    input.addEventListener("input", () => {
      state.job[input.dataset.job] = input.value;
      cStore.set("job", state.job);
      render();
    });
  });

  // URL overrides: ?candidate=<id>&profile=<id>&template=<key>&links=<mode>&tab=<tab>
  const params = new URLSearchParams(location.search);
  if (CONTACT_MODES[params.get("links")]) { state.contactMode = params.get("links"); $("contactSelect").value = state.contactMode; }

  const sleep = ms => new Promise(r => setTimeout(r, ms));
  let mailerState = {
    attachment: null,
    running: false,
    stopRequested: false,
    failedList: [],
    dirtyEmail: false
  };

  function getBrevoCfg() {
    const defName = titleCaseName(ResumeBuilder.master.name);
    const defEmail = ResumeBuilder.master.contact.email || "";
    return { apiKey: "", senderName: defName, senderEmail: defEmail, delayMs: 800, ...cStore.get("brevo", {}) };
  }

  function loadProfileIntoMailer(force = false) {
    if (!force && mailerState.dirtyEmail) return;
    if (!$("mailerSubject")) return;
    const profile = currentProfile();
    const resolved = resolveResume(ResumeBuilder.master, profile);
    const tpl = defaultMailerTemplate(resolved, state.job, profile);
    $("mailerSubject").value = tpl.subject;
    $("mailerBody").value = tpl.body;
    mailerState.dirtyEmail = false;
  }

  function updateRecipientStats() {
    const parsed = parseRecipients($("mailerRecipients").value);
    const parts = [];
    parts.push(`<span class="chip ok">Valid: ${parsed.valid.length}</span>`);
    if (parsed.duplicates) parts.push(`<span class="chip warn">Duplicates removed: ${parsed.duplicates}</span>`);
    if (parsed.invalid.length) parts.push(`<span class="chip bad">Invalid (${parsed.invalid.length}): ${escapeHtml(parsed.invalid.slice(0, 4).join(", "))}${parsed.invalid.length > 4 ? "…" : ""}</span>`);
    if (parsed.valid.length > 300) parts.push(`<span class="chip warn">Note: Brevo free tier allows 300/day</span>`);
    $("recipientStats").innerHTML = parts.join("");
    return parsed;
  }

  function readCredsFromUi() {
    return {
      apiKey: $("brevoApiKey").value.trim(),
      senderName: $("brevoSenderName").value.trim() || titleCaseName(ResumeBuilder.master.name),
      senderEmail: $("brevoSenderEmail").value.trim(),
      delayMs: Math.max(200, Number($("brevoDelay").value) || 800)
    };
  }

  async function runBatch(recipients) {
    const creds = readCredsFromUi();
    const subject = $("mailerSubject").value.trim();
    const body = $("mailerBody").value.trim();
    if (!creds.apiKey) return showToast("Enter your Brevo API Key first");
    if (!creds.senderEmail) return showToast("Enter your verified Sender Email");
    if (!subject || !body) return showToast("Subject and Email Body are required");
    if (!recipients.length) return showToast("Add at least 1 valid recipient email");

    if (recipients.length > 1 && !confirm(`Send ${recipients.length} individual emails via Brevo${mailerState.attachment ? ` with attachment "${mailerState.attachment.name}"` : " (no attachment)"}?`)) {
      return;
    }

    mailerState.running = true;
    mailerState.stopRequested = false;
    mailerState.failedList = [];
    $("startBatchBtn").disabled = true;
    $("stopBatchBtn").hidden = false;
    $("retryFailedBtn").hidden = true;
    $("mailerProgressWrap").hidden = false;
    $("mailerLogWrap").hidden = false;
    $("mailerLogBody").innerHTML = "";

    let sent = 0, failed = 0;
    for (let i = 0; i < recipients.length; i++) {
      if (mailerState.stopRequested) break;
      const toEmail = recipients[i];
      const row = document.createElement("tr");
      row.innerHTML = `<td>${i + 1}</td><td>${escapeHtml(toEmail)}</td><td><span class="chip warn">Sending…</span></td><td></td>`;
      $("mailerLogBody").prepend(row);
      try {
        const res = await sendViaBrevo({ ...creds, toEmail, subject, body, attachment: mailerState.attachment });
        sent++;
        row.children[2].innerHTML = '<span class="chip ok">Sent</span>';
        row.children[3].textContent = res.messageId ? `ID: ${res.messageId}` : "Delivered to Brevo";
      } catch (err) {
        failed++;
        mailerState.failedList.push(toEmail);
        row.children[2].innerHTML = '<span class="chip bad">Failed</span>';
        row.children[3].textContent = err.message || "Request failed";
      }
      const done = i + 1;
      const pct = Math.round((done / recipients.length) * 100);
      $("mailerProgressFill").style.width = `${pct}%`;
      $("mailerProgressText").textContent = `${done}/${recipients.length} processed · Sent: ${sent} · Failed: ${failed}${mailerState.stopRequested ? " (Stopped)" : ""}`;
      if (i < recipients.length - 1 && !mailerState.stopRequested) await sleep(creds.delayMs);
    }

    mailerState.running = false;
    $("startBatchBtn").disabled = false;
    $("stopBatchBtn").hidden = true;
    $("retryFailedBtn").hidden = !mailerState.failedList.length;
    showToast(mailerState.stopRequested ? `Stopped (${sent} sent, ${failed} failed)` : `Done: ${sent} sent, ${failed} failed`);
  }

  function initMailer() {
    mailerState.attachment = null;
    mailerState.dirtyEmail = false;
    $("mailerPane").innerHTML = renderMailerShellHtml(getBrevoCfg());
    loadProfileIntoMailer(true);
    updateRecipientStats();

    $("toggleKeyVis").addEventListener("click", () => {
      const inp = $("brevoApiKey");
      const show = inp.type === "password";
      inp.type = show ? "text" : "password";
      $("toggleKeyVis").textContent = show ? "Hide" : "Show";
    });
    $("saveBrevoBtn").addEventListener("click", () => {
      cStore.set("brevo", readCredsFromUi());
      showToast("Brevo credentials saved locally");
    });
    $("clearBrevoBtn").addEventListener("click", () => {
      cStore.set("brevo", { apiKey: "", senderName: titleCaseName(ResumeBuilder.master.name), senderEmail: ResumeBuilder.master.contact.email || "", delayMs: 800 });
      $("brevoApiKey").value = "";
      showToast("Brevo API key cleared");
    });
    $("testBrevoBtn").addEventListener("click", () => {
      const email = $("brevoSenderEmail").value.trim();
      if (!email) return showToast("Enter your verified Sender Email first");
      runBatch([email]);
    });
    $("mailerRecipients").addEventListener("input", updateRecipientStats);
    $("sampleArrayBtn").addEventListener("click", () => {
      $("mailerRecipients").value = JSON.stringify(["hr@company1.com", "recruiter@company2.com", "talent@company3.com"], null, 2);
      updateRecipientStats();
    });
    $("clearRecipientsBtn").addEventListener("click", () => {
      $("mailerRecipients").value = "";
      updateRecipientStats();
    });
    $("loadProfileEmailBtn").addEventListener("click", () => {
      loadProfileIntoMailer(true);
      showToast(`Loaded email for ${currentProfile().label}`);
    });
    $("mailerSubject").addEventListener("input", () => { mailerState.dirtyEmail = true; });
    $("mailerBody").addEventListener("input", () => { mailerState.dirtyEmail = true; });

    $("mailerAttachment").addEventListener("change", async e => {
      const file = e.target.files[0];
      if (!file) return;
      try {
        const content = await readFileAsBase64(file);
        const kb = Math.round(file.size / 1024);
        mailerState.attachment = { name: file.name, content, size: file.size };
        $("attachStatus").innerHTML = `<strong>${escapeHtml(file.name)}</strong> (${kb} KB) — ready to attach.${kb > 5120 ? ' <span style="color:#b91c1c">Warning: large file (&gt;5MB)</span>' : ""}`;
        $("removeAttachBtn").hidden = false;
        showToast(`Attached ${file.name}`);
      } catch {
        showToast("Could not read attachment");
      }
    });
    $("removeAttachBtn").addEventListener("click", () => {
      mailerState.attachment = null;
      $("mailerAttachment").value = "";
      $("attachStatus").textContent = "No file attached yet. Click “Download PDF” at top-right first, then select the saved PDF here.";
      $("removeAttachBtn").hidden = true;
    });

    $("startBatchBtn").addEventListener("click", () => {
      if (mailerState.running) return;
      const { valid } = updateRecipientStats();
      runBatch(valid);
    });
    $("stopBatchBtn").addEventListener("click", () => { mailerState.stopRequested = true; });
    $("retryFailedBtn").addEventListener("click", () => {
      if (!mailerState.running && mailerState.failedList.length) runBatch([...mailerState.failedList]);
    });
  }

  function selectCandidate(id, urlProfileId = null, urlTemplate = null) {
    const cand = ResumeBuilder.useCandidate(id);
    if (!cand) return;
    state.candidateId = cand.id;
    store.set("candidate", cand.id);
    $("candidateSelect").value = cand.id;
    $("appHeading").textContent = `${cand.displayName} — Job Application Kit`;

    // Load candidate-scoped state
    state.format = { fontSize: 100, spacing: 1, font: "", ...cStore.get("format", {}) };
    state.hiddenSections = cStore.get("hiddenSections", []);
    state.job = { company: "", role: "", manager: "", recruiterEmail: "", source: "", ...cStore.get("job", {}) };
    state.tracker = cStore.get("tracker", []);
    document.querySelectorAll("[data-job]").forEach(inp => { inp.value = state.job[inp.dataset.job] || ""; });

    fillSelect($("profileSelect"), ResumeBuilder.profiles.map(p => [p.id, p.label]), null);
    const startProf = urlProfileId || cStore.get("profile", null);
    const initialProf = ResumeBuilder.profiles.some(p => p.id === startProf) ? startProf : ResumeBuilder.profiles[0]?.id;
    $("profileSelect").value = initialProf;
    selectProfile(initialProf);
    if (urlTemplate && TEMPLATES[urlTemplate]) {
      state.template = urlTemplate;
      $("templateSelect").value = state.template;
      render();
    }

    $("guidePane").innerHTML = renderGuideHtml(cand, loadUploaded());
    initMailer();
    renderTracker();
  }

  async function handleCandidateUpload(file) {
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = parseCandidateFileText(text, file.name);
      const list = loadUploaded().filter(u => u.id !== parsed.id);
      list.unshift(parsed);
      store.set("uploadedCandidates", list);
      ResumeBuilder.addCandidate(parsed, true);
      state.candidateId = parsed.id;
      refreshCandidateDropdown();
      selectCandidate(parsed.id);
      setTab("resume");
      closeWelcome();
      showToast(`Saved & loaded ${parsed.displayName} (${parsed.profiles.length} profile${parsed.profiles.length > 1 ? "s" : ""})`);
    } catch (err) {
      showToast(err.message || "Invalid candidate file");
      alert(err.message || "Could not parse candidate file.");
    }
  }

  function openWelcome() {
    $("welcomeModal").hidden = false;
  }
  function closeWelcome() {
    $("welcomeModal").hidden = true;
    store.set("onboarded", true);
  }

  const startCand = params.get("candidate") || store.get("candidate", null);
  const initialCand = ResumeBuilder.candidates.some(c => c.id === startCand) ? startCand : ResumeBuilder.candidates[0]?.id;
  selectCandidate(initialCand, params.get("profile"), params.get("template"));
  setTab(params.get("tab") || state.tab || "resume");

  // Show welcome modal on first visit (unless deep-linked with ?candidate= or ?profile=)
  if (!store.get("onboarded", false) && !params.get("candidate") && !params.get("profile")) {
    openWelcome();
  }

  // Header ? Guide link
  $("headerGuideBtn").addEventListener("click", () => setTab("guide"));

  // Welcome modal actions
  $("closeWelcomeBtn").addEventListener("click", closeWelcome);
  $("welcomeContinueBtn").addEventListener("click", closeWelcome);
  $("welcomeModal").addEventListener("click", e => { if (e.target === $("welcomeModal")) closeWelcome(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape" && !$("welcomeModal").hidden) closeWelcome(); });
  $("welcomeCopyPrompt").addEventListener("click", () => copyText(getAiPromptText()));
  $("welcomeDownloadTpl").addEventListener("click", () => {
    download("candidate-template.json", JSON.stringify(CANDIDATE_JSON_TEMPLATE, null, 2), "application/json");
    showToast("Downloaded candidate-template.json");
  });
  $("welcomeUploadInput").addEventListener("change", e => {
    handleCandidateUpload(e.target.files[0]);
    e.target.value = "";
  });

  $("candidateSelect").addEventListener("change", e => selectCandidate(e.target.value));
  $("guidePane").addEventListener("change", e => {
    if (e.target.id === "guideUploadInput") {
      handleCandidateUpload(e.target.files[0]);
      e.target.value = "";
    }
  });
  $("guidePane").addEventListener("click", e => {
    const cand = currentCandidate();
    if (!cand) return;
    if (e.target.id === "openWelcomeAgain") return openWelcome();
    if (e.target.id === "downloadJsonTemplate") {
      download("candidate-template.json", JSON.stringify(CANDIDATE_JSON_TEMPLATE, null, 2), "application/json");
      return showToast("Downloaded candidate-template.json");
    }
    const useId = e.target.closest("[data-use-uploaded]")?.dataset.useUploaded;
    if (useId) {
      selectCandidate(useId);
      setTab("resume");
      return showToast(`Switched to ${currentCandidate().displayName}`);
    }
    const delId = e.target.closest("[data-del-uploaded]")?.dataset.delUploaded;
    if (delId) {
      const remaining = loadUploaded().filter(u => u.id !== delId);
      store.set("uploadedCandidates", remaining);
      ResumeBuilder.removeCandidate(delId);
      const nextId = ResumeBuilder.candidates[0]?.id;
      state.candidateId = nextId;
      refreshCandidateDropdown();
      if (nextId) selectCandidate(nextId);
      return showToast("Deleted uploaded candidate");
    }
    const clean = { id: cand.id, displayName: cand.displayName, master: cand.master, profiles: cand.profiles };
    if (e.target.id === "exportCandidateJs") {
      const js = `ResumeBuilder.addCandidate(${JSON.stringify(clean, null, 2)});\n`;
      download(`${cand.id}.js`, js, "text/javascript;charset=utf-8");
      showToast(`Exported ${cand.id}.js`);
    } else if (e.target.id === "exportCandidateJson") {
      download(`${cand.id}.json`, JSON.stringify(clean, null, 2), "application/json");
      showToast(`Exported ${cand.id}.json`);
    }
  });

  // Profile / template / links
  $("profileSelect").addEventListener("change", e => {
    selectProfile(e.target.value);
    loadProfileIntoMailer(false);
  });
  $("templateSelect").addEventListener("change", e => {
    state.template = e.target.value;
    const saved = cStore.get("templateByProfile", {});
    saved[currentProfile().id] = state.template;
    cStore.set("templateByProfile", saved);
    render();
  });
  $("quickTemplates").addEventListener("click", e => {
    const btn = e.target.closest("[data-quick-tpl]");
    if (!btn) return;
    state.template = btn.dataset.quickTpl;
    $("templateSelect").value = state.template;
    const saved = cStore.get("templateByProfile", {});
    saved[currentProfile().id] = state.template;
    cStore.set("templateByProfile", saved);
    render();
  });
  $("contactSelect").addEventListener("change", e => {
    state.contactMode = e.target.value;
    store.set("contactMode", state.contactMode);
    render();
  });

  // Formatting
  document.querySelectorAll("[data-fs]").forEach(btn => {
    btn.addEventListener("click", () => {
      const next = state.format.fontSize + Number(btn.dataset.fs) * 5;
      state.format.fontSize = Math.min(125, Math.max(75, next));
      applyFormatting();
    });
  });
  $("spacingSelect").addEventListener("change", e => { state.format.spacing = Number(e.target.value); applyFormatting(); });
  $("fontSelect").addEventListener("change", e => { state.format.font = e.target.value; applyFormatting(); });
  $("fitOnePage").addEventListener("click", fitToOnePage);
  $("resetFormat").addEventListener("click", () => {
    state.format = { fontSize: 100, spacing: 1, font: "" };
    state.hiddenSections = [];
    cStore.set("hiddenSections", []);
    render();
    showToast("Formatting & sections reset");
  });

  // Section show/hide toggles
  $("sectionToggles").addEventListener("change", e => {
    const sec = e.target.dataset.section;
    if (!sec) return;
    if (e.target.checked) state.hiddenSections = state.hiddenSections.filter(s => s !== sec);
    else if (!state.hiddenSections.includes(sec)) state.hiddenSections.push(sec);
    cStore.set("hiddenSections", state.hiddenSections);
    render();
  });

  // Live edit mode on resume
  $("toggleEditMode").addEventListener("click", () => {
    setEditMode(!state.editMode);
    if (state.editMode) $("resume").focus();
  });
  $("resetLiveEdit").addEventListener("click", () => {
    render();
    showToast("Restored from content files");
  });
  $("resume").addEventListener("input", () => {
    if (state.editMode) updatePageEstimate();
  });

  // 1-click profile switch from JD ranker
  $("atsResult").addEventListener("click", e => {
    const btn = e.target.closest("[data-switch-profile]");
    if (!btn) return;
    $("profileSelect").value = btn.dataset.switchProfile;
    selectProfile(btn.dataset.switchProfile);
    showToast(`Switched to ${currentProfile().label}`);
  });

  // Job actions
  $("logApplication").addEventListener("click", logCurrentApplication);
  $("clearJob").addEventListener("click", () => {
    state.job = { company: "", role: "", manager: "", recruiterEmail: "", source: "" };
    cStore.set("job", state.job);
    document.querySelectorAll("[data-job]").forEach(i => { i.value = ""; });
    render();
  });

  // Tabs
  document.querySelectorAll("[data-tab]").forEach(btn => btn.addEventListener("click", () => setTab(btn.dataset.tab)));
  document.addEventListener("click", e => {
    const jump = e.target.closest("[data-jump-tab]");
    if (jump) setTab(jump.dataset.jumpTab);
  });

  // Copy buttons (delegated)
  document.addEventListener("click", e => {
    const btn = e.target.closest("[data-copy-el], [data-copy-text]");
    if (!btn) return;
    if (btn.dataset.copyEl) {
      const el = $(btn.dataset.copyEl);
      if (el) copyText(el.innerText.trim());
    } else {
      copyText(btn.dataset.copyText);
    }
  });

  // Tracker interactions (delegated)
  $("trackerPane").addEventListener("change", e => {
    if (e.target.id === "importJson") {
      const file = e.target.files[0];
      if (!file) return;
      file.text().then(txt => {
        const parsed = JSON.parse(txt);
        if (!Array.isArray(parsed)) throw new Error("bad");
        state.tracker = parsed;
        cStore.set("tracker", state.tracker);
        renderTracker();
        showToast(`Imported ${parsed.length} applications`);
      }).catch(() => showToast("Invalid JSON backup file"));
      return;
    }
    const row = e.target.closest("tr[data-id]");
    if (!row) return;
    const item = state.tracker.find(a => a.id === row.dataset.id);
    if (!item) return;
    if (e.target.dataset.action === "status") {
      item.status = e.target.value;
      e.target.className = `status-select st-${item.status.toLowerCase()}`;
      cStore.set("tracker", state.tracker);
      renderTracker();
    } else if (e.target.dataset.action === "notes") {
      item.notes = e.target.value;
      cStore.set("tracker", state.tracker);
    }
  });
  $("trackerPane").addEventListener("click", e => {
    if (e.target.id === "exportCsv") return exportTrackerCsv();
    if (e.target.id === "exportJson") {
      const prefix = (currentCandidate()?.displayName || "Candidate").replace(/\s+/g, "_");
      return download(`${prefix}_Tracker_Backup_${new Date().toISOString().slice(0, 10)}.json`, JSON.stringify(state.tracker, null, 2), "application/json");
    }
    if (e.target.dataset.action === "delete") {
      const row = e.target.closest("tr[data-id]");
      state.tracker = state.tracker.filter(a => a.id !== row.dataset.id);
      cStore.set("tracker", state.tracker);
      renderTracker();
      showToast("Removed from tracker");
    }
  });

  // ATS check
  let t;
  $("jdInput").addEventListener("input", () => {
    clearTimeout(t);
    t = setTimeout(() => { store.set("jd", $("jdInput").value); runAtsCheck(); }, 250);
  });

  // Export buttons
  $("printResume").addEventListener("click", () => {
    if (!["resume", "letter"].includes(state.tab)) setTab("resume");
    const original = document.title;
    document.title = fileBase();
    window.print();
    document.title = original;
  });
  $("downloadHtml").addEventListener("click", async () => {
    try { download(`${fileBase()}.html`, await standaloneHtml(), "text/html;charset=utf-8"); }
    catch { alert("HTML export needs the local server: run `python3 -m http.server 8000` in this folder and open http://localhost:8000."); }
  });
  $("downloadText").addEventListener("click", () => {
    const tmp = Object.assign(document.createElement("article"), { className: `resume ${state.template}` });
    tmp.style.cssText = "position:absolute;left:-9999px;top:0";
    tmp.innerHTML = renderResumeHtml(resolveResume(ResumeBuilder.master, currentProfile()), "text");
    document.body.appendChild(tmp);
    const text = tmp.innerText;
    tmp.remove();
    download(`${fileBase()}.txt`, text, "text/plain;charset=utf-8");
  });

  window.addEventListener("resize", updatePageEstimate);
}

init();
