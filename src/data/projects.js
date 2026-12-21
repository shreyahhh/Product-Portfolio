/**
 * The best product work. Each entry has the four story beats (problem, insight,
 * bet, outcome). The long-form case study for the same slug lives in cases.js.
 */
export const projects = [
  {
    slug: "authpilot",
    viz: "auth",
    year: "2026",
    hue: 252,
    img: "authpilot.jpg",
    poster: "",
    kind: "0 → 1 · AI agent product",
    tags: ["AI agents", "Developer experience", "Trust"],
    title: "AuthPilot",
    tagline: "Verdict-first OAuth setup guides, written by a live agent that shows its evidence.",
    meta: {
      Role: "Product + build (solo)",
      Context: "Composio APM take-home",
      Stack: "TypeScript, Neon, Groq, Tavily",
    },
    links: [
      { label: "Live app", href: "https://oauth-guides-omega.vercel.app" },
      { label: "Repo", href: "https://github.com/shreyahhh/composio-oauth-guides" },
    ],
    beats: [
      {
        label: "The problem",
        text: "A developer building an AI agent doesn't want a lesson on OAuth. They want to know how long until they can launch, and what will block them.",
      },
      {
        label: "The insight",
        text: "Friction is not one thing. Some providers have no gate, some a review queue, some a hard user quota, some a verification and security wall. A generic checklist hides the part that decides the launch date.",
      },
      {
        label: "The bet",
        text: "Lead every guide with a verdict, not a tutorial. Label each claim TESTED, DOCUMENTED, REPORTED or UNCERTAIN, with a source and a last-checked date. Say plainly what was researched and not hands-on tested.",
      },
      {
        label: "The outcome",
        text: "A live library of four providers chosen to contrast, plus an agent pipeline that researches and drafts a new guide for any app in real time. It even ships an /llms.txt so other agents can read it.",
        metrics: ["4 providers, 4 kinds of friction", "4 evidence labels", "Live agent pipeline"],
      },
    ],
  },
  {
    slug: "websites-co-in",
    viz: "journey",
    year: "2025",
    hue: 18,
    img: "",
    poster: "15:00",
    kind: "Case study · Growth and onboarding",
    tags: ["Activation", "Conversion", "Mobile-first"],
    title: "Websites.co.in in 15 minutes",
    tagline:
      "Where small-business owners disappear between sign-up and paying, and how to bring them back.",
    meta: {
      Role: "Product analyst (case study)",
      Focus: "Activation and conversion",
      Tools: "Journey maps, Figma",
    },
    links: [
      {
        label: "All my case studies",
        href: "https://github.com/shreyahhh/Some-Case-Studies-For-Product-Management-Role",
      },
    ],
    beats: [
      {
        label: "The problem",
        text: "I mapped the journey from install to upgrade: seven stages and three places where users quietly vanish. Before publishing, at payment, and after the site goes live to no visitors.",
      },
      {
        label: "The insight",
        text: "Micro-business owners are mobile-first, UPI-first, and afraid of going public before they are ready. The fix isn't more features. It's removing fear and showing value earlier.",
      },
      {
        label: "The bet",
        text: "An instant preview before sign-up, a 3 to 5 question conversational onboarding, a Site Completion Score with weekly nudges, festival campaigns that give people a reason to return, and upgrade prompts that show ROI first.",
      },
      {
        label: "The outcome",
        text: "Every idea is tied to a KPI. These are targets, not results: a 10% free-to-paid lift, most users past the setup-score threshold, and lower 30 to 90 day churn.",
        metrics: [
          "+10% free to paid (target)",
          "80%+ setup score (target)",
          "Quick wins ship in days",
        ],
      },
    ],
  },
  {
    slug: "ecosync",
    viz: "energy",
    year: "2024",
    hue: 150,
    img: "ecosync.jpg",
    poster: "",
    kind: "Hackathon · Climate tech",
    tags: ["Climate tech", "Pricing", "Forecasting"],
    title: "EcoSync",
    tagline:
      "A household energy planner that shifts usage to cheap tariff hours and puts solar to work.",
    meta: {
      Role: "Product + build (team of 3)",
      Event: "Luminous, Top 10",
      Focus: "Time-of-use tariffs",
    },
    links: [
      { label: "Live demo", href: "https://venerable-belekoy-5b5dd9.netlify.app/" },
      { label: "Repo", href: "https://github.com/shreyahhh/Ecosync-Luminous-Top-10-Project" },
    ],
    beats: [
      {
        label: "The problem",
        text: "Meet Rajesh. He installed solar panels, yet peak-hour tariffs still push his bill up to 40% higher, and his spare daytime solar goes unused because he can't see real-time prices or production.",
      },
      {
        label: "The insight",
        text: "The pain isn't generating energy. It's timing it. In our research, 25 to 30% of generated solar is underused, and 65% of consumers lack real-time pricing data.",
      },
      {
        label: "The bet",
        text: "Smart scheduling of appliances into low-tariff windows, solar and battery management for peak hours, tariff forecasting, and community power sharing. Our SWOT named user adoption and data quality as the real risks.",
      },
      {
        label: "The outcome",
        text: "A concept projected to cut energy costs by up to 25% and carbon emissions by 20%, and a place in the Luminous Top 10.",
        metrics: ["Up to 25% projected savings", "20% projected carbon cut", "Luminous Top 10"],
      },
    ],
  },
  {
    slug: "zoning",
    viz: "zoning",
    year: "2026",
    hue: 215,
    img: "zoning.jpg",
    poster: "",
    kind: "Take-home · Geospatial product",
    tags: ["Geospatial", "Rules engine", "3D"],
    title: "What can I build here?",
    tagline:
      "A live Bangkok zoning tool. Draw a plot, get the legal buildable envelope and three concept designs.",
    meta: {
      Role: "Product + engineering",
      Context: "General Machines assignment",
      Stack: "React, MapLibre, Terra Draw",
    },
    links: [
      { label: "Live tool", href: "https://generalmachine-thailand.vercel.app" },
      { label: "Repo", href: "https://github.com/shreyahhh/GeneralMachineAI" },
    ],
    beats: [
      {
        label: "The problem",
        text: "Before buying a plot, a developer needs to know how much they can legally build. The answer hides in zoning law, road widths and setbacks, and it changes with every edge of the plot.",
      },
      {
        label: "The insight",
        text: "Rules only earn trust when you can see where they come from. Every rule needed a citation to its exact clause, and anything that was my judgment had to be labeled as judgment, not law.",
      },
      {
        label: "The bet",
        text: "Make it live. Draw the plot, say which edges face which road, pick a building type, and watch the envelope and three massing strategies recompute with pass and fail checklists. I also retired a flashy sloped-roof mesh that kept breaking, and shipped stepped bands that were correct.",
      },
      {
        label: "The outcome",
        text: "A deployed tool with tested rule and geometry engines, plus a check against the city's own zoning service that caught a wrong assumption before it shipped.",
        metrics: ["3 massing designs", "Every rule cited", "Live on Vercel"],
      },
    ],
  },
  {
    slug: "emote",
    viz: "journal",
    year: "2026",
    hue: 340,
    img: "emote.jpg",
    poster: "",
    kind: "Consumer AI · Wellness",
    tags: ["Consumer AI", "Privacy", "Retention"],
    title: "Emote",
    tagline:
      "An AI journaling companion that turns daily entries into patterns you can actually see.",
    meta: { Role: "Product + full stack", Status: "In progress", Stack: "React, Supabase, Gemini" },
    links: [
      { label: "Live app", href: "https://emote-ai-journal.vercel.app" },
      { label: "Repo", href: "https://github.com/shreyahhh/EmoteAI_Journal" },
    ],
    beats: [
      {
        label: "The problem",
        text: "Journaling is easy to start and hard to learn from. People write, then never see what their writing says about their moods, triggers and habits.",
      },
      {
        label: "The insight",
        text: "People only open up if the space feels private, and only come back if reflection feels rewarding. Trust and insight both had to be designed in from day one.",
      },
      {
        label: "The bet",
        text: "Row-level security so entries stay private, every entry analysed for emotion and theme, chat answers grounded strictly in the user's own words, and a dashboard for mood over time. Version history comes from database triggers, not UI tricks.",
      },
      {
        label: "The outcome",
        text: "A working product with auth, a mood timeline, weekly AI summaries and data export. Goals are still UI only, and I say so. Persisting them is next.",
        metrics: ["Private by design", "Export JSON, TXT, CSV", "Still being built"],
      },
    ],
  },
];

/** Slugs shown on the home page, in display order. */
export const featuredSlugs = ["authpilot", "emote", "zoning"];
