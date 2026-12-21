/* ============================================================
   CASE STUDY DETAILS, one block per project slug.
   overview : the short version, shown right under the hero image
   numbers  : big figures. Use n (counts up) with suffix, or t for plain text
   shots    : real screens from the live product (files in assets/shots)
   decisions: tag is one of Built, Held back, Learned, Risk, Caveat
   ============================================================ */
export const cases = {
  authpilot: {
    overview:
      "Setting up OAuth for an AI agent is rarely hard. It is unpredictable. I built AuthPilot to answer the question developers actually ask, which is how long until I can launch and what will block me, and to show the evidence behind every answer.",
    numbers: [
      { n: 4, label: "Providers picked to contrast" },
      { n: 22, label: "Findings in the self-check" },
      { n: 13, label: "Findings the agent got right" },
      { n: 0, label: "Claims marked TESTED, and the page says so" },
    ],
    shots: [
      {
        img: "authpilot.jpg",
        title: "The library",
        text: "Four providers chosen to contrast: GitHub is self-serve, Notion needs a light review, Spotify and Google sit behind heavy review. A side panel counts verified guides and the evidence behind them.",
      },
      {
        img: "authpilot-guide.jpg",
        title: "Verdict first",
        text: "The Google guide opens with the answer: about 20 minutes to a first test connection, weeks to months to reach production with sensitive scopes. Each claim carries an evidence label and a source link.",
      },
      {
        img: "authpilot-evidence.jpg",
        title: "The honest self-check",
        text: "I ran the live agent on all four library apps and compared it claim by claim with my hand-researched guides: 13 right, 5 wrong, 4 missed. The page lists the misses and what I changed because of them.",
      },
    ],
    decisions: [
      {
        tag: "Built",
        text: "Verdict before steps. The first thing a developer reads is how long until launch and what will block them.",
      },
      {
        tag: "Built",
        text: "Four evidence labels, TESTED, DOCUMENTED, REPORTED and UNCERTAIN, each with a source and a last-checked date.",
      },
      {
        tag: "Held back",
        text: "I did not claim hands-on testing I had not done. The library shows zero TESTED claims, and says it plainly.",
      },
      {
        tag: "Learned",
        text: "The self-check caught the pipeline's own mistakes. Fixing the difficulty tier exposed a wrong-source problem next, so I added a relevance check on every source.",
      },
    ],
  },

  "websites-co-in": {
    overview:
      "A growth teardown of a website builder for small businesses. I mapped the journey from install to upgrade, found where owners quietly leave, and tied every fix to one KPI. Everything on this page is a proposal. The numbers are targets, not results.",
    numbers: [
      { n: 7, label: "Journey stages mapped" },
      { n: 3, label: "Places users vanish" },
      { n: 10, suffix: "%", label: "Free to paid lift (target)" },
      { n: 80, suffix: "%+", label: "Past the setup score (target)" },
    ],
    board: [
      { stage: "Install", note: "Owner downloads the app", fix: "Instant preview before sign-up" },
      { stage: "Info", note: "Business details", fix: "3 to 5 question conversational onboarding" },
      { stage: "Theme", note: "Pick a look", fix: "No change proposed" },
      {
        stage: "Content",
        note: "Add pages and products",
        fix: "Site Completion Score and weekly nudges",
      },
      {
        stage: "Publish",
        note: "Go live",
        drop: "Fear of going public before ready",
        fix: "Show the preview early so going public feels safe",
      },
      {
        stage: "Share",
        note: "Get first visitors",
        drop: "Live site, no visitors",
        fix: "Festival campaigns that give a reason to return",
      },
      {
        stage: "Upgrade",
        note: "Move to paid",
        drop: "Hesitation at payment",
        fix: "Upgrade prompts that show ROI first",
      },
    ],
    decisions: [
      {
        tag: "Built",
        text: "An instant preview before sign-up, so the first moment is value, not a form.",
      },
      {
        tag: "Built",
        text: "Upgrade prompts that lead with return on investment, because these owners are mobile-first and UPI-first.",
      },
      {
        tag: "Held back",
        text: "No new feature list. The insight was fear and timing, not missing features.",
      },
      {
        tag: "Caveat",
        text: "All figures are targets I set against KPIs. I am not claiming results for a product I did not run.",
      },
    ],
  },

  ecosync: {
    overview:
      "Meet Rajesh. He has solar panels and still pays a peak-hour premium. EcoSync is a household energy planner built with a team of three for the Luminous hackathon. It shifts usage into cheap tariff hours and puts spare solar to work. It placed in the Top 10.",
    numbers: [
      { n: 40, suffix: "%", label: "Up to this much higher bills at peak tariff" },
      { n: 65, suffix: "%", label: "Of consumers lack real-time pricing data" },
      { n: 25, suffix: "%", label: "Projected cost cut, at best" },
      { t: "Top 10", label: "Finish at the Luminous hackathon" },
    ],
    shots: [
      {
        img: "ecosync.jpg",
        title: "The promise",
        text: "Solar optimisation, energy storage, sustainability tracking and community power, framed around one idea: the pain is not generating energy, it is timing it.",
      },
      {
        img: "ecosync-dashboard.jpg",
        title: "One screen for timing",
        text: "Usage, solar production and battery at a glance, with an energy flow chart that shows solar overshooting demand around midday.",
      },
      {
        img: "ecosync-scheduler.jpg",
        title: "Let the app do the timing",
        text: "A smart scheduler queues the EV charger, dishwasher and washing machine into cheap windows, with peak-price alerts and a sustainability score.",
      },
    ],
    decisions: [
      {
        tag: "Built",
        text: "Appliance scheduling into low-tariff windows, solar and battery management for peak hours, and tariff forecasting.",
      },
      { tag: "Built", text: "Community power sharing, so spare solar has somewhere to go." },
      {
        tag: "Risk",
        text: "Our own SWOT named user adoption and data quality as the real risks, not the technology.",
      },
      {
        tag: "Caveat",
        text: "The dashboard runs on prototype data, and the savings figures are projections from our research, not measured results.",
      },
    ],
  },

  zoning: {
    overview:
      "Before buying a plot, a developer needs to know how much they can legally build. This tool answers it live. Draw a plot, mark which edges face which road, pick a building type, and get the buildable envelope, a plain-language checklist and three concept designs.",
    numbers: [
      { n: 3, label: "Massing designs compared" },
      { n: 6, label: "Required checks, each with a pass or fail" },
      { n: 20, suffix: " m", label: "Height limit applied on the demo plot" },
      { n: 20, suffix: "%", label: "Cap on combined FAR bonuses" },
    ],
    shots: [
      {
        img: "zoning.jpg",
        title: "Draw, then ask",
        text: "Set the road for each edge and the building type. The answer arrives in plain words: a 6-floor condo, up to 19.2 m tall, about 7,560 sqm of floor space, and every required check passing.",
      },
      {
        img: "zoning-designs.jpg",
        title: "Three designs, side by side",
        text: "A full-footprint tower, a podium with a recessed tower, and a courtyard block, compared on floor area, floors and height. Optional bonuses are off by default.",
      },
      {
        img: "zoning-satellite.jpg",
        title: "Check it against the real site",
        text: "Switch to satellite and the chosen design recomputes live. In the courtyard design, the open court counts toward open space, and the checklist updates with it.",
      },
    ],
    decisions: [
      {
        tag: "Built",
        text: "Every rule cites its exact clause, and anything that was my judgment is labelled as judgment, not law.",
      },
      {
        tag: "Held back",
        text: "I retired a flashy sloped-roof mesh that kept breaking and shipped stepped bands that were correct.",
      },
      {
        tag: "Learned",
        text: "Checking against the city's own zoning service caught a wrong assumption before it shipped.",
      },
      {
        tag: "Caveat",
        text: "The default site is placed from a satellite screenshot, not a surveyed parcel, and the tool says so on screen.",
      },
    ],
  },

  emote: {
    overview:
      "Journaling is easy to start and hard to learn from. Emote reads for mood and theme as you save an entry, then helps you look back across weeks. It only works if people trust it, so privacy is built into the data layer, not added later.",
    numbers: [
      { n: 3, label: "Steps: write, save, look back" },
      { n: 30, label: "Days of your own words the chat uses" },
      { n: 3, label: "Export formats: JSON, TXT, CSV" },
      { n: 0, label: "Mood pickers. Your words only." },
    ],
    shots: [
      {
        img: "emote.jpg",
        title: "A quiet front door",
        text: '"Journal with AI insight." No mood picker, no performance, just your words. The tone of the page sets the promise of the product.',
      },
      {
        img: "emote-trust.jpg",
        title: "The trust part",
        text: "Your words stay yours: export any time, entries are not a public feed, and chat answers only from roughly your last 30 days of writing.",
      },
      {
        img: "emote-how.jpg",
        title: "Three small steps",
        text: "Write freely, let Emote read for mood, emotions and themes on save, then look back and ask your own journal what it remembers.",
      },
    ],
    decisions: [
      {
        tag: "Built",
        text: "Row-level security so entries stay private, with version history coming from database triggers, not interface tricks.",
      },
      {
        tag: "Built",
        text: "A chat grounded strictly in the user's own recent entries, not a vast generic internet.",
      },
      {
        tag: "Held back",
        text: "No mood picker. I chose to read mood from the writing, so there is nothing to perform.",
      },
      {
        tag: "Caveat",
        text: "Goals are UI only right now. Persisting them is next, and I say so rather than hide it.",
      },
    ],
  },
};
