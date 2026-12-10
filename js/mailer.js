/*
  Bulk Email Sender via Brevo Transactional API (v3).
  - Credentials stored ONLY in browser localStorage on this computer.
  - Accepts JSON array of strings (["a@b.com", "c@d.com"]) or comma/newline-separated emails.
  - Sends 1 individual email per recipient with attached PDF resume (Base64).
*/
const BREVO_ENDPOINT = "https://api.brevo.com/v3/smtp/email";

function parseRecipients(raw) {
  const text = String(raw || "").trim();
  if (!text) return { valid: [], invalid: [], duplicates: 0 };

  let items = [];
  if (text.startsWith("[")) {
    try {
      const parsed = JSON.parse(text);
      if (Array.isArray(parsed)) items = parsed.map(x => String(x ?? "").trim());
    } catch {
      // Fall back to regex/split if JSON array has trailing comma or single quotes
      items = text.replace(/[\[\]"']/g, " ").split(/[\s,;]+/);
    }
  } else {
    items = text.split(/[\s,;]+/);
  }

  const emailRe = /^[^\s@<>,"']+@[^\s@<>,"']+\.[^\s@<>,"']{2,}$/;
  const seen = new Set();
  const valid = [];
  const invalid = [];
  let duplicates = 0;

  for (const rawItem of items) {
    const cleaned = rawItem.replace(/^["'<]+|["'>,;]+$/g, "").trim();
    if (!cleaned) continue;
    const lower = cleaned.toLowerCase();
    if (!emailRe.test(lower)) {
      invalid.push(cleaned);
    } else if (seen.has(lower)) {
      duplicates++;
    } else {
      seen.add(lower);
      valid.push(lower);
    }
  }
  return { valid, invalid, duplicates };
}

function readFileAsBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = String(reader.result || "");
      const base64 = result.includes(",") ? result.split(",")[1] : result;
      resolve(base64);
    };
    reader.onerror = () => reject(new Error("Could not read file"));
    reader.readAsDataURL(file);
  });
}

async function sendViaBrevo({ apiKey, senderName, senderEmail, toEmail, subject, body, attachment }) {
  const payload = {
    sender: { name: senderName, email: senderEmail },
    to: [{ email: toEmail }],
    subject,
    textContent: body
  };
  if (attachment && attachment.content) {
    payload.attachment = [{ name: attachment.name, content: attachment.content }];
  }

  const res = await fetch(BREVO_ENDPOINT, {
    method: "POST",
    headers: {
      accept: "application/json",
      "content-type": "application/json",
      "api-key": apiKey
    },
    body: JSON.stringify(payload)
  });

  let data = {};
  try { data = await res.json(); } catch { /* empty */ }
  if (!res.ok) {
    const msg = data.message || data.code || `HTTP ${res.status}`;
    throw new Error(msg);
  }
  return data;
}

function defaultMailerTemplate(resolved, job, profile) {
  const { role, displayName, vars } = buildContext(resolved, job);
  const subject = `Application for ${role} — ${displayName} (${vars.relevantExp})`;
  const body = [
    `Hi Hiring Team,`,
    "",
    `I am writing to apply for the ${role} position. ${vars.keyHighlight}`,
    "",
    `Quick Profile Summary:`,
    `• Relevant Experience: ${vars.relevantExp}`,
    `• Core Skills: ${vars.topSkills}`,
    `• Current Location: ${vars.location} (Ready to relocate: ${vars.readyToRelocate})`,
    `• Notice Period: ${vars.noticePeriod}`,
    `• Current / Expected CTC: ${vars.currentCtc} / ${vars.expectedCtc}`,
    `• Education: ${vars.educationSummary}`,
    `• Links: ${vars.linksLine}`,
    "",
    `I have attached my updated resume for your review. I would appreciate the opportunity to connect and discuss how I can contribute to your team.`,
    "",
    `Best regards,`,
    displayName,
    `${resolved.contact.phone || ""} | ${resolved.contact.email || ""}`
  ].join("\n");
  return { subject, body, suggestedPdf: `${profile.fileName || "Raman_Shakya_Resume"}.pdf` };
}

