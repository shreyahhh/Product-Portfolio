import { $ } from "../lib/dom.js";
import { esc, txt } from "../lib/utils.js";
import { curtainOut } from "../core/transitions.js";
import { observe } from "../core/reveal.js";
import { stories, timeline } from "../../data/index.js";

const storiesHTML = () =>
  stories
    .map(
      (s, i) => `<article class="story" style="--i:${i}">
      <div class="story-side"><span class="label">${txt(s.dates)}</span><div class="org">${txt(s.org)}</div><div class="role">${txt(s.role)}</div><div class="note">${txt(s.note)}</div></div>
      <div><h3>${txt(s.title)}</h3><div class="story-cols">
        <div><h4 class="label">Situation</h4><p>${txt(s.situation)}</p></div>
        <div><h4 class="label">What I did</h4><p>${txt(s.action)}</p></div>
        <div><h4 class="label">The takeaway</h4><p>${txt(s.result)}</p></div></div></div></article>`,
    )
    .join("");

const timelineHTML = () =>
  timeline
    .map(
      (t, i) =>
        `<div class="tl-row rv" style="--d:${(i % 3) * 0.06}"><b>${t.y}</b><h4>${esc(t.t)}</h4><p>${esc(t.d)}</p></div>`,
    )
    .join("");

export function init() {
  curtainOut();
  $("#stories").innerHTML = storiesHTML();
  $("#timeline").innerHTML = timelineHTML();
  observe(".rv");
}
