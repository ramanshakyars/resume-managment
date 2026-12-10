/*
  Application kit: Cover Letter, Apply/Follow-up Emails, Reason for Change,
  Quick Portal Answers, and local Application Tracker.
  All driven by the active profile + "Job you're applying to" inputs.
*/
const STATUSES = ["Applied", "Screening", "Interview", "Offer", "Rejected", "Ghosted"];

function fillVars(tpl, vars) {
  return String(tpl || "").replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? "");
}

function titleCaseName(name) {
  return String(name || "").toLowerCase().replace(/\b\w/g, c => c.toUpperCase());
}

function topSkillsText(resolved, limit = 8) {
  return resolved.skills
    .flatMap(s => s.items.split(",").map(x => x.trim()).filter(Boolean))
    .slice(0, limit)
    .join(", ");
}

function buildContext(resolved, job) {
  const app = resolved.application || {};
  const company = (job.company || "").trim();
  const role = (job.role || "").trim() || app.targetRole || "Software Engineer";
  const manager = (job.manager || "").trim() || "Hiring Manager";
  const source = (job.source || "").trim();
  const recruiterEmail = (job.recruiterEmail || "").trim();
  const displayName = titleCaseName(resolved.name);
  const topSkills = topSkillsText(resolved, 8);
  const linksLine = (resolved.contact.links || [])
    .map(l => `${l.label || l.type}: ${shortUrl(l.url)}`)
    .join(" | ");
  const vars = {
    name: displayName,
    company: company || "[Company Name]",
    role,
    targetRole: app.targetRole || role,
    manager,
    source: source || "your careers page",
    years: app.yearsExperience || "4",
    relevantExp: app.relevantExperience || `${app.yearsExperience || "4"} years`,
    currentRole: app.currentRole || "Software Engineer",
    currentCompany: app.currentCompany || "",
    noticePeriod: app.noticePeriod || "30 days",
    location: app.currentLocation || resolved.contact.location || "Noida",
    readyToRelocate: app.readyToRelocate || "Yes",
    preferredLocations: app.preferredLocations || "",
    workMode: app.workMode || "",
    currentCtc: app.currentCtc || "5 LPA",
    expectedCtc: app.expectedCtc || "20 LPA",
    educationSummary: app.educationSummary || resolved.education.map(e => e.degree).join(", "),
    topSkills,
    keyHighlight: app.keyHighlight || resolved.summary[0] || "",
    careerGoal: app.careerGoal || "contribute to scalable products and grow with a strong engineering team",
    linksLine
  };
  return { app, company, role, manager, source, recruiterEmail, displayName, vars };
}

function mark(val, fallback) {
  return val
    ? `<span class="var-filled">${escapeHtml(val)}</span>`
    : `<span class="var-empty">${escapeHtml(fallback)}</span>`;
}

function renderCoverLetterHtml(resolved, job, contactMode) {
  const { company, role, manager, source, displayName, vars } = buildContext(resolved, job);
  const today = new Date().toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
  const sourcePhrase = source ? ` on ${mark(source, "[Platform]")}` : "";
  const greeting = manager === "Hiring Manager"
    ? `Dear ${mark("", "Hiring Manager")},`
    : `Dear ${mark(manager, "Hiring Manager")},`;

  return `
    <header class="resume-header">
      <h1>${escapeHtml(resolved.name)}</h1>
      <div class="headline">${escapeHtml(resolved.headline)}</div>
      <div class="contact contact-${contactMode}">${renderContact(resolved.contact, contactMode)}</div>
    </header>
    <div class="letter-body">
      <p class="letter-date">${escapeHtml(today)}</p>
      <p class="letter-to">
        <strong>${escapeHtml(manager)}</strong><br>
        ${mark(company, "[Company Name]")}
      </p>
      <p class="letter-subject"><strong>Re: Application for ${mark(job.role?.trim(), role)}</strong></p>
      <p>${greeting}</p>
      <p>I am writing to express my interest in the <strong>${mark(job.role?.trim(), role)}</strong> position at <strong>${mark(company, "[Company Name]")}</strong>${sourcePhrase}. With ${escapeHtml(vars.years)} years of hands-on experience in software engineering, I bring practical ownership across ${escapeHtml(vars.topSkills)}.</p>
      <p>${escapeHtml(vars.keyHighlight)}</p>
      <p>Across enterprise EdTech, healthcare, HRMS, and real-estate products, I have focused on writing maintainable, tested code, integrating clean REST APIs, and supporting smooth CI/CD and cloud releases. I am looking to ${escapeHtml(vars.careerGoal)}, and I would welcome the opportunity to bring that same ownership to ${mark(company, "[Company Name]")}.</p>
      <p>My resume is attached for your review. I am available to discuss how my background fits your team's needs. Thank you for your time and consideration.</p>
      <p class="letter-sign">
        Best regards,<br>
        <strong>${escapeHtml(displayName)}</strong><br>
        ${escapeHtml(resolved.contact.phone || "")}${resolved.contact.email ? ` · ${escapeHtml(resolved.contact.email)}` : ""}
      </p>
    </div>`;
}

