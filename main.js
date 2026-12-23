const S = window.SITE;
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const calm = matchMedia("(prefers-reduced-motion: reduce)");

const esc = (s) =>
  String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const link = (href, text) =>
  href ? `<a href="${esc(href)}"${/^(https?:|.*\.pdf$)/.test(href) ? ' target="_blank" rel="noopener"' : ""}>${esc(text)}</a>` : "";

/* ---------- split flaps ---------- */

const DRUM = " ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/";
// Readers get the plain text; the flap cells are decoration.
const flaps = (text, cells = text.length) =>
  `<span class="sr">${esc(text)}</span><span class="flaps" style="--n:${cells}" aria-hidden="true">${[...text.toUpperCase().padEnd(cells)]
    .map((c) => `<span class="cell" data-c="${esc(c)}"><i data-c="${esc(c)}"></i><i data-c="${esc(c)}"></i><b data-c="${esc(c)}"></b></span>`)
    .join("")}</span>`;

// Turn one cell to `to`, passing the letters just before it on the drum, like the real mechanism.
async function turn(cell, to, steps, delay) {
  const job = (cell.job = {}); // a newer turn on the same cell cancels this one
  const [top, bottom, leaf] = cell.children;
  const show = (c) => [cell, top, bottom, leaf].forEach((el) => (el.dataset.c = c));
  if (calm.matches) return show(to);
  const deadline = performance.now() + delay + steps * 90 + 500; // slow machine: skip ahead, never lag
  await new Promise((r) => setTimeout(r, delay));
  const at = Math.max(DRUM.indexOf(to), 0);
  for (let s = steps; s >= 0; s--) {
    if (cell.job !== job) return;
    if (performance.now() > deadline) s = 0;
    const next = s ? DRUM[(at - s + DRUM.length) % DRUM.length] : to;
    const half = s ? 32 : 95;
    top.dataset.c = next;
    leaf.className = "fall";
    await leaf.animate({ transform: ["rotateX(0)", "rotateX(-90deg)"] }, { duration: half, easing: "ease-in" }).finished;
    leaf.dataset.c = next;
    leaf.className = "land";
    await leaf.animate({ transform: ["rotateX(90deg)", "rotateX(0)"] }, { duration: half, easing: "ease-out" }).finished;
    leaf.className = "";
    bottom.dataset.c = cell.dataset.c = next;
  }
}
// One sweep, left to right. `text` defaults to what the flaps already say.
const sweep = (root, { text, delay = 0, step = 38, steps = 4 } = {}) =>
  Promise.all($$(".cell", root).map((cell, i) => turn(cell, (text ?? root.dataset.text)[i] ?? " ", steps + (i % 3), delay + i * step)));

/* ---------- content ---------- */

const each = (list, render) => (list || []).map(render).join("");
const para = (text, cls) => (text ? `<p${cls ? ` class="${cls}"` : ""}>${esc(text)}</p>` : "");
const points = (list) => (list?.length ? `<ul>${each(list, (p) => `<li>${esc(p)}</li>`)}</ul>` : "");
const meta = (...parts) => para(parts.filter(Boolean).join(" · "), "meta");
// Every section is one panel of rows: a label or date on the left, the content on the right.
const row = (rail, body) => (body ? `<div class="row"><div class="rail">${rail}</div><div class="body">${body}</div></div>` : "");
const group = (title, body) => row(`<h3>${esc(title)}</h3>`, body);
const dated = (list) => (list?.length ? `<dl>${each(list, (x) => `<div><dt>${esc(x.name)}</dt><dd>${esc(x.year)}</dd></div>`)}</dl>` : "");
const projects = (category) =>
  each((S.projects || []).filter((p) => p.category === category), (p) => {
    const links = link(p.pdf, "Read paper (PDF)") + link(p.repo, "Source") + link(p.demo, "Live demo");
    return `<article><h4>${esc(p.name)}</h4>${para(p.description)}${meta((p.tags || []).join(", "))}${links && `<p class="more">${links}</p>`}</article>`;
  });

const VIEWS = {
  experience: ["Experience", each(S.experience, (x) =>
    row(para([x.start, x.end].filter(Boolean).join(" to ")) + para(x.location, "meta"),
      `<h3>${esc(x.role)}</h3>${meta(x.org)}${points(x.bullets)}${meta((x.tags || []).join(", "))}`))],
  competitions: ["Competitions", each(S.competitions, (c) =>
    row(c.result ? `<p class="result" data-text="${esc(c.result.toUpperCase())}">${flaps(c.result)}</p>` : "", `<h3>${esc(c.name)}</h3>${meta(c.date, c.role)}${para(c.details)}`))],
  projects: ["Projects", group("Network Design", projects("network")) + group("Side Projects", projects("personal")) + group("Research and Proposals", projects("papers"))],
  education: ["Education", group("Education", each(S.education, (e) => `<article><h4>${esc(e.degree)}</h4>${meta(e.school, e.when)}${para(e.note)}</article>`))
    + group("Certifications", dated(S.certifications)) + group("Honors and awards", dated(S.honors))
    + group("Coursework", each(S.coursework, (t) => `<article><h4>${esc(t.term)}</h4>${points(t.courses)}</article>`))],
  skills: ["Skills", each(Object.entries(S.skills || {}), ([name, list]) => group(name, para(list.join(", "))))],
  contact: ["Contact", each(S.contact, (c) => row(para(c.label), `<p class="reach">${link(c.href, c.text)}</p>`))],
};
const ids = Object.keys(VIEWS).filter((id) => VIEWS[id][1]); // sections without content disappear

