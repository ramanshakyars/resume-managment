/*
  Core: registry for content files, icons, and the resume renderer.
  You normally don't need to edit this file — edit content/ instead.
*/
window.ResumeBuilder = {
  candidates: [],
  candidateFiles: [],
  master: null,
  profiles: [],
  addCandidate(candidate, replace = false) {
    if (!candidate || !candidate.id || !candidate.master) return console.warn("Candidate skipped: missing id or master", candidate);
    const entry = {
      id: candidate.id,
      displayName: candidate.displayName || candidate.master.name || candidate.id,
      fileName: candidate.fileName || candidate._fileName || `${candidate.id}.js`,
      uploaded: Boolean(candidate.uploaded),
      master: candidate.master,
      profiles: candidate.profiles?.length ? candidate.profiles : [{ id: "default", label: "Default Resume", focusTags: [] }]
    };
    const idx = this.candidates.findIndex(c => c.id === candidate.id);
    if (idx >= 0) {
      if (replace) this.candidates[idx] = entry;
      return;
    }
    this.candidates.push(entry);
  },
  removeCandidate(id) {
    this.candidates = this.candidates.filter(c => c.id !== id);
  },
  useCandidate(id) {
    const found = this.candidates.find(c => c.id === id) || this.candidates[0];
    if (!found) return null;
    this.master = found.master;
    this.profiles = found.profiles;
    return found;
  }
};