function copyCard({ title, subtitle, subject, body, mailto }) {
  const safeBody = escapeHtml(body);
  const safeSubject = subject ? escapeHtml(subject) : "";
  const id = `copy_${Math.random().toString(36).slice(2, 9)}`;
  return `
    <article class="card">
      <div class="card-head">
        <div>
          <h3>${escapeHtml(title)}</h3>
          ${subtitle ? `<p class="card-sub">${escapeHtml(subtitle)}</p>` : ""}
        </div>
        <div class="card-actions">
          ${subject ? `<button class="btn-sm" data-copy-text="${safeSubject}">Copy subject</button>` : ""}
          <button class="btn-sm primary" data-copy-el="${id}">Copy</button>
          ${mailto ? `<a class="btn-sm link-btn" href="${escapeHtml(mailto)}">Open mail app</a>` : ""}
        </div>
      </div>
      ${subject ? `<div class="card-subject"><span>Subject:</span> ${safeSubject}</div>` : ""}
      <pre class="card-body" id="${id}">${safeBody}</pre>
    </article>`;
}

function renderEmailsHtml(resolved, job, profile) {
  const { company, role, manager, source, recruiterEmail, displayName, vars } = buildContext(resolved, job);
  const co = company || "[Company Name]";
  const fileName = profile.fileName || `${resolved.name.replace(/\s+/g, "_")}_Resume`;

  const applySubject = `Application for ${role} — ${displayName} (${vars.years} yrs)`;
  const applyBody = [
    `Hi ${manager},`,
    "",
    `I hope you're doing well. I'm writing to apply for the ${role} role at ${co}${source ? ` (found via ${source})` : ""}.`,
    "",
    `${vars.keyHighlight}`,
    "",
    `Quick details:`,
    `• Experience: ${vars.years} years`,
    `• Core stack: ${vars.topSkills}`,
    `• Notice period: ${vars.noticePeriod}`,
    `• Location: ${vars.location} (${vars.workMode})`,
    `• Links: ${vars.linksLine}`,
    "",
    `I have attached my resume (${fileName}.pdf). I would be glad to connect for a quick conversation.`,
    "",
    `Best regards,`,
    displayName,
    `${resolved.contact.phone || ""} | ${resolved.contact.email || ""}`
  ].join("\n");

  const mailto = `mailto:${encodeURIComponent(recruiterEmail)}?subject=${encodeURIComponent(applySubject)}&body=${encodeURIComponent(applyBody)}`;

  const coldSubject = `${role} — ${displayName} (${vars.years} yrs, ${vars.topSkills.split(",").slice(0, 3).join("/")})`;
  const coldBody = [
    `Hi ${manager},`,
    "",
    `I came across ${co} and noticed your team works with ${vars.topSkills.split(",").slice(0, 4).join(", ")}. I'm a Software Engineer with ${vars.years} years of experience — ${vars.keyHighlight}`,
    "",
    `If you're hiring for a ${role} (or similar role), I'd love to share my resume and chat for 10 minutes.`,
    "",
    `Links: ${vars.linksLine}`,
    `Best,`,
    displayName
  ].join("\n");

  const followSubject = `Following up: ${role} application — ${displayName}`;
  const followBody = [
    `Hi ${manager},`,
    "",
    `I wanted to briefly follow up on my application for the ${role} position at ${co} that I sent last week. I remain very interested in the team and the work you're doing.`,
    "",
    `Please let me know if I can share any additional details or code samples. Looking forward to hearing from you.`,
    "",
    `Best regards,`,
    displayName,
    resolved.contact.phone || ""
  ].join("\n");

  const referralBody = [
    `Hi ${manager === "Hiring Manager" ? "[Name]" : manager},`,
    "",
    `Hope you're doing well! I saw an opening for ${role} at ${co} and it aligns closely with my background (${vars.years} years in ${vars.topSkills.split(",").slice(0, 5).join(", ")}).`,
    "",
    `${vars.keyHighlight}`,
    "",
    `If you're comfortable, would you be open to referring me? Happy to send over the job ID and my resume right away. No worries at all if not — appreciate your time either way!`,
    "",
    `Thanks,`,
    displayName
  ].join("\n");

  return [
    copyCard({ title: "Direct Application Email", subtitle: "Attach your PDF and send directly to HR / hiring manager", subject: applySubject, body: applyBody, mailto }),
    copyCard({ title: "Cold Recruiter Email / LinkedIn DM", subtitle: "Short, skimmable outreach for recruiters or engineering managers", subject: coldSubject, body: coldBody }),
    copyCard({ title: "Follow-up Email (after 5–7 days)", subtitle: "Polite bump when you haven't heard back", subject: followSubject, body: followBody }),
    copyCard({ title: "Referral Request Message", subtitle: "For LinkedIn connections or alumni at the target company", body: referralBody })
  ].join("");
}

