/** The chrome shared by every page: header, footer, menu and the theme/motion toggles. */
import { $ } from "../lib/dom.js";
import { esc, pad } from "../lib/utils.js";
import { applySpeed, html, page } from "../lib/env.js";
import { lab, links, profile, projects } from "../../data/index.js";

const NAV = [
  ["Work", "work.html", projects.length],
  ["Journey", "journey.html"],
  ["About", "about.html"],
  ["Lab", "lab.html", lab.length],
  ["Contact", "contact.html"],
];

function renderGridMarks() {
  // plus marks where the editorial grid lines cross
  const gridLines = $(".grid-lines");
  [25, 50, 75].forEach((x) =>
    [33.34, 66.67].forEach((y) =>
      gridLines.insertAdjacentHTML("beforeend", `<i class="x" style="left:${x}%;top:${y}%"></i>`),
    ),
  );
}

function renderHeader() {
  const fileName = location.pathname.split("/").pop() || "index.html";
  const activeFor = page === "project" ? "work.html" : fileName;

  const bar = document.createElement("header");
  bar.className = "bar";
  bar.innerHTML = `
    <a class="logo" href="index.html" data-label="Home">Shreya<sup>PM</sup></a>
    <nav class="nav" id="nav">${NAV.map(([label, href, count]) => `<a href="${href}" data-label="${label}" class="${href === activeFor ? "on" : ""}">${label}${count ? `<sup>${pad(count)}</sup>` : ""}</a>`).join("")}</nav>
    <div class="tools">
      <button class="tog" id="t-theme" type="button" aria-pressed="false" aria-label="Toggle dark mode"><span>Dark</span><i></i></button>
      <button class="tog" id="t-motion" type="button" aria-pressed="true" aria-label="Toggle motion"><span>Motion</span><i></i></button>
      <button class="menu-btn" id="menu" type="button">Menu</button>
    </div>`;
  document.body.prepend(bar);
}

function renderFooter() {
  const [linkedin, github] = links;
  const foot = document.createElement("footer");
  foot.className = "foot";
  foot.innerHTML = `
    <span>© ${new Date().getFullYear()} ${esc(profile.name)}</span>
    <span>${esc(profile.location)} · <span id="clock">--:--:--</span> IST</span>
    <span><a href="${github.href}" target="_blank" rel="noopener">GitHub</a> · <a href="${linkedin.href}" target="_blank" rel="noopener">LinkedIn</a></span>
    <span class="r">Designed like a film</span>`;
  document.body.appendChild(foot);

  const tickClock = () => {
    const clock = $("#clock");
    if (clock) {
      clock.textContent = new Date().toLocaleTimeString("en-GB", { timeZone: "Asia/Kolkata" });
    }
  };
  tickClock();
  setInterval(tickClock, 1000);
}

function bindMenu() {
  $("#menu").addEventListener("click", () => {
    const open = $("#nav").classList.toggle("open");
    document.body.classList.toggle("menu-open", open);
    $("#menu").textContent = open ? "Close" : "Menu";
  });
}

function bindToggles() {
  const themeBtn = $("#t-theme");
  const motionBtn = $("#t-motion");

  const setTheme = (theme) => {
    html.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
    themeBtn.setAttribute("aria-pressed", theme === "dark");
    window.dispatchEvent(new Event("themechange"));
  };
  themeBtn.setAttribute("aria-pressed", html.getAttribute("data-theme") === "dark");
  themeBtn.addEventListener("click", () =>
    setTheme(html.getAttribute("data-theme") === "dark" ? "light" : "dark"),
  );

  motionBtn.setAttribute("aria-pressed", !html.classList.contains("nomo"));
  motionBtn.addEventListener("click", () => {
    const off = html.classList.toggle("nomo");
    localStorage.setItem("motion", off ? "off" : "on");
    motionBtn.setAttribute("aria-pressed", !off);
    applySpeed();
    window.dispatchEvent(new Event("motionchange"));
  });
}

export function initShell() {
  renderGridMarks();
  renderHeader();
  renderFooter();
  bindMenu();
  bindToggles();
}
