/*
  =====================================================================
  CANDIDATE TEMPLATE — Copy this ONE file for yourself or a friend!
  =====================================================================
  HOW TO USE (2 minutes, or let ChatGPT / Claude / Codex fill it):
    1. Copy this file to: candidates/your-name.js
    2. Replace the placeholder values below with your own details
       (OR give this file + your old resume to ChatGPT / Claude / Codex
       using the prompt in the "How to Use" tab).
    3. Add "your-name.js" to candidates/index.js
    4. Refresh index.html and pick your name from the Candidate dropdown!
*/
ResumeBuilder.addCandidate({
  id: "your-name",               // unique slug, lowercase, no spaces
  displayName: "Your Full Name", // shown in the Candidate dropdown & app header

  master: {
    name: "YOUR FULL NAME",
    headline: "YOUR TITLE | SKILL 1 | SKILL 2 | SKILL 3",

    contact: {
      location: "City, Country",
      phone: "+91 9876543210",
      email: "you@example.com",
      // Supported icon types: linkedin | github | portfolio | leetcode | x | medium | stackoverflow | link
      links: [
        { type: "linkedin", label: "LinkedIn", url: "https://linkedin.com/in/your-handle" },
        { type: "github", label: "GitHub", url: "https://github.com/your-handle" },
        { type: "portfolio", label: "Portfolio", url: "https://your-portfolio.com" }
      ]
    },

    summary: [
      "Paragraph 1: Who you are, years of experience, core technologies, and domain impact.",
      "Paragraph 2: Key achievements, architecture/delivery strengths, and what you build best."
    ],

    skills: [
      { key: "primary", label: "Core Skills", items: "Skill 1, Skill 2, Skill 3, Skill 4" },
      { key: "secondary", label: "Tools & Platforms", items: "Tool 1, Tool 2, Tool 3" }
    ],

    experience: [
      {
        id: "current-job",
        role: "Software Engineer",
        company: "Company Name · City / Remote",
        date: "Month Year – Present",
        project: "Main Product or Project Name",
        stack: "Tech 1, Tech 2, Tech 3",
        groups: [
          {
            title: "Key Responsibilities",
            bullets: [
              "Untagged bullets appear in ALL profiles.",
              { text: "Tagged bullets appear only when a profile's focusTags match.", tags: ["frontend"] }
            ]
          }
        ]
      }
    ],

    projects: [
      // { name: "Project Name", link: "https://...", stack: "React, Node", tags: ["frontend"], bullets: ["Built X achieving Y% improvement."] }
    ],

    certifications: [
      // { name: "Certification Name", issuer: "Issuer", date: "2026" }
    ],

    education: [
      { degree: "B.Tech / BCA / MCA", school: "University Name", date: "2020 – 2024" }
    ],

    strengths: "Strength 1 · Strength 2 · Strength 3 · Strength 4",

    application: {
      yearsExperience: "3",
      relevantExperience: "3 years",
      currentRole: "Software Engineer",
      currentCompany: "Current Company",
      currentLocation: "City",
      readyToRelocate: "Yes",
      noticePeriod: "30 days",
      preferredLocations: "Bengaluru, Pune, NCR, Remote",
      workMode: "Remote / Hybrid / Onsite",
      currentCtc: "X LPA",
      expectedCtc: "Y LPA",
      educationSummary: "Your Degrees",
      targetRole: "Software Engineer",
      keyHighlight: "1–2 sentence proof point highlighting your strongest work and impact.",
      careerGoal: "take on larger product scale and technical ownership with a strong team",
      reasonForChange: {
        shortCall: "I've enjoyed building core features over the last {relevantExp}, and I'm now looking for broader scale where I can {careerGoal}.",
        interview: "In my current role I've grown into owning key modules end-to-end. I'm now looking for my next challenge where I can {careerGoal}.",
        portalOneLiner: "Seeking stronger product scale and long-term growth aligned with my {targetRole} experience."
      },
      starStories: [
        {
          title: "Your Best Project Story",
          tags: ["frontend"],
          situation: "What problem existed?",
          task: "What were you responsible for?",
          action: "What did you specifically design and build?",
          result: "What measurable outcome did it achieve?"
        }
      ]
    }
  },

  // Create 1 to 10+ profiles — each overrides only what differs for that role
  profiles: [
    {
      id: "default-profile",
      label: "Primary Role",
      fileName: "Your_Name_Primary_Resume",
      template: "ats-jakes",
      recommendedTemplates: ["ats-jakes", "ats-faangpath", "ats-swiss"],
      focusTags: [],
      skills: ["primary", "secondary"]
    }
  ]
});