function renderReasonHtml(resolved, job) {
  const { app, company, role, vars } = buildContext(resolved, job);
  const rfc = app.reasonForChange || {};
  const co = company || "[Company Name]";

  const shortCall = fillVars(rfc.shortCall, vars);
  const interview = fillVars(rfc.interview, vars);
  const oneLiner = fillVars(rfc.portalOneLiner, vars);
  const whyCompany = `I've been following ${co} and the ${role} role stands out because it matches my hands-on experience in ${vars.topSkills.split(",").slice(0, 5).join(", ")} while giving me room to ${vars.careerGoal}.`;

  return [
    copyCard({ title: "HR Screening Call (30 seconds)", subtitle: "Positive, concise, no negativity about current/past employers", body: shortCall }),
    copyCard({ title: "Hiring Manager / Technical Interview (60–90 seconds)", subtitle: "Shows progression, ownership, and clear next-step motivation", body: interview }),
    copyCard({ title: "Job Portal Form (1-liner)", subtitle: "For Naukri, Workday, or Google Forms asking 'Reason for leaving'", body: oneLiner }),
    copyCard({ title: `Why ${co}?`, subtitle: "Starter answer tailored to the selected profile — add 1 product detail about the company", body: whyCompany })
  ].join("");
}

function renderAnswersHtml(resolved, job) {
  const { vars, displayName } = buildContext(resolved, job);
  const tmay = `Hi, I'm ${displayName}, a Software Engineer with ${vars.years} years of experience. ${vars.keyHighlight} Right now I'm looking for a ${vars.role} role where I can ${vars.careerGoal}.`;

  const quickFields = [
    ["Total Experience", `${vars.years} years`],
    ["Current Role & Company", `${vars.currentRole}${vars.currentCompany ? ` at ${vars.currentCompany}` : ""}`],
    ["Notice Period", vars.noticePeriod],
    ["Current Location", vars.location],
    ["Preferred Locations", vars.preferredLocations],
    ["Work Mode", vars.workMode],
    ["Current CTC", vars.currentCtc],
    ["Expected CTC", vars.expectedCtc],
    ["Primary Skills (this profile)", vars.topSkills],
    ["All Profile Links", vars.linksLine]
  ];

  const rows = quickFields.map(([label, val]) => `
    <div class="qa-row">
      <div><strong>${escapeHtml(label)}</strong><div class="qa-val">${escapeHtml(val || "—")}</div></div>
      <button class="btn-sm" data-copy-text="${escapeHtml(val || "")}">Copy</button>
    </div>`).join("");

  return `
    ${copyCard({ title: "Tell me about yourself (profile-tailored)", subtitle: "Matches the active profile's pitch and tech stack", body: tmay })}
    <article class="card">
      <div class="card-head">
        <div>
          <h3>Quick-copy portal answers</h3>
          <p class="card-sub">Edit defaults once in <code>content/master.js</code> → <code>application</code>.</p>
        </div>
      </div>
      <div class="qa-list">${rows}</div>
    </article>`;
}

function renderHrInfoHtml(resolved, job) {
  const { company, role, manager, displayName, vars } = buildContext(resolved, job);
  const co = company ? ` at ${company}` : "";
  const hrFields = [
    ["Full Name", displayName],
    ["Phone", resolved.contact.phone || ""],
    ["Email", resolved.contact.email || ""],
    ["Current Location", vars.location],
    ["Ready to Relocate", vars.readyToRelocate],
    ["Preferred Locations", vars.preferredLocations],
    ["Total Experience", `${vars.years} years`],
    ["Relevant Experience", vars.relevantExp],
    ["Current Role & Company", `${vars.currentRole}${vars.currentCompany ? ` — ${vars.currentCompany}` : ""}`],
    ["Current CTC", vars.currentCtc],
    ["Expected CTC", vars.expectedCtc],
    ["Notice Period", vars.noticePeriod],
    ["Education", vars.educationSummary],
    ["Primary Skills (active profile)", vars.topSkills],
    ["Links", vars.linksLine]
  ];

  const allInOne = [
    `Name: ${displayName}`,
    `Phone: ${resolved.contact.phone || ""}`,
    `Email: ${resolved.contact.email || ""}`,
    `Current Location: ${vars.location}`,
    `Ready to Relocate: ${vars.readyToRelocate}`,
    `Relevant Experience: ${vars.relevantExp}`,
    `Current CTC: ${vars.currentCtc}`,
    `Expected CTC: ${vars.expectedCtc}`,
    `Notice Period: ${vars.noticePeriod}`,
    `Education: ${vars.educationSummary}`,
    `Key Skills: ${vars.topSkills}`,
    `Links: ${vars.linksLine}`
  ].join("\n");

  const whatsappReply = [
    `Hi ${manager},`,
    `Thanks for reaching out regarding the ${role} role${co}. Please find my details below:`,
    "",
    `• Current Location: ${vars.location}`,
    `• Ready to Relocate: ${vars.readyToRelocate}`,
    `• Relevant Experience: ${vars.relevantExp}`,
    `• Current CTC: ${vars.currentCtc}`,
    `• Expected CTC: ${vars.expectedCtc}`,
    `• Notice Period: ${vars.noticePeriod}`,
    `• Education: ${vars.educationSummary}`,
    `• Core Skills: ${vars.topSkills}`,
    "",
    `Please let me know a good time to connect. Thanks!`
  ].join("\n");

  const rows = hrFields.map(([label, val]) => `
    <div class="qa-row">
      <div><strong>${escapeHtml(label)}</strong><div class="qa-val">${escapeHtml(val || "—")}</div></div>
      <button class="btn-sm" data-copy-text="${escapeHtml(val || "")}">Copy</button>
    </div>`).join("");

  return `
    ${copyCard({ title: "HR Details — Copy All (WhatsApp / LinkedIn / Email)", subtitle: "Everything HR asks for in one message — tailored to the active profile", body: allInOne })}
    ${copyCard({ title: "Quick HR Reply Message", subtitle: "Ready-to-send reply when a recruiter messages or calls you", body: whatsappReply })}
    <article class="card">
      <div class="card-head">
        <div>
          <h3>Individual HR Fields (1-click copy)</h3>
          <p class="card-sub">Edit any value once in <code>content/master.js</code> → <code>application</code>.</p>
        </div>
      </div>
      <div class="qa-list">${rows}</div>
    </article>`;
}