function renderMailerShellHtml(cfg) {
  return `
    <article class="card">
      <details class="setup-guide">
        <summary><strong>How to set up Brevo (Free — 300 emails/day, takes 2 minutes)</strong></summary>
        <ol class="guide-steps">
          <li>Go to <a href="https://www.brevo.com/" target="_blank" rel="noreferrer">brevo.com</a> and create a free account (Free plan includes <strong>300 emails/day</strong>).</li>
          <li>Verify your sender email: in Brevo go to <strong>Senders, Domains &amp; Dedicated IPs → Senders</strong> and add/verify <code>${escapeHtml(cfg.senderEmail || "your-email@example.com")}</code> (click the verification link Brevo emails you).</li>
          <li>Generate an API key: go to <strong>SMTP &amp; API → API Keys → Generate a new API key</strong>, name it <code>Local Resume Builder</code>, and copy the key starting with <code>xkeysib-...</code>.</li>
          <li>Paste your API key &amp; verified sender email below and click <strong>Save credentials</strong>. Credentials stay only in your browser's local storage.</li>
          <li>Click <strong>Send test to myself</strong> first to verify everything works, then paste your recipient array (e.g. <code>["hr1@company.com", "hr2@company.com"]</code>), attach your PDF resume, and click <strong>Start batch send</strong>.</li>
          <li><em>Tip:</em> Run this app via <code>python3 -m http.server 8000</code> (<code>http://localhost:8000</code>) if your browser blocks API calls from <code>file://</code>.</li>
        </ol>
      </details>
    </article>

    <article class="card">
      <div class="card-head">
        <div>
          <h3>1. Brevo Credentials (stored locally only)</h3>
          <p class="card-sub">Saved in your browser’s <code>localStorage</code>. Never sent anywhere except <code>api.brevo.com</code>.</p>
        </div>
        <div class="card-actions">
          <button class="btn-sm" id="testBrevoBtn">Send test to myself</button>
          <button class="btn-sm primary" id="saveBrevoBtn">Save credentials</button>
          <button class="btn-sm danger" id="clearBrevoBtn">Clear</button>
        </div>
      </div>
      <div class="mailer-grid">
        <label>Brevo API Key (v3)
          <div class="key-wrap">
            <input id="brevoApiKey" type="password" value="${escapeHtml(cfg.apiKey)}" placeholder="xkeysib-..." autocomplete="off">
            <button type="button" class="btn-sm" id="toggleKeyVis">Show</button>
          </div>
        </label>
        <label>Sender Name
          <input id="brevoSenderName" value="${escapeHtml(cfg.senderName)}" placeholder="Your Full Name">
        </label>
        <label>Verified Sender Email
          <input id="brevoSenderEmail" type="email" value="${escapeHtml(cfg.senderEmail)}" placeholder="you@example.com">
        </label>
        <label>Delay between emails (ms)
          <input id="brevoDelay" type="number" min="200" max="10000" step="100" value="${escapeHtml(cfg.delayMs)}">
        </label>
      </div>
    </article>

    <article class="card">
      <div class="card-head">
        <div>
          <h3>2. Recipients (Array of Strings or List — 100 / 500+ supported)</h3>
          <p class="card-sub">Paste a JSON array <code>["hr@a.com", "jobs@b.com"]</code> or newline / comma-separated emails. Sent individually (no CC/BCC leak).</p>
        </div>
        <div class="card-actions">
          <button class="btn-sm" id="sampleArrayBtn">Paste sample array</button>
          <button class="btn-sm" id="clearRecipientsBtn">Clear</button>
        </div>
      </div>
      <textarea id="mailerRecipients" rows="5" placeholder='["hr@company1.com", "recruiter@company2.com", "talent@company3.com"]'></textarea>
      <div id="recipientStats" class="recipient-stats"></div>
    </article>

    <article class="card">
      <div class="card-head">
        <div>
          <h3>3. Subject, Email Content &amp; Resume Attachment</h3>
          <p class="card-sub">Auto-loaded from your active profile. Edit freely before sending.</p>
        </div>
        <div class="card-actions">
          <button class="btn-sm" id="loadProfileEmailBtn">Load from active profile</button>
        </div>
      </div>
      <div class="mailer-stack">
        <label>Subject
          <input id="mailerSubject" placeholder="Application for ...">
        </label>
        <label>Email Body (plain text)
          <textarea id="mailerBody" rows="12"></textarea>
        </label>
        <div class="attach-box">
          <div>
            <strong>Resume Attachment (PDF)</strong>
            <div id="attachStatus" class="small">No file attached yet. Click “Download PDF” at top-right first, then select the saved PDF here.</div>
          </div>
          <div class="card-actions">
            <label class="btn-sm primary file-btn">Attach PDF Resume<input id="mailerAttachment" type="file" accept=".pdf,.doc,.docx" hidden></label>
            <button class="btn-sm" id="removeAttachBtn" hidden>Remove</button>
          </div>
        </div>
      </div>
    </article>

    <article class="card">
      <div class="card-head">
        <div>
          <h3>4. Send Batch</h3>
          <p class="card-sub">Sends 1 email at a time with your chosen delay. You can stop anytime and retry failed emails.</p>
        </div>
        <div class="card-actions">
          <button class="btn-sm primary" id="startBatchBtn">Start batch send</button>
          <button class="btn-sm danger" id="stopBatchBtn" hidden>Stop</button>
          <button class="btn-sm" id="retryFailedBtn" hidden>Retry failed</button>
        </div>
      </div>
      <div class="progress-wrap" id="mailerProgressWrap" hidden>
        <div class="progress-bar"><div id="mailerProgressFill" style="width:0%"></div></div>
        <div id="mailerProgressText" class="small"></div>
      </div>
      <div id="mailerLogWrap" class="table-wrap" hidden>
        <table class="tracker-table">
          <thead><tr><th>#</th><th>Recipient</th><th>Status</th><th>Detail</th></tr></thead>
          <tbody id="mailerLogBody"></tbody>
        </table>
      </div>
    </article>`;
}
