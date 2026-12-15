export interface ProjectGalleryItem {
  id: string;
  src: string;
  fallbackSrc: string;
  alt: string;
  caption: string;
  isPlaceholder: boolean;
}

export interface ProjectOverview {
  motivation: string;
  objective: string;
  solution: string;
  pendingNote: string;
}

export interface ProjectItem {
  id: string;
  slug: string;
  index: string;
  title: string;
  category: string;
  description: string;
  tools: string[];
  image: string;
  fallbackImage: string;
  alt: string;
  isPlaceholderImage: boolean;
  video?: string;
  liveUrl?: string;
  repoUrl?: string;
  featured?: boolean;
  highlightBadge?: string;
  overview: ProjectOverview;
  gallery: ProjectGalleryItem[];
}

export const projects: ProjectItem[] = [
  {
    id: "gymzilla",
    slug: "gymzilla",
    index: "01",
    title: "GymZilla",
    category: "Multi-Tenant SaaS",
    description:
      "Multi-tenant gym management platform covering role-aware operations, member registration, memberships, attendance, reception queues, payments, and analytics. Built with tenant isolation, JWT sessions, REST APIs, database views, stored procedures, and audit triggers.",
    tools: [
      "React",
      "Flask",
      "MySQL",
      "JWT",
      "Java / Node.js",
      "MongoDB",
    ],
    image: "/images/projects/gymzilla-dashboard.jpg",
    fallbackImage: "/images/placeholder.webp",
    alt: "GymZilla multi-tenant command center dashboard showing tenant KPIs, stored procedures, and audit triggers",
    isPlaceholderImage: false,
    featured: true,
    highlightBadge: "Multi-Tenant SaaS",
    overview: {
      motivation:
        "Multi-branch fitness teams need strict tenant isolation across branches, role-specific workflows, reliable payment/attendance tracking, and database-enforced audit rules.",
      objective:
        "Deliver an open-source, multi-tenant gym management portal with 7 role-aware access levels (Super Admin, Gym Owner, Branch Admin, Receptionist, Trainer, Nutritionist, Member), live branch reporting, and automated database integrity.",
      solution:
        "Pairs a React operations UI with JWT role authentication, Flask/REST APIs, and normalized schemas—featuring MySQL views, stored procedures (sp_owner_membership_expiry_watch, revenue by branch, equipment reorder), and audit triggers alongside validation and query optimization.",
      pendingNote:
        "8 live UI captures are included in the showcase below. Public repository and live demo URLs can be linked in src/data/projects.ts when published.",
    },
    gallery: [
      {
        id: "gymzilla-frame-dashboard",
        src: "/images/projects/gymzilla-dashboard.jpg",
        fallbackSrc: "/images/placeholder.webp",
        alt: "GymZilla Command Center Dashboard for tenant ForgeFit Hyderabad",
        caption:
          "Command Center Dashboard: Tenant-scoped KPIs (members, active memberships, monthly revenue, attendance, trainers) and owner quick actions.",
        isPlaceholder: false,
      },
      {
        id: "gymzilla-frame-login",
        src: "/images/projects/gymzilla-login.jpg",
        fallbackSrc: "/images/placeholder.webp",
        alt: "GymZilla Database Login and 7-role RBAC selector",
        caption:
          "Role-Based Database Login: 7 distinct roles (Super Admin, Gym Owner, Branch Admin, Receptionist, Trainer, Nutritionist, Member) backed by JWT sessions.",
        isPlaceholder: false,
      },
      {
        id: "gymzilla-frame-payments",
        src: "/images/projects/gymzilla-payments.jpg",
        fallbackSrc: "/images/placeholder.webp",
        alt: "GymZilla tenant-scoped Payments table and Add Payment modal",
        caption:
          "Payments & Billing: Tenant-scoped payment ledger with Paid/Refunded/Failed states and Add Payment modal linking member, receptionist, and payment mode.",
        isPlaceholder: false,
      },
      {
        id: "gymzilla-frame-reports",
        src: "/images/projects/gymzilla-reports.jpg",
        fallbackSrc: "/images/placeholder.webp",
        alt: "GymZilla Analytics Reports page powered by MySQL views",
        caption:
          "Analytics & Reports: Tenant-level reporting powered by database views and REST APIs with branch, attendance, and revenue snapshots.",
        isPlaceholder: false,
      },
      {
        id: "gymzilla-frame-stored-proc",
        src: "/images/projects/gymzilla-stored-proc.jpg",
        fallbackSrc: "/images/placeholder.webp",
        alt: "GymZilla stored procedure execution modal for membership expiry watch",
        caption:
          "Stored Procedure Inspector: Live execution of CALL sp_owner_membership_expiry_watch() returning branch-level membership expiry records.",
        isPlaceholder: false,
      },
      {
        id: "gymzilla-frame-triggers",
        src: "/images/projects/gymzilla-triggers.jpg",
        fallbackSrc: "/images/placeholder.webp",
        alt: "GymZilla stored procedures, audit triggers, revenue pulse, and attendance trend",
        caption:
          "Triggers & Trends: One-click trigger actions (payment status, membership expiry, storage restock audit) alongside Revenue Pulse and Attendance Trend.",
        isPlaceholder: false,
      },
      {
        id: "gymzilla-frame-reception",
        src: "/images/projects/gymzilla-reception.jpg",
        fallbackSrc: "/images/placeholder.webp",
        alt: "GymZilla Reception front-desk queue across branches",
        caption:
          "Reception Operations: Front-desk desk directory and walk-in/check-in queue spanning multi-city branches.",
        isPlaceholder: false,
      },
      {
        id: "gymzilla-frame-programs",
        src: "/images/projects/gymzilla-programs.jpg",
        fallbackSrc: "/images/placeholder.webp",
        alt: "GymZilla Active Programs and Recent Members overview",
        caption:
          "Programs & Members: Structured training programs (duration & difficulty) and recent member status feed (Active, Expired, Suspended).",
        isPlaceholder: false,
      },
    ],
  },
  {
    id: "prometheum-opus",
    slug: "prometheum-opus",
    index: "02",
    title: "Prometheum Opus",
    category: "Content & AI Studio",
    description:
      "Multi-workspace content intelligence and clipping platform for long-form video and audio, uniting Media Library ingestion, AI Content Strategy & Drafts from transcripts (token-bounded scope profiles and creator directives), Content Factory lifecycle staging (Draft to Published), and Render Drafts with FFmpeg.",
    tools: [
      "React",
      "Node.js",
      "Cloudflare Workers",
      "Cloudflare R2",
      "PostgreSQL",
      "FFmpeg",
    ],
    image: "/images/projects/prometheum-content-factory.png",
    fallbackImage: "/images/placeholder.webp",
    alt: "Prometheum Opus Content Factory workspace showing Draft, Published scripts, Content Angles, and Render actions",
    isPlaceholderImage: false,
    highlightBadge: "Phase 1 Shell",
    overview: {
      motivation:
        "Turning long-form video and audio recordings into structured short-form scripts, strategic content angles, and platform-ready renders manually across disconnected tools creates heavy editorial and production bottlenecks.",
      objective:
        "Build a unified, workspace-scoped content factory orchestrating media ingestion, transcript-driven AI strategy generation, editorial approval stages, clipping, and final rendering inside a single pipeline.",
      solution:
        "Combines React, Node.js, Cloudflare Workers, Cloudflare R2, PostgreSQL, and FFmpeg across four core workspace modules—Content Factory (Draft, In Review, Approved, Scheduled, Published), Media Library, AI Drafts (source-transcript selection, Workspace Default Gemma 4 31B model routing, token-bounded Short & Punchy / Standard / Detailed / Custom scope profiles, and optional creator direction), and Render Drafts.",
      pendingNote:
        "Live UI screenshots of the Content Factory and AI Drafts views are included below. Repository URL, live URL, and Media Library / Render Drafts captures can be added in src/data/projects.ts when available.",
    },
    gallery: [
      {
        id: "prometheum-frame-content-factory",
        src: "/images/projects/prometheum-content-factory.png",
        fallbackSrc: "/images/placeholder.webp",
        alt: "Prometheum Opus Content Factory view with status filters, script cards, content angles, and analytics actions",
        caption:
          "Content Factory Pipeline: Multi-workspace sidebar (Owner role, AI Management, project switching) paired with status lifecycle filters (All Items, Draft, In Review, Approved, Scheduled, Published), type filtering (SCRIPT, CONTENT_ANGLE), and direct Render, Drafts, and Analytics triggers.",
        isPlaceholder: false,
      },
      {
        id: "prometheum-frame-ai-drafts",
        src: "/images/projects/prometheum-ai-drafts.png",
        fallbackSrc: "/images/placeholder.webp",
        alt: "Prometheum Opus AI Content Strategy & Drafts configuration panel with transcript source, Gemma 4 31B model selector, and token-bounded scope profiles",
        caption:
          "AI Content Strategy & Drafts: Generate platform-neutral scripts, threads, and outlines from completed transcripts using selectable Source Media Assets, Draft Strategy Types, AI Models (Gemma 4 31B), token-bounded Content Scope & Size Profiles (15-30s, 30-60s, 60-90s+, or Custom Directive), and Creator Direction controls.",
        isPlaceholder: false,
      },
    ],
  },
  {
    id: "ember",
    slug: "ember",
    index: "03",
    title: "Ember",
    category: "Focus & Wellbeing App",
    description:
      "Focus, wellbeing, and usage tracking application featuring timestamp-anchored Pomodoro/Stopwatch timers, habit grids, plan-versus-actual study queues, configurable blocking rules, analytics dashboards, and an interactive isometric Ember Sanctuary.",
    tools: ["React", "Node.js", "PostgreSQL"],
    image: "/images/projects/ember-dashboard.jpg",
    fallbackImage: "/images/placeholder.webp",
    alt: "Ember dashboard featuring the interactive isometric Amber House Sanctuary and focus progress tracking",
    isPlaceholderImage: false,
    highlightBadge: "Live UI Captures",
    overview: {
      motivation:
        "Staying consistent with deep work while managing digital distractions requires unified focus timing, habit tracking, and enforceable usage boundaries without noisy gimmicks.",
      objective:
        "Deliver a privacy-first focus, habit, and usage-blocking workspace combining timestamp-anchored study timers, analytics insights, configurable blocking rules, and a calm interactive environment.",
      solution:
        "Built with a React frontend, Node.js REST APIs, and PostgreSQL schemas powering timestamp-recovered Pomodoro/Stopwatch sessions, FlowTunes ambience presets, Tasks & Plan queues, Habit grids, Digital Wellbeing rules, and the isometric Ember Sanctuary.",
      pendingNote:
        "Real UI screenshots are included in the showcase below. Repository URL and live deployment link can be added in src/data/projects.ts when ready.",
    },
    gallery: [
      {
        id: "ember-frame-dashboard",
        src: "/images/projects/ember-dashboard.jpg",
        fallbackSrc: "/images/placeholder.webp",
        alt: "Ember Dashboard showing the interactive isometric Ember Sanctuary and focus progress cards",
        caption:
          "Dashboard & Ember Sanctuary: Interactive Amber House World (Study Desk, Planning Atelier, Living Hearth, Rest Haven), XP companion, and daily focus progress.",
        isPlaceholder: false,
      },
      {
        id: "ember-frame-landing",
        src: "/images/projects/ember-landing.jpg",
        fallbackSrc: "/images/placeholder.webp",
        alt: "Ember landing page showcasing Focus Engine, Sanctuary World, Habit Grids, and Digital Wellbeing",
        caption:
          "Landing & Product Overview: Focus Engine, Sanctuary World, Habit Grids, Digital Wellbeing, and database-connected workspace preview.",
        isPlaceholder: false,
      },
      {
        id: "ember-frame-timer",
        src: "/images/projects/ember-focus-timer.jpg",
        fallbackSrc: "/images/placeholder.webp",
        alt: "Ember Focus Timer with Pomodoro, Custom, Break, and Stopwatch modes plus FlowTunes Soundspace",
        caption:
          "Focus Timer Engine: Timestamp-anchored sessions that recover cleanly across refreshes, linked tasks, FlowTunes ambience presets, and session notes.",
        isPlaceholder: false,
      },
    ],
  },
  {
    id: "linkedin-post-automator",
    slug: "linkedin-post-automator",
    index: "04",
    title: "LinkedIn Post Automator",
    category: "AI Automation",
    description:
      "AI-powered Python automation tool that drafts, validates, and schedules LinkedIn posts via the Gemini API and LinkedIn API, with OAuth 2.0 authentication, structured request validation, rate-limit backoff, and error handling.",
    tools: ["Python", "Gemini API", "LinkedIn API"],
    image: "/images/projects/linkedin-automator-studio.jpg",
    fallbackImage: "/images/placeholder.webp",
    alt: "LinkedIn Post Automator UI mockup showing AI Draft Generator and Live LinkedIn Post Preview",
    isPlaceholderImage: false,
    highlightBadge: "UI Mockups",
    overview: {
      motivation:
        "Drafting, formatting, and scheduling consistent technical LinkedIn updates manually involves repetitive prompt iteration, token management, and error-prone API publishing steps.",
      objective:
        "Automate AI-assisted LinkedIn post generation and scheduled publishing reliably through third-party APIs with deterministic request handling.",
      solution:
        "Built in Python integrating the Gemini API for draft generation and the LinkedIn API for OAuth-authenticated publishing, structured payload validation, retry/backoff handling, and execution logging.",
      pendingNote:
        "Note: The images below are UI mockups created to illustrate the Python, Gemini API, and LinkedIn API workflow. Repository URL and live capture screenshots can be linked in src/data/projects.ts when ready.",
    },
    gallery: [
      {
        id: "linkedin-frame-studio",
        src: "/images/projects/linkedin-automator-studio.jpg",
        fallbackSrc: "/images/placeholder.webp",
        alt: "UI mockup of LinkedIn Post Automator Post Composer with Gemini API generator and LinkedIn post preview",
        caption:
          "UI Mockup — Post Composer: Prompt input, tone/length configuration powered by Gemini API alongside a live LinkedIn post preview and schedule picker.",
        isPlaceholder: false,
      },
      {
        id: "linkedin-frame-queue",
        src: "/images/projects/linkedin-automator-queue.jpg",
        fallbackSrc: "/images/placeholder.webp",
        alt: "UI mockup of LinkedIn Post Automator Publishing Queue with OAuth validation and status pills",
        caption:
          "UI Mockup — Publishing Queue: Scheduled post roster tracking OAuth validation, payload checks, timestamps, and HTTP 201 Created publishing statuses.",
        isPlaceholder: false,
      },
      {
        id: "linkedin-frame-api-monitor",
        src: "/images/projects/linkedin-automator-api-monitor.jpg",
        fallbackSrc: "/images/placeholder.webp",
        alt: "UI mockup of LinkedIn Post Automator API Request Pipeline and Error Handling Monitor",
        caption:
          "UI Mockup — API Pipeline & Auth Monitor: Four-stage request pipeline (Gemini draft, schema check, OAuth token, ugcPosts publish), rate-limit guard, and execution logs.",
        isPlaceholder: false,
      },
    ],
  },
  {
    id: "esp32-cam-image-capture-system",
    slug: "esp32-cam-image-capture-system",
    index: "05",
    title: "ESP32-CAM Image Capture System",
    category: "Embedded & IoT",
    description:
      "IoT system for real-time video streaming and image capture over Wi-Fi. Placed third at a college IoT exhibition.",
    tools: ["C/C++", "ESP32-CAM", "IoT"],
    image: "/images/projects/esp32-cam-placeholder.svg",
    fallbackImage: "/images/placeholder.webp",
    alt: "ESP32-CAM Image Capture System placeholder visual — hardware setup photo pending",
    isPlaceholderImage: true,
    highlightBadge: "3rd Place · IoT Exhibition",
    overview: {
      motivation:
        "Embedded camera nodes require lightweight wireless streaming and on-demand image capture without external desktop capture hardware.",
      objective:
        "Build a reliable ESP32-CAM IoT system capable of real-time Wi-Fi video streaming and image capture.",
      solution:
        "Implemented embedded C/C++ firmware for the ESP32-CAM module handling camera capture and Wi-Fi streaming; the system placed third at a college IoT exhibition.",
      pendingNote:
        "Hardware prototype photographs, circuit details, and repository URL are pending manual addition. Placeholder visuals are shown below.",
    },
    gallery: [
      {
        id: "esp32-frame-1",
        src: "/images/projects/esp32-cam-placeholder.svg",
        fallbackSrc: "/images/placeholder.webp",
        alt: "ESP32-CAM Image Capture System placeholder frame",
        caption:
          "Placeholder visual: replace with actual ESP32-CAM hardware setup photograph.",
        isPlaceholder: true,
      },
      {
        id: "esp32-frame-2",
        src: "/images/projects/gallery-placeholder.svg",
        fallbackSrc: "/images/placeholder.webp",
        alt: "ESP32-CAM secondary gallery placeholder",
        caption:
          "Placeholder slot: add Wi-Fi streaming / capture output capture when available.",
        isPlaceholder: true,
      },
    ],
  },
];

export function getProjectBySlug(slug: string | undefined): ProjectItem | undefined {
  if (!slug) return undefined;
  return projects.find((project) => project.slug === slug);
}