/* ---------- Interview Prep & Salary Negotiation ---------- */
function renderInterviewPrepHtml(resolved, job, profile) {
  const { app, company, role, vars } = buildContext(resolved, job);
  const co = company || "your company";
  const focus = profile.focusTags || [];

  const hrSalaryScript = [
    `My current CTC is ${vars.currentCtc}, and my expectation is around ${vars.expectedCtc} based on my ${vars.relevantExp} of hands-on experience and the market band for a ${role}.`,
    "",
    `Over the last 4 years, I've progressed from an intern to owning production modules end-to-end — including ${vars.topSkills.split(",").slice(0, 5).join(", ")} — so I'm looking to align my compensation with the actual scope and market value of the role rather than a percentage jump on my starting salary.`,
    "",
    `That said, I'm open to discussing the overall package and growth opportunity once we see a strong mutual fit in the interviews.`
  ].join("\n");

  const pushbackScript = [
    `I completely understand why the percentage jump looks large on paper. My current compensation reflects my earlier progression from an internship into a full-time role rather than the current market rate for ${vars.relevantExp} of full-stack ownership.`,
    "",
    `I'm confident in the value I bring in ${vars.topSkills.split(",").slice(0, 4).join(", ")}, and I'm happy to prove that in the technical rounds. Could you share the approved budget band for this ${role} role so we can see if we're aligned?`
  ].join("\n");

  const counterScript = [
    `Thank you for the offer for the ${role} position at ${co} — I really enjoyed speaking with the team and I'm excited about the product.`,
    "",
    `Based on my ${vars.relevantExp} of experience, the scope we discussed, and market benchmarks for this stack, I was hoping to be closer to ${vars.expectedCtc}. Is there flexibility to revise the fixed component or add a joining/performance bonus to bridge the gap?`
  ].join("\n");

  const stories = [...(app.starStories || [])].sort((a, b) => {
    const score = s => (s.tags || []).filter(t => focus.includes(t)).length;
    return score(b) - score(a);
  });

  const storyCards = stories.map(s => copyCard({
    title: `STAR · ${s.title}`,
    subtitle: (s.tags || []).length ? `Relevant tags: ${s.tags.join(", ")}` : "",
    body: [
      `Situation: ${s.situation}`,
      `Task: ${s.task}`,
      `Action: ${s.action}`,
      `Result: ${s.result}`
    ].join("\n\n")
  })).join("");

  const questions = [
    `1. What are the biggest technical or product challenges the ${role} team is solving over the next 6 months?`,
    `2. How does the team handle code reviews, testing, and deployments for ${vars.topSkills.split(",").slice(0, 3).join(" / ")}?`,
    `3. What would success look like in the first 90 days for the person joining this role?`,
    `4. How is the engineering team structured between frontend, backend, and DevOps/platform ownership?`
  ].join("\n");

  return [
    copyCard({ title: `Salary Script · Answering "Current (${vars.currentCtc}) vs Expected (${vars.expectedCtc})"`, subtitle: "Anchor on 4 yrs experience + market band instead of % hike", body: hrSalaryScript }),
    copyCard({ title: `Salary Script · When HR says "That's too high a hike"`, subtitle: "Calmly explain internship-to-FTE base and ask for the role's budget band", body: pushbackScript }),
    copyCard({ title: "Salary Script · Offer-Stage Counter", subtitle: "Use after clearing interviews when negotiating the final offer", body: counterScript }),
    storyCards,
    copyCard({ title: "Smart Questions to Ask the Interviewer", subtitle: "Tailored to the active profile — pick 2 at the end of each round", body: questions })
  ].join("");
}

