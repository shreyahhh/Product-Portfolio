/**
 * The animated visual beside each project's story. Pure string templates, so
 * they can be tested without a browser. Elements marked `data-b="n"` appear
 * from story beat n onward (see viz-animate.js).
 */

const auth = () => `
  <div class="bubble" data-b="0">How long until I can launch? What will block me?</div>
  <div class="fric" data-b="1">${[
    ["GitHub", "no gate", 12],
    ["Notion", "review queue", 45],
    ["Spotify", "user quota", 72],
    ["Google", "verification wall", 100],
  ]
    .map(
      ([name, note, width]) =>
        `<div class="fric-row"><span>${name}</span><div class="fric-bar"><i data-w="${width}"></i></div><em>${note}</em></div>`,
    )
    .join("")}</div>
  <div class="ev" data-b="2"><span class="t">TESTED</span><span class="d">DOCUMENTED</span><span class="r">REPORTED</span><span class="u">UNCERTAIN</span></div>
  <div class="live-badge" data-b="3"><i></i>LIVE · /llms.txt for other agents</div>`;

const journey = () => {
  const nodes = ["Install", "Info", "Theme", "Content", "Publish", "Share", "Upgrade"];
  return `
  <div class="j-track" data-b="0">${nodes
    .map(
      (n, i) =>
        `<div class="j-node${[4, 5, 6].includes(i) ? " drop" : ""}"><b>${i + 1}</b>${n}</div>`,
    )
    .join("")}</div>
  <div class="j-chips fear" data-b="1"><span>mobile-first</span><span>UPI-first</span><span>fear of going public</span><span>no content ready</span></div>
  <div class="j-chips fix" data-b="2"><span>Instant preview</span><span>3 to 5 question onboarding</span><span>Completion score</span><span>Festival kit</span><span>ROI-first upgrade</span></div>
  <div class="j-kpis" data-b="3"><div><b>+10%</b>free to paid<br>target</div><div><b>80%+</b>setup score<br>target</div><div><b>Lower</b>30 to 90 day churn<br>target</div></div>`;
};

const energy = () => `
  <svg viewBox="0 0 400 210" aria-hidden="true">
    <line class="grid" x1="20" y1="170" x2="385" y2="170"/>
    <text x="30" y="190">6AM</text><text x="165" y="190">NOON</text><text x="262" y="190">6PM</text><text x="345" y="190">10PM</text>
    <g data-b="0"><rect x="250" y="40" width="95" height="130" fill="var(--accent)" fill-opacity=".12"/>
      <path class="draw s-ink" d="M20 130 H110 V112 H250 V60 H345 V112 H385" stroke-width="2"/>
      <text class="t-acc" x="256" y="92">PEAK +40%</text></g>
    <g data-b="1"><path d="M40 170 C90 170 115 72 175 72 C235 72 260 170 310 170 Z" fill="rgba(201,130,0,.16)"/>
      <path class="draw s-amb" d="M40 170 C90 170 115 72 175 72 C235 72 260 170 310 170" stroke-width="2"/>
      <text class="t-amb" x="128" y="128">SOLAR, UNUSED</text></g>
    <g data-b="2"><path class="draw s-acc" d="M300 56 C282 6 214 6 190 56" stroke-width="2"/>
      <polygon class="f-acc" points="190,64 182,51 197,52"/><text class="t-acc" x="140" y="22">SHIFT THE LOAD</text></g>
  </svg>
  <div class="badge" data-b="3">up to 25% lower cost, projected</div>`;

const zoning = () => `
  <svg viewBox="0 0 400 210" aria-hidden="true">
    <g data-b="0"><path class="draw s-ink" d="M40 160 L120 40 L250 70 L270 170 Z" stroke-width="1.5"/>
      <path class="draw s-acc" d="M270 170 L40 160" stroke-width="4"/>
      <text class="t-acc" x="140" y="190">ROAD EDGE</text><text x="150" y="108">PLOT</text></g>
    <g data-b="1"><path d="M72 148 L128 66 L232 90 L246 152 Z" fill="var(--accent)" fill-opacity=".12" class="s-acc" stroke-width="1.5" stroke-dasharray="4 4"/>
      <text class="t-acc" x="96" y="124">BUILDABLE ENVELOPE</text>
      <text x="292" y="30">RULES, EACH CITED</text><text x="292" y="48">FAR</text><text x="292" y="64">SETBACKS</text><text x="292" y="80">ROAD HEIGHT</text></g>
    <g data-b="2"><g class="f-acc" fill-opacity=".5" stroke="var(--accent)" stroke-width="1">
      <rect x="296" y="118" width="22" height="72"/><rect x="328" y="164" width="30" height="26"/><rect x="334" y="120" width="16" height="44"/>
      <rect x="368" y="130" width="10" height="60"/><rect x="378" y="164" width="16" height="26"/></g>
      <text x="302" y="204">A</text><text x="338" y="204">B</text><text x="376" y="204">C</text></g>
  </svg>
  <div class="checks" data-b="3"><span>✓ SETBACKS</span><span>✓ FAR</span><span>✓ HEIGHT</span><span>✓ PARKING</span></div>`;

const journal = () => `
  <div data-b="0"><div class="skel-cap">Dear diary, today felt…</div><div class="skel"><i></i><i></i><i></i></div></div>
  <svg viewBox="0 0 400 90" data-b="1" aria-hidden="true"><path class="draw s-acc" d="M10 60 C40 8 60 8 90 50 S140 92 170 50 S230 6 260 44 S330 86 390 24" stroke-width="2.5"/><text x="10" y="86">MOOD OVER TIME</text></svg>
  <div class="tagrow" data-b="2"><span>Private by design</span><span>Grounded chat</span><span>Entry history</span></div>
  <div class="tagrow" data-b="3"><span>calm</span><span>hopeful</span><span>tired</span><span class="x">Export JSON · TXT · CSV</span></div>`;

/** Visual template by `project.viz`. */
export const VIZ = { auth, journey, energy, zoning, journal };

/** Small caption under each visual, by `project.viz`. */
export const VIZ_CAP = {
  auth: "Illustrative",
  journey: "User journey",
  energy: "Illustrative",
  zoning: "Simplified",
  journal: "Illustrative",
};
