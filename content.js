/* ============================================================
   ALL YOUR CONTENT LIVES HERE. Edit this file, not the pages.
   Everything comes from your GitHub repos and case-study PDFs.
   Anything in [square brackets] still needs your own story and
   shows up dimmed on the site.
   ============================================================ */
window.CONTENT = {
  name: "Shreya",
  role: "Product Manager",
  email: "shreyyaaa369@gmail.com",
  location: "India",

  hero: {
    lines: ["Turning messy", "user problems into", "<em>products people use.</em>"],
    sub: "Shreya, product manager. AI products, 0 → 1, growth.",
    hint: "Move to cluster the noise. Click to find the insight.",
  },

  stats: [
    { n: 3, suffix: "+", label: "Years building" },
    { n: 250, suffix: "k+", label: "Users reached" },
    { n: 2, suffix: "", label: "Publications" },
    { n: 8.68, suffix: "", label: "CGPA", dec: 2 },
  ],

  marquee: [
    "User research", "PRDs", "Roadmapping", "Prioritisation", "Journey mapping", "Activation and retention",
    "KPI trees", "AI agents", "SQL and analytics", "A/B testing", "Figma", "Stakeholder alignment",
  ],

  manifesto:
    "I started out writing code, then fell for the question that comes before it: should we even build this? I've shipped for 250,000+ users, led design, and published research in Springer and Elsevier. Now I point all of it at one job. Finding the problem worth solving, and getting the right thing in front of the right people.",

  /* ---------- PROJECTS: the best product work ---------- */
  projects: [
    {
      slug: "authpilot", viz: "auth", year: "2026", hue: 252,
      img: "assets/shots/authpilot.jpg", poster: "",
      kind: "0 → 1 · AI agent product", tags: ["AI agents", "Developer experience", "Trust"],
      title: "AuthPilot",
      tagline: "Verdict-first OAuth setup guides, written by a live agent that shows its evidence.",
      meta: { Role: "Product + build (solo)", Context: "Composio APM take-home", Stack: "TypeScript, Neon, Groq, Tavily" },
      links: [
        { label: "Live app", href: "https://oauth-guides-omega.vercel.app" },
        { label: "Repo", href: "https://github.com/shreyahhh/composio-oauth-guides" },
      ],
      beats: [
        { label: "The problem", text: "A developer building an AI agent doesn't want a lesson on OAuth. They want to know how long until they can launch, and what will block them." },
        { label: "The insight", text: "Friction is not one thing. Some providers have no gate, some a review queue, some a hard user quota, some a verification and security wall. A generic checklist hides the part that decides the launch date." },
        { label: "The bet", text: "Lead every guide with a verdict, not a tutorial. Label each claim TESTED, DOCUMENTED, REPORTED or UNCERTAIN, with a source and a last-checked date. Say plainly what was researched and not hands-on tested." },
        { label: "The outcome", text: "A live library of four providers chosen to contrast, plus an agent pipeline that researches and drafts a new guide for any app in real time. It even ships an /llms.txt so other agents can read it.", metrics: ["4 providers, 4 kinds of friction", "4 evidence labels", "Live agent pipeline"] },
      ],
    },
    {
      slug: "websites-co-in", viz: "journey", year: "2025", hue: 18,
      img: "", poster: "15:00",
      kind: "Case study · Growth and onboarding", tags: ["Activation", "Conversion", "Mobile-first"],
      title: "Websites.co.in in 15 minutes",
      tagline: "Where small-business owners disappear between sign-up and paying, and how to bring them back.",
      meta: { Role: "Product analyst (case study)", Focus: "Activation and conversion", Tools: "Journey maps, Figma" },
      links: [{ label: "All my case studies", href: "https://github.com/shreyahhh/Some-Case-Studies-For-Product-Management-Role" }],
      beats: [
        { label: "The problem", text: "I mapped the journey from install to upgrade: seven stages and three places where users quietly vanish. Before publishing, at payment, and after the site goes live to no visitors." },
        { label: "The insight", text: "Micro-business owners are mobile-first, UPI-first, and afraid of going public before they are ready. The fix isn't more features. It's removing fear and showing value earlier." },
        { label: "The bet", text: "An instant preview before sign-up, a 3 to 5 question conversational onboarding, a Site Completion Score with weekly nudges, festival campaigns that give people a reason to return, and upgrade prompts that show ROI first." },
        { label: "The outcome", text: "Every idea is tied to a KPI. These are targets, not results: a 10% free-to-paid lift, most users past the setup-score threshold, and lower 30 to 90 day churn.", metrics: ["+10% free to paid (target)", "80%+ setup score (target)", "Quick wins ship in days"] },
      ],
    },
    {
      slug: "ecosync", viz: "energy", year: "2024", hue: 150,
      img: "assets/shots/ecosync.jpg", poster: "",
      kind: "Hackathon · Climate tech", tags: ["Climate tech", "Pricing", "Forecasting"],
      title: "EcoSync",
      tagline: "A household energy planner that shifts usage to cheap tariff hours and puts solar to work.",
      meta: { Role: "Product + build (team of 3)", Event: "Luminous, Top 10", Focus: "Time-of-use tariffs" },
      links: [
        { label: "Live demo", href: "https://venerable-belekoy-5b5dd9.netlify.app/" },
        { label: "Repo", href: "https://github.com/shreyahhh/Ecosync-Luminous-Top-10-Project" },
      ],
      beats: [
        { label: "The problem", text: "Meet Rajesh. He installed solar panels, yet peak-hour tariffs still push his bill up to 40% higher, and his spare daytime solar goes unused because he can't see real-time prices or production." },
        { label: "The insight", text: "The pain isn't generating energy. It's timing it. In our research, 25 to 30% of generated solar is underused, and 65% of consumers lack real-time pricing data." },
        { label: "The bet", text: "Smart scheduling of appliances into low-tariff windows, solar and battery management for peak hours, tariff forecasting, and community power sharing. Our SWOT named user adoption and data quality as the real risks." },
        { label: "The outcome", text: "A concept projected to cut energy costs by up to 25% and carbon emissions by 20%, and a place in the Luminous Top 10.", metrics: ["Up to 25% projected savings", "20% projected carbon cut", "Luminous Top 10"] },
      ],
    },
    {
      slug: "zoning", viz: "zoning", year: "2026", hue: 215,
      img: "assets/shots/zoning.jpg", poster: "",
      kind: "Take-home · Geospatial product", tags: ["Geospatial", "Rules engine", "3D"],
      title: "What can I build here?",
      tagline: "A live Bangkok zoning tool. Draw a plot, get the legal buildable envelope and three concept designs.",
      meta: { Role: "Product + engineering", Context: "General Machines assignment", Stack: "React, MapLibre, Terra Draw" },
      links: [
        { label: "Live tool", href: "https://generalmachine-thailand.vercel.app" },
        { label: "Repo", href: "https://github.com/shreyahhh/GeneralMachineAI" },
      ],
      beats: [
        { label: "The problem", text: "Before buying a plot, a developer needs to know how much they can legally build. The answer hides in zoning law, road widths and setbacks, and it changes with every edge of the plot." },
        { label: "The insight", text: "Rules only earn trust when you can see where they come from. Every rule needed a citation to its exact clause, and anything that was my judgment had to be labeled as judgment, not law." },
        { label: "The bet", text: "Make it live. Draw the plot, say which edges face which road, pick a building type, and watch the envelope and three massing strategies recompute with pass and fail checklists. I also retired a flashy sloped-roof mesh that kept breaking, and shipped stepped bands that were correct." },
        { label: "The outcome", text: "A deployed tool with tested rule and geometry engines, plus a check against the city's own zoning service that caught a wrong assumption before it shipped.", metrics: ["3 massing designs", "Every rule cited", "Live on Vercel"] },
      ],
    },
    {
      slug: "emote", viz: "journal", year: "2026", hue: 340,
      img: "assets/shots/emote.jpg", poster: "",
      kind: "Consumer AI · Wellness", tags: ["Consumer AI", "Privacy", "Retention"],
      title: "Emote",
      tagline: "An AI journaling companion that turns daily entries into patterns you can actually see.",
      meta: { Role: "Product + full stack", Status: "In progress", Stack: "React, Supabase, Gemini" },
      links: [
        { label: "Live app", href: "https://emote-ai-journal.vercel.app" },
        { label: "Repo", href: "https://github.com/shreyahhh/EmoteAI_Journal" },
      ],
      beats: [
        { label: "The problem", text: "Journaling is easy to start and hard to learn from. People write, then never see what their writing says about their moods, triggers and habits." },
        { label: "The insight", text: "People only open up if the space feels private, and only come back if reflection feels rewarding. Trust and insight both had to be designed in from day one." },
        { label: "The bet", text: "Row-level security so entries stay private, every entry analysed for emotion and theme, chat answers grounded strictly in the user's own words, and a dashboard for mood over time. Version history comes from database triggers, not UI tricks." },
        { label: "The outcome", text: "A working product with auth, a mood timeline, weekly AI summaries and data export. Goals are still UI only, and I say so. Persisting them is next.", metrics: ["Private by design", "Export JSON, TXT, CSV", "Still being built"] },
      ],
    },
  ],

  /* ---------- THE LAB: smaller builds, proposals, hackathons ---------- */
  lab: [
    { tag: "Productivity", title: "Command Center", text: "A job-search dashboard that only drafts. It never sends, posts or submits anything for you.", href: "https://github.com/shreyahhh/automatedmyself" },
    { tag: "Marketplace", title: "GigFlow", text: "A freelance marketplace whose hiring logic stays correct even when two people click at once.", href: "https://gigflow-bids-on-gigs.vercel.app" },
    { tag: "Platform", title: "Discover Architects", text: "A membership platform for architecture and interior services, with an admin dashboard and plans.", href: "https://discoverarchitects.onrender.com/" },
    { tag: "PM proposal", title: "Techno Campus Dashboard", text: "A five-phase roadmap and two features for an AI-driven university campus, written for Coding Jr.", href: "https://github.com/shreyahhh/Some-Case-Studies-For-Product-Management-Role" },
    { tag: "Hackathon", title: "WeForShe", text: "Engagement features for Myntra, built for the HackerRamp 2024 team challenge.", href: "https://github.com/shreyahhh/WeForShe" },
    { tag: "Hackathon", title: "Rights and Riddles", text: "A gamified platform that teaches children their rights. Smart India Hackathon 2023.", href: "https://github.com/shreyahhh/Rights-and-Riddles-SMART-INDIA-HACKATHON-2023" },
    { tag: "Hackathon", title: "Swasth Kheti", text: "Plant disease detection for farmers, using image recognition and a Swin Transformer. Smart India Hackathon 2024.", href: "https://github.com/shreyahhh/Swasth-Kheti" },
    { tag: "Hackathon", title: "Adobe Hackathon 2025", text: "PDF processing and persona-based analysis across whole document collections.", href: "https://github.com/shreyahhh/Adobe-Hackathon-2025" },
    { tag: "AI", title: "Pokemon Battle", text: "A real-time battle game where every caught Pokemon gets an AI-generated personality.", href: "https://github.com/shreyahhh/Pokemon-Battle" },
    { tag: "Design", title: "ADmyBRAND UI/UX", text: "A design study in modern interfaces and motion, built with Framer Motion.", href: "https://a-dmy-brand-ultimate-ui-ux-project-cw6n-q9j31q0e4.vercel.app/" },
    { tag: "Design", title: "StratSync UI", text: "A pure front-end exploration in React and TypeScript.", href: "https://strat-sync-ui-project.vercel.app" },
    { tag: "Research", title: "Multi-criteria recommenders", text: "Variational autoencoders and ordered weighted aggregation for better recommendations.", href: "https://github.com/shreyahhh/Enhancing-Multi-Criteria-Recommender-Systems" },
  ],

  /* ---------- JOURNEY ---------- */
  stories: [
    {
      org: "Research", role: "Author", dates: "Springer · Elsevier",
      title: "Turning a research question into published work",
      situation: "Recommender systems usually lean on a single rating. Real customers judge on several criteria, and some reviewers carry far more influence than a score shows.",
      action: "I worked on multi-criteria recommendation using variational autoencoders and ordered weighted aggregation, and on ranking customer influence in review networks with clustering coefficients and PageRank.",
      result: "Two publications, and a habit I carry into every product: test the idea against evidence before believing it. It is why every claim I ship has a source.",
      note: "Evidence first. Opinions second.",
    },
    {
      org: "Hackathons", role: "Builder and PM", dates: "SIH · HackerRamp · Adobe",
      title: "Shipping to a deadline, for very different users",
      situation: "Hackathons dropped me in front of unfamiliar users fast: children learning their rights, farmers spotting plant disease, shoppers on Myntra, and teams drowning in PDFs.",
      action: "Built Rights and Riddles (SIH 2023), Swasth Kheti for plant disease detection (SIH 2024), WeForShe for engagement on Myntra (HackerRamp 2024) and a persona-based PDF analysis pipeline for Adobe's 2025 hackathon.",
      result: "Scope is a product decision. A deadline teaches you the one core loop that matters, and that everything else is a no.",
      note: "Find the one loop.",
    },
    {
      org: "PM assignments", role: "Product candidate", dates: "Coding Jr · Websites.co.in · Composio · General Machines",
      title: "Practising the job before having the title",
      situation: "I didn't wait for a PM title. I took real briefs: a campus dashboard for Coding Jr, a growth teardown of Websites.co.in, and product take-homes for Composio and General Machines.",
      action: "Wrote roadmaps and proposals, mapped journeys, chose KPIs, and built working prototypes so ideas could be tested instead of just described.",
      result: "A roadmap is persuasion plus evidence, and a working prototype settles more arguments than a slide ever will.",
      note: "Show, then tell.",
    },
    {
      org: "[Company or platform]", role: "[Your role]", dates: "[Dates]",
      title: "[The story of the platform that reached 250,000+ users]",
      situation: "[Set the scene. What was the situation and what was at stake?]",
      action: "[What did YOU do? Research, trade-offs, who you had to convince.]",
      result: "[What changed. Numbers, but also how it felt for the team or users.]",
      note: "[One line you'd say about it]",
    },
  ],

  timeline: [
    { y: "2023", t: "Smart India Hackathon", d: "Rights and Riddles, a gamified platform teaching children their rights." },
    { y: "2024", t: "Smart India Hackathon", d: "Swasth Kheti, plant disease detection for farmers." },
    { y: "2024", t: "Luminous, Top 10", d: "EcoSync, a household energy planner for time-of-use tariffs." },
    { y: "2024", t: "Myntra HackerRamp", d: "WeForShe, engagement features for the Myntra platform." },
    { y: "2025", t: "Adobe Hackathon", d: "PDF processing and persona-based analysis." },
    { y: "2025", t: "PM case studies", d: "Coding Jr campus dashboard and Websites.co.in growth teardown." },
    { y: "2026", t: "Product take-homes", d: "AuthPilot for Composio and a Bangkok zoning tool for General Machines." },
    { y: "2026", t: "Graduating", d: "B.Tech in Computer Science, Bennett University, CGPA 8.68." },
  ],

  /* ---------- ABOUT ---------- */
  now: {
    building: "Intelligent full-stack AI applications, and a research paper on multimodal AI.",
    learning: "System design, advanced AI and ML, and sharper data structures and algorithms.",
    reading: "[What are you reading right now?]",
  },
  principles: [
    { n: "01", title: "Start with the person", text: "Features are guesses. People are evidence. I'd rather talk to ten users than debate for ten sprints." },
    { n: "02", title: "Show your evidence", text: "AuthPilot labels every claim TESTED, DOCUMENTED, REPORTED or UNCERTAIN. Trust comes from saying what you don't know." },
    { n: "03", title: "Ship the smallest true test", text: "A v1 isn't there to impress. It exists to find out, quickly and cheaply, whether we were right." },
    { n: "04", title: "Keep a human in the loop", text: "My Command Center only drafts. It never sends. The best AI products make the person more capable, not more bypassed." },
  ],
  fuels: [
    { n: "01", title: "Music", text: "The soundtrack to every sprint.", hue: 24 },
    { n: "02", title: "Sitcoms", text: "Comfort viewing. Also, character studies.", hue: 210 },
    { n: "03", title: "Reading", text: "Always one more chapter.", hue: 330 },
    { n: "04", title: "Journaling", text: "Where my best product ideas get untangled. Emote started here.", hue: 150 },
    { n: "05", title: "Cooking", text: "Iterating on recipes. Mostly edible.", hue: 45 },
  ],

  /* ---------- CONTACT ---------- */
  links: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/shreya-analyst/" },
    { label: "GitHub", href: "https://github.com/shreyahhh" },
    { label: "LeetCode", href: "https://leetcode.com/u/shreyahhh_/" },
  ],
};