/* ---------- Resume Quality & ATS Auditor ---------- */
function auditResume(resolved, resumeText, pages, contactMode) {
  const issues = [];
  const add = (level, msg) => issues.push({ level, msg });

  // 1. Phone check
  const rawPhone = String(resolved.contact.phone || "");
  const digits = rawPhone.replace(/\D/g, "");
  if (!digits) add("bad", "Phone number is missing.");
  else if (rawPhone.includes("+91") && digits.length !== 12) add("bad", `Phone "${rawPhone}" has ${digits.length - 2} digits after +91 (expected 10). Fix in content/master.js.`);
  else if (digits.length < 10) add("bad", `Phone "${rawPhone}" has only ${digits.length} digits.`);
  else add("ok", "Phone number format looks valid.");

  // 2. Email check
  const email = resolved.contact.email || "";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) add("bad", "Email address looks invalid or missing.");
  else add("ok", "Email format looks valid.");

  // 3. Bullets metrics & length
  const bullets = resolved.experience.flatMap(j => j.groups.flatMap(g => g.bullets));
  const withNumbers = bullets.filter(b => /\d/.test(b)).length;
  const pct = bullets.length ? Math.round((withNumbers / bullets.length) * 100) : 0;
  if (pct < 25) add("warn", `Only ${withNumbers}/${bullets.length} (${pct}%) experience bullets include numbers/metrics. Add measurable impact where true.`);
  else add("ok", `${withNumbers}/${bullets.length} (${pct}%) bullets include concrete numbers.`);

  const longBullets = bullets.filter(b => b.length > 220).length;
  if (longBullets) add("warn", `${longBullets} bullet${longBullets > 1 ? "s are" : " is"} over 220 characters — consider tightening for 6-second recruiter scans.`);

  // 4. Word count
  const words = resumeText.trim().split(/\s+/).filter(Boolean).length;
  if (words > 950) add("warn", `${words} words — a bit dense; aim for 500–850 words or hide optional sections.`);
  else if (words < 250) add("warn", `${words} words — resume looks light; check hidden sections or profile tags.`);
  else add("ok", `${words} words (good ATS/recruiter range).`);

  // 5. Page count
  if (pages > 2.08) add("warn", `Estimated ${pages.toFixed(1)} pages — trim or reduce font size to stay within 1–2 pages.`);
  else if (pages > 1.05 && pages < 1.25) add("warn", `Estimated ${pages.toFixed(1)} pages (awkward spillover) — click “Fit to 1 page” to pull it cleanly onto 1 page.`);
  else add("ok", `Estimated ${pages.toFixed(1)} page${pages > 1.05 ? "s" : ""} (clean fit).`);

  // 6. Links mode
  if (contactMode === "icons") add("warn", "Links are icon-only — great for direct emails, switch to “Icon + URL” for strict ATS portals.");

  const problems = issues.filter(i => i.level !== "ok").length;
  return { issues, problems };
}

/* ---------- Candidate JSON Schema, AI Prompt & File Parser ---------- */
const CANDIDATE_JSON_TEMPLATE = {
  id: "your-name",
  displayName: "Your Full Name",
  master: {
    name: "YOUR FULL NAME",
    headline: "SOFTWARE ENGINEER | SKILL 1 | SKILL 2 | SKILL 3",
    contact: {
      location: "City, Country",
      phone: "+91 9876543210",
      email: "you@example.com",
      links: [
        { type: "linkedin", label: "LinkedIn", url: "https://linkedin.com/in/your-handle" },
        { type: "github", label: "GitHub", url: "https://github.com/your-handle" },
        { type: "portfolio", label: "Portfolio", url: "https://your-portfolio.com" }
      ]
    },
    summary: [
      "Paragraph 1: Who you are, years of experience, core stack, and impact.",
      "Paragraph 2: Architecture strengths, domains, and delivery highlights."
    ],
    skills: [
      { key: "frontend", label: "Frontend", items: "React, Angular, TypeScript, HTML5, CSS3" },
      { key: "backend", label: "Backend", items: "Node.js, Python, Java, REST APIs, PostgreSQL" },
      { key: "devops", label: "Cloud & DevOps", items: "Docker, AWS, CI/CD, Linux" }
    ],
    experience: [
      {
        id: "current-job",
        role: "Software Engineer",
        company: "Company Name · City / Remote",
        date: "Month Year – Present",
        project: "Main Product Name",
        stack: "Tech 1, Tech 2, Tech 3",
        groups: [
          {
            title: "Core Engineering",
            bullets: [
              "Plain string bullets appear in ALL profiles.",
              { text: "Tagged bullets appear when a profile's focusTags match.", tags: ["frontend", "fullstack"] }
            ]
          }
        ]
      }
    ],
    projects: [],
    certifications: [],
    education: [
      { degree: "B.Tech / BCA / MCA", school: "University Name", date: "2020 – 2024" }
    ],
    strengths: "Strength 1 · Strength 2 · Strength 3",
    application: {
      yearsExperience: "4",
      relevantExperience: "4 years",
      currentRole: "Software Engineer",
      currentCompany: "Company Name",
      currentLocation: "City",
      readyToRelocate: "Yes",
      noticePeriod: "30 days",
      preferredLocations: "Noida, Bengaluru, Remote",
      workMode: "Remote / Hybrid / Onsite",
      currentCtc: "X LPA",
      expectedCtc: "Y LPA",
      educationSummary: "BCA, MCA",
      targetRole: "Full-Stack Software Engineer",
      keyHighlight: "1–2 sentence proof point summarizing your strongest work.",
      careerGoal: "take on larger product scale and technical ownership with a strong engineering team",
      reasonForChange: {
        shortCall: "I've had great hands-on exposure over the last {relevantExp}, and I'm now looking for broader product scale where I can {careerGoal}.",
        interview: "In my current role I've progressed to owning key modules end-to-end. I'm now looking for my next step where I can {careerGoal}.",
        portalOneLiner: "Seeking stronger product scale and long-term growth aligned with my {targetRole} experience."
      },
      starStories: [
        {
          title: "Key Project Story",
          tags: ["frontend", "fullstack"],
          situation: "What problem existed?",
          task: "What were you responsible for?",
          action: "What did you design and build?",
          result: "What measurable outcome did it achieve?"
        }
      ]
    }
  },
  profiles: [
    {
      id: "primary-role",
      label: "Primary Role",
      fileName: "Your_Name_Primary_Resume",
      template: "ats-jakes",
      recommendedTemplates: ["ats-jakes", "ats-faangpath", "ats-swiss"],
      focusTags: [],
      skills: ["frontend", "backend", "devops"]
    }
  ]
};