const ICONS = (() => {
  const stroke = body => `<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
  const fill = (body, box = 24) => `<svg class="ico" viewBox="0 0 ${box} ${box}" fill="currentColor" aria-hidden="true">${body}</svg>`;
  return {
    location: stroke('<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>'),
    phone: stroke('<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/>'),
    email: stroke('<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>'),
    portfolio: stroke('<circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>'),
    link: stroke('<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>'),
    linkedin: fill('<path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"/>'),
    github: fill('<path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8z"/>', 16),
    x: fill('<path d="M18.9 1.15h3.68l-8.04 9.19L24 22.85h-7.4l-5.8-7.58-6.63 7.58H.49l8.6-9.83L0 1.15h7.59l5.24 6.93 6.07-6.93zm-1.29 19.5h2.04L6.48 3.24H4.3l13.31 17.41z"/>'),
    leetcode: stroke('<path d="m14 4-8 8 8 8"/><path d="M9 12h11"/>'),
    medium: fill('<circle cx="6.5" cy="12" r="5.5"/><ellipse cx="17" cy="12" rx="3" ry="5.3"/><ellipse cx="22.3" cy="12" rx="1.2" ry="4.8"/>'),
    stackoverflow: stroke('<path d="M4 15v5h14v-5"/><path d="M8 17h6"/><path d="m8.5 13.5 6 1.2"/><path d="m9.6 9.6 5.5 2.6"/><path d="m12 5.6 4.6 4"/>')
  };
})();

const escapeHtml = value => String(value ?? "").replace(/[&<>"']/g, ch => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
}[ch]));

const shortUrl = url => String(url).replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

/* ---------- Merge master + profile into the final resume ---------- */
function resolveResume(master, profile = {}) {
  const tags = profile.focusTags || [];
  const keep = item => typeof item === "string" || !item.tags || !tags.length || item.tags.some(t => tags.includes(t));
  const text = item => (typeof item === "string" ? item : item.text);

  const skills = (profile.skills || master.skills.map(s => s.key)).map(entry => {
    if (typeof entry === "string") return master.skills.find(s => s.key === entry);
    const base = master.skills.find(s => s.key === entry.key) || {};
    return { ...base, ...entry };
  }).filter(s => s && s.label && s.items);

  const jobOrder = profile.jobs || master.experience.map(j => j.id);
  const experience = jobOrder.map(id => master.experience.find(j => j.id === id)).filter(Boolean).map(job => {
    const o = (profile.experience || {})[job.id] || {};
    if (o.hidden) return null;
    const groups = (o.groups || job.groups).filter(keep).map(g => ({
      title: g.title,
      bullets: (g.bullets || []).filter(keep).map(text)
    })).filter(g => g.bullets.length);
    if (o.extraBullets?.length) {
      if (!groups.length) groups.push({ title: "", bullets: [] });
      groups[0].bullets.push(...o.extraBullets);
    }
    return { ...job, ...o, groups };
  }).filter(Boolean);

  const projects = (profile.projects || master.projects || []).filter(keep)
    .map(p => ({ ...p, bullets: (p.bullets || []).filter(keep).map(text) }));
  const certifications = (profile.certifications || master.certifications || []).filter(keep);

  const mApp = master.application || {};
  const pApp = profile.application || {};
  const application = {
    ...mApp,
    ...pApp,
    reasonForChange: { ...(mApp.reasonForChange || {}), ...(pApp.reasonForChange || {}) }
  };

  return {
    name: profile.name || master.name,
    headline: profile.headline || master.headline,
    contact: { ...master.contact, ...(profile.contact || {}) },
    summary: profile.summary || master.summary,
    skills, experience, projects, certifications,
    education: profile.education || master.education,
    strengths: profile.strengths ?? master.strengths,
    sections: profile.sections || ["summary", "skills", "experience", "projects", "certifications", "education", "strengths"],
    application
  };
}

/* ---------- HTML rendering ---------- */
function renderContact(c, mode) {
  const items = [];
  const plain = (icon, value) => `<span class="contact-item">${mode === "text" ? "" : ICONS[icon]}<span>${escapeHtml(value)}</span></span>`;
  if (c.location) items.push(plain("location", c.location));
  if (c.phone) items.push(`<a class="contact-item" href="tel:${escapeHtml(c.phone.replace(/[^+\d]/g, ""))}">${mode === "text" ? "" : ICONS.phone}<span>${escapeHtml(c.phone)}</span></a>`);
  if (c.email) items.push(`<a class="contact-item" href="mailto:${escapeHtml(c.email)}">${mode === "text" ? "" : ICONS.email}<span>${escapeHtml(c.email)}</span></a>`);
  (c.links || []).forEach(l => {
    const icon = ICONS[l.type] || ICONS.link;
    const label = l.label || l.type;
    const url = escapeHtml(l.url);
    if (mode === "icons") {
      items.push(`<a class="contact-item icon-only" href="${url}" title="${escapeHtml(label)}: ${escapeHtml(shortUrl(l.url))}" aria-label="${escapeHtml(label)}">${icon}</a>`);
    } else if (mode === "icon-label") {
      items.push(`<a class="contact-item" href="${url}">${icon}<span>${escapeHtml(label)}</span></a>`);
    } else if (mode === "icon-url") {
      items.push(`<a class="contact-item" href="${url}">${icon}<span>${escapeHtml(shortUrl(l.url))}</span></a>`);
    } else {
      items.push(`<a class="contact-item" href="${url}"><span>${escapeHtml(shortUrl(l.url))}</span></a>`);
    }
  });
  return items.join(mode === "text" ? '<span class="sep">|</span>' : "");
}

function renderResumeHtml(r, contactMode) {
  const section = (title, body) => body ? `<section class="section"><h2 class="section-title">${title}</h2>${body}</section>` : "";
  const blocks = {
    summary: () => section("Professional Summary", r.summary.map(p => `<p>${escapeHtml(p)}</p>`).join("")),
    skills: () => section("Technical Skills", r.skills.map(s =>
      `<p class="skill-row"><strong>${escapeHtml(s.label)}:</strong> ${escapeHtml(s.items)}</p>`).join("")),
    experience: () => section("Professional Experience", r.experience.map(job => `
      <div class="job">
        <div class="job-head"><span class="job-title">${escapeHtml(job.role)} | ${escapeHtml(job.company)}</span><span class="job-date">${escapeHtml(job.date)}</span></div>
        ${job.project ? `<div class="project-name">${escapeHtml(job.project)}</div>` : ""}
        ${job.stack ? `<div class="company-meta"><strong>Technology:</strong> ${escapeHtml(job.stack)}</div>` : ""}
        ${job.groups.map(g => `
          ${g.title ? `<div class="group-title">${escapeHtml(g.title)}</div>` : ""}
          <ul>${g.bullets.map(b => `<li>${escapeHtml(b)}</li>`).join("")}</ul>`).join("")}
      </div>`).join("")),
    projects: () => r.projects.length ? section("Projects", r.projects.map(p => `
      <div class="job">
        <div class="job-head"><span class="job-title">${escapeHtml(p.name)}${p.link ? ` <a class="inline-link" href="${escapeHtml(p.link)}" aria-label="${escapeHtml(p.name)} link">${ICONS.link}</a>` : ""}</span>${p.date ? `<span class="job-date">${escapeHtml(p.date)}</span>` : ""}</div>
        ${p.stack ? `<div class="company-meta"><strong>Technology:</strong> ${escapeHtml(p.stack)}</div>` : ""}
        <ul>${p.bullets.map(b => `<li>${escapeHtml(b)}</li>`).join("")}</ul>
      </div>`).join("")) : "",
    certifications: () => r.certifications.length ? section("Certifications", r.certifications.map(c =>
      `<div class="education-item"><strong>${escapeHtml(c.name)}</strong>${c.issuer ? ` — ${escapeHtml(c.issuer)}` : ""}${c.date ? ` | ${escapeHtml(c.date)}` : ""}</div>`).join("")) : "",
    education: () => section("Education", r.education.map(e =>
      `<div class="education-item"><strong>${escapeHtml(e.degree)}</strong> — ${escapeHtml(e.school)}${e.date ? ` | ${escapeHtml(e.date)}` : ""}</div>`).join("")),
    strengths: () => r.strengths ? section("Core Strengths", `<p>${escapeHtml(r.strengths)}</p>`) : ""
  };

  return `
    <header class="resume-header">
      <h1>${escapeHtml(r.name)}</h1>
      <div class="headline">${escapeHtml(r.headline)}</div>
      <div class="contact contact-${contactMode}">${renderContact(r.contact, contactMode)}</div>
    </header>
    ${r.sections.map(key => (blocks[key] ? blocks[key]() : "")).join("")}`;
}