$$("[data-bind]").forEach((el) => (el.textContent = S[el.dataset.bind] ?? ""));
$("#year").textContent = new Date().getFullYear();
const resume = $("#resume-link");
S.resumeUrl ? (resume.href = S.resumeUrl) : resume.remove();
const words = S.name.split(" ");
$("#name").innerHTML = `<span class="sr">${esc(S.name)}</span>` + words.map((w) => `<span class="word" aria-hidden="true" data-text="${esc(w.toUpperCase())}">${flaps(w)}</span>`).join("");
$("#name").style.cssText = `--letters:${S.name.replace(/ /g, "").length};--longest:${Math.max(...words.map((w) => w.length))};--gaps:${words.length - 1}`;
$("#nav").innerHTML = each(ids, (id) => `<a href="#${id}">${VIEWS[id][0]}</a>`);
$("#reach").innerHTML = each(S.contact, (c) => `<li>${link(c.href, c.text)}</li>`);
// The dome's five upper joints, in the drawing's own coordinates, and which side the label goes.
const JOINTS = [[23.6, 67, "left"], [39, 51.6, "left"], [60, 46, "top"], [81, 51.6, "right"], [96.4, 67, "right"]];
const drawing = $(".dome").viewBox.baseVal;
const share = (at, start, size) => `${((at - start) / size) * 100}%`;
$("#joints").innerHTML = each(ids.filter((id) => id !== "contact").slice(0, 5), (id, i) => {
  const [x, y, side] = JOINTS[i];
  return `<a class="${side}" style="--x:${share(x, drawing.x, drawing.width)};--y:${share(y, drawing.y, drawing.height)};--i:${i}" href="#${id}"><span>${VIEWS[id][0]}</span></a>`;
});
// [text](address) in the summary becomes a link; everything else is escaped.
const prose = (text) => (text || "").split(/(\[[^\]]+\]\([^)]+\))/).map((part) => {
  const [, label, href] = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/) || [];
  return href ? link(href, label) : esc(part);
}).join("");
const block = (title, body) => (body ? `<section class="block"><h2>${title}</h2>${body}</section>` : "");
$("#ground").innerHTML =
  block("Summary", S.about ? `<p class="lead">${prose(S.about.lead)}</p><p class="detail">${prose(S.about.detail)}</p>` : "")
  + block("Roles", S.experience?.length ? `<ul class="roles">${each(S.experience.slice(0, 4), (x) =>
    `<li><h3>${esc(x.role)}</h3>${meta(x.org)}${meta([x.start, x.end].filter(Boolean).join(" to "))}</li>`)}</ul><p><a href="#experience">Full experience</a></p>` : "")
  // Contact is left out: its links are already at the top of this page.
  + block("Contents", `<nav aria-label="Contents"><ul class="contents">${each(ids.filter((id) => id !== "contact"), (id) =>
    `<li><a href="#${id}"><strong>${VIEWS[id][0]}</strong><span>${esc(S.contents?.[id])}</span></a></li>`)}</ul></nav>`);

/* ---------- gentle motion on scroll: things settle once, as they come into view ---------- */

const seen = new IntersectionObserver((entries) => {
  entries.filter((e) => e.isIntersecting).forEach(({ target }, i) => {
    seen.unobserve(target);
    target.style.setProperty("--late", `${i * 80}ms`); // neighbours that arrive together follow each other
    target.classList.add("in");
    $$(".result", target).forEach((r) => sweep(r, { delay: 150 }));
  });
}, { rootMargin: "0px 0px -8% 0px" });
// Without this call everything is simply visible, so nothing can stay hidden by accident.
const watch = (els) => calm.matches || els.forEach((el) => (el.classList.add("rise"), seen.observe(el)));
watch($$(".block, .block > :not(h2, nav, .roles), .roles li, .contents li"));

/* ---------- navigation: one view at a time, addressed by hash ---------- */

history.scrollRestoration = "manual"; // show() decides, or the browser would fight it
let current;
let homeScroll = 0; // Back returns to the spot on the front page you left from
function show(id, focus) {
  if (id && !current) homeScroll = scrollY;
  current = id;
  const view = $("#view");
  $("#home").hidden = !!id;
  view.hidden = $("#bar").hidden = !id;
  document.body.dataset.view = id || "";
  document.title = id ? `${VIEWS[id][0]} · ${S.name}` : `${S.name} · ${S.title}`;
  $$("#nav a").forEach((a) => (a.hash === `#${id}` ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current")));
  $(".mark")?.remove();
  if (id) $("#nav [aria-current]").insertAdjacentHTML("beforeend", `<i class="mark"></i>`);
  if (id) {
    const [title, body] = VIEWS[id];
    view.innerHTML = `<h2 tabindex="-1" data-text="${title.toUpperCase()}">${flaps(title)}</h2><div class="panel">${body}</div>`;
    sweep($("h2", view));
    watch($$(".row", view));
  } else $$(".word").forEach((w, i) => sweep(w, { delay: i * 200 }));
  scrollTo({ top: id ? 0 : homeScroll, behavior: "instant" });
  if (focus) $(id ? "#view h2" : "h1").focus({ preventScroll: true });
}
const wanted = () => ids.find((id) => `#${id}` === location.hash);
const route = () => {
  const id = wanted();
  if (id === current) return;
  document.startViewTransition && !calm.matches ? document.startViewTransition(() => show(id, true)) : show(id, true);
};
addEventListener("hashchange", route);
// The name goes to the plain address without reloading, so the page change still animates.
$(".brand").addEventListener("click", (e) => {
  if (e.ctrlKey || e.metaKey || e.shiftKey) return; // new tab or window
  e.preventDefault();
  history.pushState(null, "", location.pathname);
  homeScroll = 0;
  route();
});
show(wanted());