function getAiPromptText() {
  return [
    `I am using Local Resume Studio where ALL of my resume data, multiple role profiles, cover letters, HR answers, and STAR stories are loaded from ONE JSON file.`,
    ``,
    `Below / attached is my existing resume.`,
    `Please convert my resume into a valid, ready-to-upload JSON file following this EXACT structure:`,
    ``,
    JSON.stringify(CANDIDATE_JSON_TEMPLATE, null, 2),
    ``,
    `Instructions:`,
    `1. Fill \`master\` with 100% of my real contact details, summary, skill groups (with short keys), experience, education, and HR details inside \`master.application\`.`,
    `2. Tag role-specific experience bullets with clean lowercase tags (e.g. "frontend", "backend", "fullstack", "devops", "cloud", "data") so profiles can filter them automatically.`,
    `3. Write 3–4 STAR stories in \`master.application.starStories\` based strictly on my real projects.`,
    `4. Create 5 tailored profiles inside \`profiles: [ ... ]\` for the top 5 roles I should target. Each profile can pick \`template\` and 3 \`recommendedTemplates\` from: "ats-jakes", "ats-harvard", "ats-faangpath", "ats-swiss", "ats-minimal", "ats-compact", "ats-classic", "ats-modern", "ats-executive".`,
    `5. Do NOT invent fake companies, metrics, or skills. Output ONLY valid JSON (no markdown commentary outside the JSON) so I can save it as \`my-resume.json\` and upload it directly into the app.`
  ].join("\n");
}

function parseCandidateFileText(text, fileName = "uploaded.json") {
  const raw = String(text || "").trim();
  if (!raw) throw new Error("File is empty.");
  let data = null;

  // 1. Try strict JSON first (also strips ```json ... ``` fences if pasted from AI)
  const unfenced = raw.replace(/^```(?:json|javascript|js)?\s*/i, "").replace(/\s*```$/i, "").trim();
  try {
    data = JSON.parse(unfenced);
  } catch {
    // 2. Try ResumeBuilder.addCandidate({ ... }) JS format
    try {
      let captured = null;
      const sandbox = { addCandidate(obj) { captured = obj; } };
      new Function("ResumeBuilder", unfenced)(sandbox);
      data = captured;
    } catch (e) {
      throw new Error("Could not parse file. Upload a valid .json file or a candidates/*.js file.");
    }
  }

  if (!data || typeof data !== "object") throw new Error("Invalid candidate data object.");
  // Support uploading either full { id, displayName, master, profiles } OR bare master object
  if (!data.master && data.name && data.experience) {
    data = { master: data, profiles: data.profiles || [] };
  }
  if (!data.master || !data.master.name) {
    throw new Error('Missing required "master.name" field. Check the JSON format in the How to Use tab.');
  }

  const baseName = data.displayName || titleCaseName(data.master.name);
  const slug = String(data.id || baseName).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || `candidate-${Date.now()}`;
  const profiles = Array.isArray(data.profiles) && data.profiles.length
    ? data.profiles
    : [{ id: "default", label: "Primary Resume", template: "ats-jakes", recommendedTemplates: ["ats-jakes", "ats-faangpath", "ats-swiss"], focusTags: [] }];

  return {
    id: slug,
    displayName: baseName,
    fileName,
    uploaded: true,
    master: data.master,
    profiles
  };
}

