# Local Resume & Job Application Studio

A **100% local, zero-backend, multi-candidate** Resume Builder & Job Application Kit.
Everything for a person — resume data, unlimited role-specific profiles (5, 10+), cover letter, apply/follow-up emails, reason for change, HR quick-copy sheet, STAR interview stories, and bulk Brevo email sender — is controlled from **ONE single file**.

Share this folder with friends — each person only needs their own file inside `candidates/`.

---

## Run Locally (No Node.js or Install Needed)

- **Quickest:** Double-click `index.html` to open in Chrome/Edge/Safari.
- **Recommended** (for HTML export & Brevo API calls): run a local server in this folder:

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

---

## Folder Structure

```text
index.html                      Main app
styles.css                      5 ATS templates + UI + print CSS
js/core.js                      Candidate registry, SVG icons, resume renderer
js/apply.js                     Cover letter, emails, HR sheet, interview prep, audit, guide
js/mailer.js                    Brevo v3 bulk email sender (100–500+ recipients + PDF attach)
js/app.js                       Toolbar, formatting, ATS matcher, tracker, exports

candidates/
  index.js                      ← List of candidate files (Candidate dropdown order)
  raman-shakya.js               ← Complete single-file config for Raman Shakya
  _template.js                  ← Blank template — copy this for yourself or a friend
```

---

## How Anyone (You or a Friend) Can Set Up Their Resume in 2 Minutes

**You only need to touch ONE file: `candidates/<your-name>.js`** (plus adding its filename to `candidates/index.js`).

### Option A — Use ChatGPT, Claude, Codex, or Gemini (Fastest)
1. Copy `candidates/_template.js` to `candidates/your-name.js`.
2. Open **ChatGPT / Claude / Codex / Gemini**, attach/paste your current resume + `candidates/_template.js`, and use this prompt (also copyable in 1 click inside the **How to Use** tab):

> I am using a local Resume & Job Application Studio where ALL of a candidate's data lives in ONE JavaScript file.
>
> Attached / pasted below:
> 1. My current resume
> 2. The template file: `candidates/_template.js`
>
> Please generate a complete, ready-to-save file named `candidates/<my-name>.js` wrapped in `ResumeBuilder.addCandidate({ ... })` following the EXACT schema of `candidates/_template.js`:
> - Fill `master` with 100% of my real experience, skills (grouped with keys), education, links, and HR details (current location, current CTC, expected CTC, notice period, relocation, relevant experience, degrees).
> - Tag role-specific experience bullets with clean tags (e.g. `frontend`, `backend`, `fullstack`, `devops`, `cloud`, `data`) so profiles can filter them automatically.
> - Write 3–4 realistic STAR stories in `master.application.starStories` based only on my real projects.
> - Create 5 tailored profiles inside `profiles: [ ... ]` for the top 5 roles I should apply to, each with its own `headline`, `summary`, `focusTags`, `skills`, and `application.targetRole / keyHighlight / careerGoal`.
> - Do NOT invent fake companies, metrics, or skills that are not in my resume. Return only valid JavaScript code I can save directly.

3. Save the generated file as `candidates/your-name.js`.
4. Register it in `candidates/index.js`:

```js
ResumeBuilder.candidateFiles = [
  "raman-shakya.js",
  "your-name.js"
];
```

5. Refresh `index.html` and pick your name from the **Candidate** dropdown at the top!

### Multiple Friends on One Computer
- Each candidate gets their own isolated browser storage (`Tracker`, `Job Form`, `Formatting`, and `Brevo API credentials`), so friends never overwrite each other’s data.
- Bookmark a direct link for yourself: `http://localhost:8000/?candidate=your-name`

---

## Features Included

- **9 Minimal & ATS-Friendly Templates** (all single-column, selectable text, no tables/images — selectable per profile):
  - `01 · Jake's Resume (LaTeX SWE ★)` — industry-standard Overleaf/LaTeX single-column SWE template
  - `02 · Harvard OCS Classic` — traditional Garamond/Georgia centered academic & corporate format
  - `03 · FAANGPath Minimal` — Big Tech metric-driven Calibri/sans-serif layout
  - `04 · Swiss Clean Minimal` — ultra-clean hairline Inter/Helvetica modern tech layout
  - `05 · ATS Minimal (B&W)` · `06 · ATS Compact (1-page)` · `07 · ATS Classic (Blue)` · `08 · ATS Modern (Teal)` · `09 · ATS Executive (Serif)`
- **Unlimited Profiles per Candidate**: Add 5, 10, or more role-specific profiles inside `profiles: [ ... ]` in your single candidate file.
- **Clickable Icon Links**: Embedded LinkedIn, GitHub, Portfolio, LeetCode, X, Medium, StackOverflow SVG icons — switchable to *Icon + URL* or *Plain text* for strict ATS portals.
- **Formatting & Live Edit**: Font size (`A−` / `A+`), Spacing (*Tight / Normal / Relaxed*), Font family override, **Fit to 1 page**, **Show/Hide sections**, and **Edit on page** for last-minute tweaks before downloading PDF.
- **ATS Keyword Check + Auto-Pick Best Profile**: Paste a Job Description to score **every profile** and switch to the highest-scoring one in 1 click.
- **Resume Quality Audit**: Automatically flags phone digit errors, missing metrics, overly long bullets, word count, and awkward page spillover.
- **Cover Letter, Emails, Reason for Change, Answers & HR Details**: All auto-tailored to the active candidate, active profile, and target company/role.
- **Interview Prep Tab**: Salary negotiation scripts, profile-prioritized STAR stories, and questions to ask the interviewer.
- **Bulk Email Sender (Brevo v3)**: Configure Brevo credentials from the UI (stored locally only), paste a JSON array of 100–500+ recipient emails (`["hr1@a.com", "hr2@b.com"]`), attach your exported PDF resume, test-send to yourself, and send individually with live progress, stop, and retry-failed controls.
- **Application Tracker**: Log applications with duplicate-company warnings, status updates, notes, and CSV / JSON backup export.
