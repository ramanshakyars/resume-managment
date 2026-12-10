/*
  =====================================================================
  SINGLE-FILE CANDIDATE CONFIG — Raman Shakya
  =====================================================================
  EVERYTHING for this candidate (personal details, skills, experience,
  HR details, STAR stories, and all resume profiles) lives in THIS ONE FILE.

  To update your resume or add more profiles (up to 10+):
    - Edit `master` for your full career history & HR details.
    - Edit or add objects inside `profiles` for each target role.
    - Save and refresh index.html.
*/
ResumeBuilder.addCandidate({
  id: "raman-shakya",
  displayName: "Raman Shakya",

  master: {
    name: "RAMAN SHAKYA",
    headline: "FULL-STACK SOFTWARE ENGINEER | ANGULAR | PYTHON | JAVA | CLOUD & DEVOPS",

    contact: {
      location: "Noida, India",
      phone: "+91 963433861",
      email: "ramanshakyars12@gmail.com",
      // Supported icon types: linkedin | github | portfolio | leetcode | x | medium | stackoverflow | link
      links: [
        { type: "linkedin", label: "LinkedIn", url: "https://linkedin.com/in/raman-shakya-a164b2249" },
        { type: "github", label: "GitHub", url: "https://github.com/ramanshakyars" },
        { type: "portfolio", label: "Portfolio", url: "https://ramanshakyars.github.io" }
      ]
    },

    summary: [
      "Full-Stack Software Engineer with 4 years of experience building, integrating, testing, and deploying enterprise web applications. Strong expertise in Angular, TypeScript, JavaScript, frontend architecture, reusable component development, and REST API integration, combined with hands-on backend experience in Python Flask, Java Spring Boot, and Node.js.",
      "Experienced in scalable application modules, multi-tenant platforms, authentication and authorization, database-driven features, Docker-based deployments, CI/CD automation, AWS infrastructure, Linux server management, and production troubleshooting. Currently contributing to a large-scale EdTech platform using Angular, Nx, Python Flask, PostgreSQL, Redis, and Docker.",
      "Experienced in AI-assisted software engineering using Claude Code and MCP for code understanding, implementation, testing, and development workflows."
    ],

    skills: [
      { key: "frontend", label: "Frontend Engineering", items: "Angular, TypeScript, JavaScript (ES6+), RxJS, Angular Signals, Standalone Components, Reactive Forms, Services, Dependency Injection, Routing, Guards, Lazy Loading, HTML5, CSS3, SCSS, Tailwind CSS, Angular Material, React, Redux" },
      { key: "backend", label: "Backend Engineering", items: "Python, Flask, SQLAlchemy, Marshmallow, Java, Spring Boot, Hibernate, JPA, Node.js, NestJS, Express.js, REST APIs, API Integration, JWT, OAuth 2.0, RBAC, Authentication and Authorization" },
      { key: "database", label: "Database & Architecture", items: "PostgreSQL, MySQL, MongoDB, Redis, Celery, Nx Monorepo, Multi-Tenant Architecture, Modular Architecture, MVC, Reusable Libraries, Database Design and Integration" },
      { key: "devops", label: "Cloud & DevOps", items: "Docker, Docker Compose, Jenkins, GitHub Actions, AWS EC2, AWS S3, GCP VM, Linux, Nginx, CI/CD Pipelines, Application Deployment, Environment Configuration, Production Troubleshooting, Kubernetes Fundamentals" },
      { key: "testing", label: "Testing & Quality", items: "Playwright, Jest, Postman, Unit Testing, E2E Testing, API Testing, ESLint, Ruff, Git, GitHub, GitLab, Code Reviews" },
      { key: "ai", label: "AI-Assisted Engineering", items: "Claude Code, Anthropic AI, Model Context Protocol (MCP), Angular MCP, CodeGraph, AI-Assisted Coding, Repository Context Instructions, AI Code Review, Agent-Based Development Workflows" }
    ],

    experience: [
      {
        id: "lexyta",
        role: "Software Engineer",
        company: "Lexyta 5 India Pvt. Ltd. · Remote",
        date: "November 2026 – Present",
        project: "Lexyta Core — Enterprise EdTech & Business Platform",
        stack: "Angular 22, Nx 23, TypeScript, Tailwind CSS, Python, Flask, SQLAlchemy, Marshmallow, PostgreSQL, Redis, Celery, Docker, Playwright, Jest, Claude Code, MCP",
        groups: [
          { title: "Frontend & Full-Stack Development", bullets: [
            { text: "Develop enterprise features using Angular, TypeScript, reusable components, shared libraries, and modular architecture within an Nx monorepo containing multiple applications and packages.", tags: ["frontend", "angular", "fullstack"] },
            { text: "Contribute to backend services and API-driven workflows using Python Flask, SQLAlchemy, Marshmallow, and PostgreSQL.", tags: ["backend", "python", "fullstack"] },
            "Work with REST API integration, application data flows, authentication, authorization, and role-based access patterns.",
            "Contribute to student progress reporting, CSV exports, roster filtering, progress sorting, and role-based access improvements."
          ]},
          { title: "Wayfinder — Contextual Onboarding Engine", tags: ["frontend", "angular", "fullstack", "testing"], bullets: [
            "Own development and enhancement of the reusable Angular-based guided-tour engine through the internal @lexyta/guide library.",
            "Develop and maintain 12+ role-aware and data-aware tours across quizzes, courses, assignments, classes, students, meetings, attendance, learning materials, organization users, and profiles.",
            { text: "Implement first-visit and repeat-visit orchestration, automatic multi-tour sequencing, skip-all handling, and on-demand tour selection.", tags: ["frontend", "angular"] },
            { text: "Build conditional tour flows that adapt to empty states and available application data; implement dialog-aware spotlight behavior using lifecycle hooks.", tags: ["frontend", "angular"] },
            "Support 11 languages and contribute Playwright E2E tests for guided-tour workflows."
          ]},
          { title: "AI-Assisted Engineering & Quality", bullets: [
            "Use Claude Code and MCP-based tools for repository exploration, code understanding, implementation support, and testing workflows.",
            { text: "Work with Angular MCP, CodeGraph, repository-level instructions, and custom agent workflows; contribute to AI-assisted code-review and GitHub Actions validation workflows.", tags: ["ai", "devops", "fullstack", "angular"] }
          ]}
        ]
      },
      {
        id: "s2infinitum",
        role: "Software Engineer",
        company: "S2Infinitum Softech Pvt. Ltd. · Noida, India",
        date: "March 2023 – October 2026",
        project: "Enterprise Healthcare, HRMS, Real Estate & AI-enabled Applications",
        stack: "Angular, TypeScript, React, NestJS, Java Spring Boot, REST APIs, Docker, Jenkins, GitHub Actions, AWS EC2, AWS S3, Linux, Nginx",
        groups: [
          { title: "Application Development & Full-Stack Engineering", bullets: [
            "Started as a Software Development Intern and transitioned into a full-time Software Engineer role.",
            { text: "Developed enterprise modules using Angular, TypeScript, JavaScript, HTML, SCSS, and Angular Material, including reusable components, dynamic forms, dashboards, data tables, filters, and responsive interfaces.", tags: ["frontend", "angular", "fullstack"] },
            "Integrated REST APIs and implemented workflows for authentication, data management, business operations, role-based permissions, and multi-tenant applications.",
            { text: "Contributed to full-stack development using React, NestJS, and Java Spring Boot across multiple projects.", tags: ["fullstack", "react", "java", "node", "backend"] }
          ]},
          { title: "Key Project Contributions", bullets: [
            "Assent MedTech: Developed healthcare workflows for patient records, doctor interactions, appointments, dynamic forms, billing, and dashboards; integrated backend APIs and supported multi-tenant functionality.",
            { text: "Smile AI: Contributed to Angular and NestJS application development, API integration, Docker-based deployments, and AWS EC2 server operations.", tags: ["angular", "node", "devops", "fullstack", "cloud"] },
            { text: "Ray of Light: Worked on React frontend and Spring Boot backend integration, Docker containerization, AWS EC2 backend deployment, and AWS S3 frontend hosting.", tags: ["react", "java", "devops", "cloud", "fullstack", "backend"] },
            { text: "Real Estate Management System: Developed lead management, follow-up workflows, team management, employee permissions, and administrative dashboards.", tags: ["frontend", "angular", "fullstack", "backend"] },
            { text: "HRMS: Built employee onboarding, profile management, project and manager assignments, role validation, employee listings, and performance dashboards.", tags: ["frontend", "angular", "fullstack", "backend", "java"] }
          ]},
          { title: "Deployment, DevOps & Production Support", bullets: [
            { text: "Designed and maintained CI/CD workflows using Jenkins and GitHub Actions for application builds, testing, and deployment.", tags: ["devops", "fullstack", "cloud", "backend", "java", "python"] },
            { text: "Containerized frontend and backend applications using Docker; deployed backend services on AWS EC2 and hosted frontend applications using AWS S3.", tags: ["devops", "cloud", "fullstack", "backend", "java"] },
            { text: "Worked with Linux environments, Nginx reverse proxy, application services, GCP virtual machines, and cloud deployment environments.", tags: ["devops", "cloud"] },
            "Supported QA and production releases, deployment verification, log analysis, troubleshooting, and release issue resolution."
          ]}
        ]
      }
    ],

    projects: [],
    certifications: [],

    education: [
      { degree: "Master of Computer Applications (MCA)", school: "Amity University, Noida", date: "2024 – 2026" },
      { degree: "Bachelor of Computer Applications (BCA)", school: "Sir Madanlal Group of Institutions, CSJMU", date: "2020 – 2023" }
    ],

    strengths: "Full-Stack Application Development · Angular Architecture · Backend API Development · Database Integration · Scalable Web Applications · Multi-Tenant Systems · Cloud Deployment · CI/CD Automation · Docker · Production Troubleshooting · AI-Assisted Software Engineering",

    application: {
      yearsExperience: "4",
      relevantExperience: "4 years",
      currentRole: "Software Engineer",
      currentCompany: "Lexyta 5 India Pvt. Ltd.",
      currentLocation: "Noida",
      readyToRelocate: "Yes",
      noticePeriod: "30 days",
      preferredLocations: "Noida, Gurugram, Delhi NCR, Bengaluru, Pune, Hyderabad, Remote",
      workMode: "Remote / Hybrid / Onsite",
      currentCtc: "5 LPA",
      expectedCtc: "20 LPA",
      educationSummary: "BCA, MCA",
      targetRole: "Full-Stack Software Engineer",
      keyHighlight: "Currently building enterprise EdTech features with Angular 22, Nx, Python Flask, PostgreSQL, Redis, and Docker, and previously delivered healthcare, HRMS, and real-estate platforms with Angular, React, Java Spring Boot, NestJS, and AWS.",
      careerGoal: "take on larger end-to-end ownership of scalable full-stack products, deepen my system design and architecture impact, and grow with a strong engineering team",
      reasonForChange: {
        shortCall: "I've had great hands-on exposure over the last 4 years building full-stack enterprise applications and owning key modules. I'm now looking for a role with broader product scale and architectural ownership where I can {careerGoal}.",
        interview: "In my current and previous roles, I've progressed from building UI modules to owning cross-cutting features like our reusable Angular onboarding engine and contributing across backend APIs, Docker deployments, and CI/CD. I'm proud of what I've shipped, and I'm now looking for the next step — a team working on high-scale products where I can {careerGoal}.",
        portalOneLiner: "Seeking stronger product scale, deeper technical ownership, and long-term growth aligned with my {targetRole} experience."
      },
      starStories: [
        {
          title: "Wayfinder — Reusable Guided-Tour Engine (@lexyta/guide)",
          tags: ["frontend", "angular", "fullstack", "testing"],
          situation: "A large multi-tenant EdTech platform had complex workflows across quizzes, courses, assignments, attendance, and user management, causing steep onboarding friction for different roles.",
          task: "Build and own a reusable Angular onboarding engine that adapts to user roles, empty states, dialogs, and 11 languages without duplicating tour logic across apps.",
          action: "Built the internal @lexyta/guide library in the Nx monorepo with 12+ role-aware and data-aware tours, first/repeat-visit orchestration, multi-tour sequencing, dialog-aware spotlight hooks, and Playwright E2E coverage.",
          result: "Standardized contextual onboarding across the platform in 11 languages with a single reusable library and automated E2E regression tests."
        },
        {
          title: "Assent MedTech — Multi-Tenant Healthcare Workflows",
          tags: ["frontend", "angular", "fullstack", "backend"],
          situation: "Healthcare clinics needed unified workflows for patient records, doctor consultations, appointments, dynamic forms, and billing across separate tenant organizations.",
          task: "Deliver modular, responsive frontend modules integrated cleanly with multi-tenant backend APIs and role-based permissions.",
          action: "Built reusable Angular/TypeScript components, dynamic reactive forms, data tables, and dashboards backed by REST APIs with strict RBAC and tenant isolation.",
          result: "Enabled multiple clinics to run end-to-end patient and billing workflows on a single maintainable multi-tenant codebase."
        },
        {
          title: "Ray of Light & Smile AI — Docker + AWS CI/CD Delivery",
          tags: ["devops", "cloud", "fullstack", "java", "node", "react", "backend"],
          situation: "Manual deployments across Angular/React frontends and Spring Boot/NestJS backends slowed down QA and production releases and increased environment drift.",
          task: "Standardize build, containerization, and cloud deployment pipelines while keeping production troubleshooting fast.",
          action: "Containerized frontend and backend services with Docker, configured Jenkins and GitHub Actions CI/CD pipelines, deployed backends on AWS EC2 with Nginx reverse proxy, and hosted frontends on AWS S3.",
          result: "Delivered repeatable, faster QA and production releases with consistent environments and streamlined log-based troubleshooting."
        },
        {
          title: "Lexyta Core — Python Flask Backend & Progress Reporting",
          tags: ["backend", "python", "fullstack"],
          situation: "Instructors and admins needed accurate student progress reporting, roster filtering, progress sorting, and CSV exports under strict role-based access rules.",
          task: "Contribute to Python Flask backend endpoints, serialization, and database-driven workflows alongside frontend integration.",
          action: "Implemented and refined Flask, SQLAlchemy, Marshmallow, and PostgreSQL workflows with clean API contracts, RBAC checks, and Redis/Celery background processing support.",
          result: "Improved reporting accuracy and export workflows for teachers and organization admins across large student rosters."
        }
      ]
    }
  },

  /* Add as many role-specific profiles as you want (5, 10, or more) */
  profiles: [
    {
      id: "fullstack-angular-python",
      label: "Full-Stack · Angular + Python",
      fileName: "Raman_Shakya_FullStack_Angular_Python_Resume",
      template: "ats-jakes",
      recommendedTemplates: ["ats-jakes", "ats-faangpath", "ats-classic"],
      focusTags: [],
      skills: ["frontend", "backend", "database", "devops", "testing", "ai"]
    },
    {
      id: "angular-frontend",
      label: "Angular Frontend Engineer",
      fileName: "Raman_Shakya_Angular_Frontend_Resume",
      template: "ats-swiss",
      recommendedTemplates: ["ats-swiss", "ats-jakes", "ats-modern"],
      headline: "SENIOR ANGULAR DEVELOPER | TYPESCRIPT | RXJS | SIGNALS | NX MONOREPO",
      summary: [
        "Frontend-focused Software Engineer with 4 years of experience building enterprise Angular applications. Strong expertise in Angular, TypeScript, RxJS, Angular Signals, standalone components, reactive forms, lazy loading, and reusable component libraries inside Nx monorepos.",
        "Built and own a reusable Angular guided-tour engine with 12+ role-aware tours in 11 languages, and delivered dashboards, dynamic forms, data tables, and multi-tenant interfaces across EdTech, healthcare, HRMS, and real-estate products. Comfortable integrating REST APIs and covering features with Playwright and Jest tests."
      ],
      focusTags: ["frontend", "angular", "react", "testing"],
      skills: [
        { key: "frontend", label: "Angular & Frontend", items: "Angular (v14–22), TypeScript, JavaScript (ES6+), RxJS, Angular Signals, Standalone Components, Reactive Forms, Dependency Injection, Routing, Guards, Lazy Loading, Angular Material, Tailwind CSS, SCSS, HTML5, CSS3, Responsive Design, Accessibility, i18n" },
        { key: "react", label: "Other Frontend", items: "React, Redux, Component Libraries, Design Systems" },
        { key: "database", label: "Architecture", items: "Nx Monorepo, Reusable Libraries, Modular Architecture, Multi-Tenant UI, State Management, REST API Integration, JWT, RBAC" },
        "testing",
        { key: "devops", label: "Tooling & Delivery", items: "Git, GitHub Actions, Jenkins, Docker, Nginx, AWS S3 Hosting, CI/CD" },
        "ai"
      ],
      experience: {
        lexyta: { stack: "Angular 22, Nx 23, TypeScript, RxJS, Signals, Tailwind CSS, Playwright, Jest, REST APIs, Claude Code, MCP" },
        s2infinitum: { stack: "Angular, TypeScript, Angular Material, SCSS, React, REST APIs, Docker, GitHub Actions, AWS S3" }
      },
      strengths: "Angular Architecture · Reusable Component Libraries · Nx Monorepo · RxJS & Signals · Dynamic Forms · Dashboards · Guided Onboarding UX · Internationalization · E2E Testing · AI-Assisted Development",
      application: {
        targetRole: "Senior Angular / Frontend Engineer",
        keyHighlight: "I own a reusable Angular 22 guided-tour library (@lexyta/guide) inside an Nx monorepo supporting 12+ role-aware flows in 11 languages, and have 4 years of shipping TypeScript, RxJS, Signals, Angular Material, Tailwind, and Playwright-tested enterprise UIs.",
        careerGoal: "specialize deeply in frontend architecture, design systems, and high-performance Angular/TypeScript applications at scale"
      }
    },
    {
      id: "fullstack-java-spring",
      label: "Full-Stack · Angular + Java Spring Boot",
      fileName: "Raman_Shakya_FullStack_Java_Spring_Resume",
      template: "ats-harvard",
      recommendedTemplates: ["ats-harvard", "ats-jakes", "ats-executive"],
      headline: "FULL-STACK JAVA DEVELOPER | SPRING BOOT | ANGULAR | REACT | AWS",
      summary: [
        "Full-Stack Software Engineer with 4 years of experience delivering enterprise web applications with Angular and React frontends and Java Spring Boot, Hibernate/JPA, and Node.js backends. Experienced in REST API design and integration, JWT/OAuth 2.0 security, role-based access, and multi-tenant data models.",
        "Hands-on with Docker, Jenkins, GitHub Actions, AWS EC2/S3, Linux, and Nginx for building, deploying, and supporting applications in production."
      ],
      focusTags: ["fullstack", "java", "backend", "angular", "react", "devops", "cloud"],
      skills: [
        { key: "backend", label: "Backend Engineering", items: "Java, Spring Boot, Spring Security, Hibernate, JPA, REST APIs, Microservices Fundamentals, JWT, OAuth 2.0, RBAC, Node.js, NestJS, Python, Flask" },
        { key: "frontend", label: "Frontend Engineering", items: "Angular, TypeScript, JavaScript (ES6+), RxJS, React, Redux, Angular Material, Tailwind CSS, HTML5, CSS3, SCSS" },
        { key: "database", label: "Databases", items: "PostgreSQL, MySQL, MongoDB, Redis, Database Design, Multi-Tenant Architecture, MVC" },
        "devops",
        "testing"
      ],
      strengths: "Java Spring Boot APIs · Angular & React Frontends · REST API Design · Authentication & RBAC · Multi-Tenant Systems · Docker · CI/CD · AWS Deployment · Production Support",
      application: {
        targetRole: "Full-Stack Java & Angular Engineer",
        keyHighlight: "I bring 4 years of enterprise full-stack delivery combining Angular/React frontends with Java Spring Boot, Hibernate/JPA, REST APIs, JWT/RBAC security, Docker, and AWS EC2/S3 deployments.",
        careerGoal: "work on high-throughput Java Spring Boot services paired with modern Angular/React frontends and grow into backend/full-stack architecture"
      }
    },
    {
      id: "python-backend",
      label: "Python Backend / Full-Stack",
      fileName: "Raman_Shakya_Python_Backend_Resume",
      template: "ats-faangpath",
      recommendedTemplates: ["ats-faangpath", "ats-jakes", "ats-minimal"],
      headline: "PYTHON BACKEND ENGINEER | FLASK | SQLALCHEMY | POSTGRESQL | REDIS | DOCKER",
      summary: [
        "Software Engineer with 4 years of experience building API-driven enterprise applications. Currently contributing to backend services of a large-scale EdTech platform using Python, Flask, SQLAlchemy, Marshmallow, PostgreSQL, Redis, and Celery, alongside Angular frontends.",
        "Experienced in REST API design and integration, authentication and role-based access, multi-tenant data models, Docker-based environments, CI/CD with GitHub Actions and Jenkins, and production troubleshooting on Linux and AWS."
      ],
      focusTags: ["backend", "python", "fullstack", "devops", "testing"],
      skills: [
        { key: "backend", label: "Backend Engineering", items: "Python, Flask, SQLAlchemy, Marshmallow, Celery, REST APIs, JWT, OAuth 2.0, RBAC, Node.js, NestJS, Java, Spring Boot" },
        { key: "database", label: "Data & Architecture", items: "PostgreSQL, MySQL, MongoDB, Redis, Database Design, Multi-Tenant Architecture, Modular Architecture, Nx Monorepo" },
        "devops",
        { key: "testing", label: "Testing & Quality", items: "Pytest Fundamentals, Postman, API Testing, Playwright, Jest, Ruff, ESLint, Git, Code Reviews" },
        { key: "frontend", label: "Frontend", items: "Angular, TypeScript, RxJS, React" },
        "ai"
      ],
      experience: {
        lexyta: { stack: "Python, Flask, SQLAlchemy, Marshmallow, PostgreSQL, Redis, Celery, Docker, Angular 22, Nx, Playwright, Claude Code, MCP" }
      },
      strengths: "Backend API Development · Flask & SQLAlchemy · PostgreSQL & Redis · Background Jobs (Celery) · Authentication & RBAC · Multi-Tenant Systems · Docker · CI/CD · Production Troubleshooting",
      application: {
        targetRole: "Python Backend Engineer",
        keyHighlight: "I currently build backend services and API workflows using Python, Flask, SQLAlchemy, Marshmallow, PostgreSQL, Redis, and Celery inside a multi-tenant EdTech platform, backed by Docker and CI/CD pipelines.",
        careerGoal: "focus more deeply on Python backend engineering, distributed data flows, API reliability, and scalable database design"
      }
    },
    {
      id: "devops-cloud",
      label: "DevOps / Cloud-Focused Engineer",
      fileName: "Raman_Shakya_DevOps_Cloud_Resume",
      template: "ats-compact",
      recommendedTemplates: ["ats-compact", "ats-faangpath", "ats-jakes"],
      headline: "SOFTWARE ENGINEER — DEVOPS & CLOUD | DOCKER | CI/CD | AWS | LINUX | NGINX",
      summary: [
        "Software Engineer with 4 years of experience building and shipping enterprise web applications, with strong hands-on ownership of containerization, CI/CD pipelines, cloud deployment, and production support.",
        "Designed and maintained Jenkins and GitHub Actions pipelines, containerized Angular, React, Spring Boot, NestJS, and Flask applications with Docker, deployed services on AWS EC2 and S3 and GCP VMs, and managed Linux servers with Nginx reverse proxies."
      ],
      focusTags: ["devops", "cloud", "backend"],
      skills: [
        { key: "devops", label: "DevOps & CI/CD", items: "Docker, Docker Compose, Jenkins, GitHub Actions, CI/CD Pipelines, Environment Configuration, Release Management, Kubernetes Fundamentals" },
        { key: "cloud", label: "Cloud & Infrastructure", items: "AWS EC2, AWS S3, GCP VM, Linux, Nginx, Reverse Proxy, Application Deployment, Log Analysis, Production Troubleshooting" },
        { key: "backend", label: "Development", items: "Python, Flask, Java, Spring Boot, Node.js, NestJS, Angular, TypeScript, React, REST APIs" },
        { key: "database", label: "Data", items: "PostgreSQL, MySQL, MongoDB, Redis, Celery" },
        "testing"
      ],
      strengths: "CI/CD Automation · Docker Containerization · AWS & GCP Deployment · Linux & Nginx · Release Verification · Production Troubleshooting · Full-Stack Development",
      application: {
        targetRole: "DevOps & Cloud Engineer",
        keyHighlight: "I have hands-on ownership of Jenkins and GitHub Actions CI/CD pipelines, Docker containerization, AWS EC2/S3 and GCP VM deployments, Linux/Nginx administration, and production release troubleshooting across full-stack apps.",
        careerGoal: "transition fully into dedicated cloud infrastructure, CI/CD automation, container orchestration, and reliability engineering"
      }
    }
  ]
});