/* ---------- How to Use & AI Setup Guide ---------- */
function renderGuideHtml(candidate, uploadedList = []) {
  const activeFile = candidate.uploaded
    ? `${candidate.fileName || `${candidate.id}.json`} (saved in browser)`
    : `candidates/${candidate.fileName || `${candidate.id}.js`}`;

  const schemaStr = JSON.stringify(CANDIDATE_JSON_TEMPLATE, null, 2);
  const aiPrompt = getAiPromptText();

  const uploadedRows = uploadedList.length
    ? uploadedList.map(u => `
      <div class="qa-row">
        <div>
          <strong>${escapeHtml(u.displayName)}</strong>
          <div class="qa-val small">${escapeHtml(u.fileName || `${u.id}.json`)} · ${u.profiles.length} profile${u.profiles.length > 1 ? "s" : ""}</div>
        </div>
        <div class="card-actions">
          <button class="btn-sm primary" data-use-uploaded="${escapeHtml(u.id)}">Open</button>
          <button class="btn-sm danger" data-del-uploaded="${escapeHtml(u.id)}">Delete</button>
        </div>
      </div>`).join("")
    : '<p class="small" style="margin:6px 0 0">No uploaded candidate files saved yet. Upload a <code>.json</code> or <code>.js</code> file above to save it here.</p>';

  return `
    <article class="card">
      <div class="card-head">
        <div>
          <h3>1. Upload &amp; Save Your Candidate File (No Code Editor Needed)</h3>
          <p class="card-sub">Upload a <code>.json</code> or <code>.js</code> candidate file to save it directly inside this browser. You can upload multiple files for yourself or friends.</p>
        </div>
        <div class="card-actions">
          <button class="btn-sm" id="openWelcomeAgain">Open Welcome Guide</button>
          <label class="btn-sm primary file-btn">Upload &amp; Save File (.json / .js)<input id="guideUploadInput" type="file" accept=".json,.js" hidden></label>
        </div>
      </div>
      <div class="qa-list" style="margin-bottom:10px">
        <div class="qa-row">
          <div><strong>Currently active</strong><div class="qa-val"><code>${escapeHtml(activeFile)}</code></div></div>
          <div class="card-actions">
            <button class="btn-sm" id="exportCandidateJson">Download .json</button>
            <button class="btn-sm" id="exportCandidateJs">Download .js</button>
          </div>
        </div>
      </div>
      <div class="chip-label">Saved in this browser (${uploadedList.length})</div>
      <div class="qa-list">${uploadedRows}</div>
    </article>

    <article class="card">
      <div class="card-head">
        <div>
          <h3>2. Prepare Your File in 30 Seconds Using AI (ChatGPT / Claude / Codex / Gemini)</h3>
          <p class="card-sub">Copy the prompt below, paste/attach your existing resume in any AI chat or coding agent, save the output as <code>my-resume.json</code>, and upload it in Step 1.</p>
        </div>
      </div>
      ${copyCard({ title: "1-Click AI Prompt (includes full schema automatically)", subtitle: "Give your resume + this prompt to ChatGPT, Claude, Codex, or Gemini", body: aiPrompt })}
    </article>

    <article class="card">
      <div class="card-head">
        <div>
          <h3>3. Exact Data File Format (JSON Schema)</h3>
          <p class="card-sub">This is the exact structure the app reads. Download it as a template or copy it directly.</p>
        </div>
        <div class="card-actions">
          <button class="btn-sm" id="downloadJsonTemplate">Download candidate-template.json</button>
          <button class="btn-sm primary" data-copy-el="schemaPreview">Copy Format</button>
        </div>
      </div>
      <pre class="card-body schema-box" id="schemaPreview">${escapeHtml(schemaStr)}</pre>
    </article>

    <article class="card">
      <div class="card-head">
        <div>
          <h3>4. Optional: Add Permanently to the Folder (for Sharing / Git)</h3>
          <p class="card-sub">Prefer keeping a friend’s file in the repo folder instead of browser storage?</p>
        </div>
      </div>
      <ol class="guide-steps">
        <li>Download your file using <strong>Download .js</strong> above (or copy <code>candidates/_template.js</code>) into <code>candidates/friend-name.js</code>.</li>
        <li>Add <code>"friend-name.js"</code> to <code>candidates/index.js</code> and refresh.</li>
        <li>Direct link for a friend: <code>index.html?candidate=friend-name</code></li>
      </ol>
    </article>`;
}

/* ---------- Right-Side Profile Revision Key Points ---------- */
function renderRevisionPanelHtml(resolved, profile) {
  const app = resolved.application || {};
  const focus = profile.focusTags || [];

  // 1. Top skills actually listed on this profile's resume
  const skillGroups = resolved.skills.slice(0, 4).map(s => {
    const top = s.items.split(",").map(x => x.trim()).filter(Boolean).slice(0, 6).join(", ");
    return `<li><strong>${escapeHtml(s.label)}:</strong> ${escapeHtml(top)}</li>`;
  }).join("");

  // 2. Concrete numbers / named projects appearing in this profile's bullets
  const allBullets = resolved.experience.flatMap(j => j.groups.flatMap(g => g.bullets));
  const metricBullets = allBullets.filter(b => /\d+|@[\w/-]+|Assent|Smile AI|Ray of Light|HRMS|Real Estate/i.test(b)).slice(0, 5);
  const keyBullets = (profile.revisionPoints?.length ? profile.revisionPoints : metricBullets).map(b => {
    const short = b.length > 130 ? `${b.slice(0, 127).trim()}…` : b;
    return `<li>${escapeHtml(short)}</li>`;
  }).join("");

  // 3. Top 2 matching STAR stories for quick recall
  const topStories = [...(app.starStories || [])]
    .sort((a, b) => (b.tags || []).filter(t => focus.includes(t)).length - (a.tags || []).filter(t => focus.includes(t)).length)
    .slice(0, 2);

  return `
    <div class="rev-head">
      <div class="rev-head-row">
        <div>
          <p class="rev-eyebrow">QUICK REVISION</p>
          <h2>Key Points for This Profile</h2>
        </div>
        <button type="button" class="btn-sm" id="closeRevisionBtn" title="Hide Key Points panel" aria-label="Close panel">✕</button>
      </div>
      <p class="rev-sub">${escapeHtml(profile.label)}</p>
    </div>

    <div class="rev-block">
      <h3>30-Sec Pitch</h3>
      <p>${escapeHtml(app.keyHighlight || resolved.summary[0] || "")}</p>
    </div>

    <div class="rev-block">
      <h3>Topics Interviewers Will Ask</h3>
      <ul>${skillGroups}</ul>
    </div>

    ${keyBullets ? `<div class="rev-block">
      <h3>Highlights on This Resume</h3>
      <ul>${keyBullets}</ul>
    </div>` : ""}

    ${topStories.length ? `<div class="rev-block">
      <h3>STAR Stories to Recall</h3>
      <ul>${topStories.map(s => `<li><strong>${escapeHtml(s.title)}</strong> — ${escapeHtml(s.result)}</li>`).join("")}</ul>
      <button type="button" class="btn-sm" data-jump-tab="prep" style="margin-top:6px;width:100%">Open full Interview Prep →</button>
    </div>` : ""}

    <div class="rev-block rev-facts">
      <h3>HR Facts</h3>
      <div class="fact-grid">
        <span>Exp: <strong>${escapeHtml(app.relevantExperience || `${app.yearsExperience || ""} yrs`)}</strong></span>
        <span>Notice: <strong>${escapeHtml(app.noticePeriod || "—")}</strong></span>
        <span>CTC: <strong>${escapeHtml(app.currentCtc || "—")}</strong></span>
        <span>Exp CTC: <strong>${escapeHtml(app.expectedCtc || "—")}</strong></span>
        <span>Loc: <strong>${escapeHtml(app.currentLocation || resolved.contact.location || "—")}</strong></span>
        <span>Relocate: <strong>${escapeHtml(app.readyToRelocate || "Yes")}</strong></span>
      </div>
    </div>`;
}

/* ---------- Application Tracker (localStorage) ---------- */
function renderTrackerHtml(apps) {
  const counts = STATUSES.reduce((acc, s) => { acc[s] = apps.filter(a => a.status === s).length; return acc; }, {});
  const summary = STATUSES.map(s => `<span class="stat-pill st-${s.toLowerCase()}">${s}: <strong>${counts[s]}</strong></span>`).join("");

  const rows = apps.length ? apps.map(a => `
    <tr data-id="${escapeHtml(a.id)}">
      <td class="nowrap">${escapeHtml(a.date)}</td>
      <td><strong>${escapeHtml(a.company)}</strong><div class="small-cell">${escapeHtml(a.source || "")}</div></td>
      <td>${escapeHtml(a.role)}</td>
      <td><div class="small-cell">${escapeHtml(a.profileLabel)}</div><div class="small-cell muted">${escapeHtml(a.templateLabel)}</div></td>
      <td>
        <select class="status-select st-${a.status.toLowerCase()}" data-action="status">
          ${STATUSES.map(s => `<option value="${s}"${s === a.status ? " selected" : ""}>${s}</option>`).join("")}
        </select>
      </td>
      <td><input class="note-input" data-action="notes" value="${escapeHtml(a.notes || "")}" placeholder="Recruiter, salary, follow-up date…"></td>
      <td class="nowrap"><button class="btn-sm danger" data-action="delete" title="Remove">✕</button></td>
    </tr>`).join("")
    : `<tr><td colspan="7" class="empty-cell">No applications logged yet. Fill in Company &amp; Role on the left and click <strong>+ Log in tracker</strong>.</td></tr>`;

  return `
    <div class="tracker-top">
      <div class="stat-pills">${summary}</div>
      <div class="row-btns">
        <button class="btn-sm" id="exportCsv">Export CSV</button>
        <button class="btn-sm" id="exportJson">Backup JSON</button>
        <label class="btn-sm file-btn">Import JSON<input id="importJson" type="file" accept=".json" hidden></label>
      </div>
    </div>
    <div class="table-wrap">
      <table class="tracker-table">
        <thead><tr><th>Date</th><th>Company</th><th>Role</th><th>Resume Used</th><th>Status</th><th>Notes</th><th></th></tr></thead>
        <tbody>${rows}</tbody>
      </table>
    </div>`;
}
