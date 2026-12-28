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
$("#reach").innerHTML = each(S.contact, (c) => `<li>${link(c.href, c.text)}</li>`);
const sections = ids.filter((id) => id !== "contact"); // Contact has its own button
// The dome's five upper joints, in the drawing's own coordinates, and which side the label goes.
const JOINTS = [[23.6, 67, "left"], [39, 51.6, "left"], [60, 46, "top"], [81, 51.6, "right"], [96.4, 67, "right"]];
const drawing = $(".dome").viewBox.baseVal;
const share = (at, start, size) => `${((at - start) / size) * 100}%`;
$("#joints").innerHTML = each(sections, (id, i) => {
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
  + block("Roles", S.experience?.length ? `<ul class="roles">${each(S.experience.slice(0, 4), (x, i) =>
    `<li><h3><a href="#experience" data-role="${i}">${esc(x.role)}</a></h3>${meta(x.org)}${meta([x.start, x.end].filter(Boolean).join(" to "))}</li>`)}</ul><p><a href="#experience">Full experience</a></p>` : "")
  // Contact is left out: its links are already at the top of this page.
  + block("Contents", `<nav aria-label="Contents"><ul class="contents">${each(sections, (id) =>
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

/* ---------- the dome in every section ---------- */

const RIM = [[18, 88], ...JOINTS, [102, 88]]; // the joints and the dome's two feet
const homeDome = $(".domewrap .dome");
// The front page keeps the straight struts beside the rim. Every other dome is the clean one:
// the rim is the arc alone, and the outer panels are rounded out to meet it.
$$(".facets path", homeDome).forEach((p) => (p.dataset.at = p.getAttribute("d").slice(1, -1).split("L").join(",")));
const tabDome = homeDome.cloneNode(true);
const rimAt = (point) => RIM.findIndex(([x, y]) => `${x} ${y}` === point);
const onRim = (a, b) => rimAt(a) >= 0 && rimAt(b) >= 0 && Math.abs(rimAt(a) - rimAt(b)) === 1;
$$(".struts path", tabDome).forEach((p) => {
  const ends = p.getAttribute("d").slice(1).split("L");
  if (ends.length === 2 && onRim(...ends)) p.remove();
});
$$(".facets path", tabDome).forEach((p) => {
  const points = p.dataset.at.split(",");
  const sides = points.map((from, i) => {
    const to = points[(i + 1) % 3];
    return onRim(from, to) ? `A42 42 0 0 ${rimAt(to) > rimAt(from) ? 1 : 0} ${to}` : `L${to}`;
  });
  p.setAttribute("d", `M${points[0]}${sides.join("")}Z`);
});

$("#logo").innerHTML = `<path class="base" d="M10 88H110"/><g class="glow">${$(".facets", tabDome).innerHTML}</g><path class="lines" d="${$$(".struts path", tabDome).map((p) => p.getAttribute("d")).join("")}"/>`;
$("#dock").innerHTML = `${tabDome.outerHTML}<div class="joints">${$("#joints").innerHTML}</div>`;
$("#dock svg").insertAdjacentHTML("beforeend", `<circle class="spark" r="2.6"/>`);
$("#up").innerHTML = tabDome.outerHTML;
$("#corner-nav").innerHTML = each(ids, (id) => `<a href="#${id}" data-text="${VIEWS[id][0]}">${VIEWS[id][0]}</a>`);
if (!ids.includes("contact")) $(".to-contact").remove();

// The front page and Contact have no joint, so the walking light starts or ends at the dome's feet.
const STOPS = ["", ...sections, "contact"];
const WALK = [RIM[0], ...JOINTS.slice(0, sections.length), RIM.at(-1)];
const angleAt = (i) => (i ? Math.atan2(WALK[i][1] - 88, WALK[i][0] - 60) : -Math.PI); // atan2 gives the left foot as +180 degrees
let was;
function mark() {
  const at = STOPS.indexOf(current || "");
  $$("#dock a, #corner a, .to-contact").forEach((a) => (a.hash === `#${current}` ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current")));
  const joint = sections.includes(current) ? WALK[at].slice(0, 2).join(" ") : null;
  $$("#dock .facets path, #up .facets path").forEach((p) => p.classList.toggle("lit", p.dataset.at.split(",").includes(joint)));
  was ??= at;
  if (at !== was && current && role === null && !calm.matches) {
    const step = Math.sign(at - was), angles = [angleAt(was)];
    for (let i = was; i !== at; i += step) {
      // six steps between joints, so the light follows the arc and not the straight line
      for (let k = 1; k <= 6; k++) angles.push(angleAt(i) + ((angleAt(i + step) - angleAt(i)) * k) / 6);
    }
    $("#dock .spark").animate(
      angles.map((a) => ({ transform: `translate(${60 + 42 * Math.cos(a)}px, ${88 + 42 * Math.sin(a)}px)`, opacity: 1 })),
      { duration: 390 + 130 * Math.abs(at - was), easing: "ease-in-out" });
  }
  was = at;
}

// The corner dome: the tabs come up under it on hover, keyboard focus or a first tap. The dome itself leads back to the top.
const corner = $("#corner");
let tapped = false;
const pop = (open) => corner.classList.toggle("open", open);
corner.addEventListener("pointerenter", (e) => e.pointerType !== "touch" && pop(true));
corner.addEventListener("pointerleave", (e) => e.pointerType !== "touch" && pop(false));
corner.addEventListener("focusin", (e) => e.target.matches(":focus-visible") && pop(true));
corner.addEventListener("focusout", (e) => corner.contains(e.relatedTarget) || corner.matches(":hover") || pop(false));
addEventListener("pointerdown", (e) => {
  tapped = e.pointerType === "touch" && !corner.matches(".open");
  if (!corner.contains(e.target)) pop(false);
});
addEventListener("keydown", (e) => e.key === "Escape" && pop(false));
// On the whole corner: a quick click lands on the dome even while it is still moving up.
corner.addEventListener("click", (e) => {
  const a = e.target.closest("a");
  if (a && (!a.hasAttribute("aria-current") || e.ctrlKey || e.metaKey || e.shiftKey)) return;
  e.preventDefault();
  if (tapped) return pop(true);
  pop(false);
  scrollTo({ top: 0, behavior: calm.matches ? "instant" : "smooth" });
  $("#dock [aria-current], .to-contact[aria-current]").focus({ preventScroll: true });
});

// Front page: each dome panel brightens with its distance to the pointer.
const panels = $$(".facets path", homeDome).map((el) => {
  const n = el.dataset.at.split(/[ ,]/).map(Number);
  return { el, base: +el.getAttribute("opacity"), x: (n[0] + n[2] + n[4]) / 3, y: (n[1] + n[3] + n[5]) / 3 };
});
$(".hero").addEventListener("pointermove", (e) => {
  if (calm.matches || e.pointerType === "touch") return;
  const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(homeDome.getScreenCTM().inverse());
  panels.forEach((f) => (f.el.style.opacity = f.base + 0.5 * Math.exp(-((f.x - p.x) ** 2 + (f.y - p.y) ** 2) / 420)));
});
$(".hero").addEventListener("pointerleave", () => panels.forEach((f) => f.el.style.removeProperty("opacity")));

/* ---------- timeline: every entry has two stops, its dot and the rule under it; scrolling walks the line through them ---------- */

const DOT = 54; // a dot's distance below its rule
let line, moving, due;
function timeline() {
  const panel = $("#view .panel");
  line = null;
  if (!calm.matches && ["experience", "competitions"].includes(current)) {
    panel.classList.add("timed");
    const rows = $$(".row", panel);
    panel.insertAdjacentHTML("beforeend", `<i class="track"></i><i class="fill"></i>${`<i class="knot"></i>`.repeat(rows.length)}`);
    line = { panel, rows, knots: $$(".knot", panel), at: 0, stop: 0 };
  }
  progress();
}
function progress() {
  if (!document.body.classList.toggle("far", scrollY > 230)) pop(false);
  if (!line) return;
  const room = document.documentElement.scrollHeight - innerHeight;
  // offsetTop ignores the reveal animations, so the line and the rules always agree
  const { panel, rows, knots } = line, tops = rows.map((r) => r.offsetTop), last = rows.at(-1);
  const start = tops[0] + DOT, end = last.offsetTop + last.offsetHeight;
  const dots = tops.map((t) => t + DOT), stops = dots.flatMap((d, i) => [d, tops[i + 1] ?? end]);
  const want = Math.round((room > 0 ? Math.min(1, scrollY / room) : 1) * (stops.length - 1));
  Object.assign(line, { start, dots, stops, want, length: end - start });
  line.at ||= start;
  knots.forEach((k, i) => (k.style.top = `${dots[i]}px`));
  $$(".track, .fill", panel).forEach((l) => Object.assign(l.style, { top: `${start}px`, height: `${end - start}px` }));
  moving ||= requestAnimationFrame((t) => run(t, t));
}
function run(now, before) {
  moving = 0;
  if (!line) return;
  const behind = line.want - line.stop, gap = line.stops[line.stop] - line.at;
  // it eases into each stop, but does not linger there when the page has already moved on
  if (behind && Math.abs(gap) < 8) line.stop += Math.sign(behind);
  const done = !behind && Math.abs(gap) < 0.4;
  line.at = done ? line.stops[line.stop] : line.at + gap * (1 - Math.exp((-Math.min(now - before, 50) * (1 + Math.abs(behind) / 1.5)) / 180));
  $(".fill", line.panel).style.transform = `scaleY(${(line.at - line.start) / line.length})`;
  // 8: a dot lights when the line touches its edge
  line.dots.forEach((d, i) => [line.knots[i], line.rows[i]].forEach((el) => el.classList.toggle("on", line.at >= d - 8)));
  if (!done) moving = requestAnimationFrame((t) => run(t, now));
}
addEventListener("scroll", () => (due ||= requestAnimationFrame(() => { due = 0; progress(); })), { passive: true });
addEventListener("resize", progress);

/* ---------- a role on the front page opens Experience and scrolls to that role ---------- */

let role = null, gliding;
$("#ground").addEventListener("click", (e) => {
  const a = e.target.closest("[data-role]");
  if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return; // new tab or window
  role = +a.dataset.role;
  document.body.dataset.straight = ""; // the dome stays out of this page change, so the scroll can start at once
});
function land(i) {
  const row = $$("#view .row")[i], heading = $("h3", row);
  heading.tabIndex = -1;
  heading.focus({ preventScroll: true });
  const room = document.documentElement.scrollHeight - innerHeight;
  // Stop where the timeline itself reaches this role's dot, so the page and the line agree and scrolling on continues from there.
  glide(Math.min(room, line && innerWidth > 780 ? (room * 2 * i) / (line.stops.length - 1) : row.offsetTop));
  setTimeout(() => delete document.body.dataset.straight, 800); // after the page change, so the dome still grows back on the way home
}
// The browser's own smooth scroll is over before the timeline can follow it, so this one is slower.
function glide(to) {
  const from = scrollY, time = calm.matches ? 0 : Math.min(2000, 700 + Math.abs(to - from) * 0.8);
  let start;
  const step = (now) => {
    start ??= now;
    const t = time ? Math.min(1, (now - start) / time) : 1;
    scrollTo({ top: from + (to - from) * (t < 0.5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2), behavior: "instant" });
    if (t < 1) gliding = requestAnimationFrame(step);
  };
  gliding = requestAnimationFrame(step);
}
const stay = () => cancelAnimationFrame(gliding);
["wheel", "touchstart", "pointerdown", "keydown"].forEach((e) => addEventListener(e, stay, { passive: true })); // the visitor takes over

/* ---------- navigation: one view at a time, addressed by hash ---------- */

history.scrollRestoration = "manual"; // show() decides, or the browser would fight it
let current;
let homeScroll = 0; // Back returns to the spot on the front page you left from
function show(id, focus) {
  if (id && !current) homeScroll = scrollY;
  current = id;
  const view = $("#view");
  $("#home").hidden = !!id;
  [view, $("#bar"), $("#dock"), corner].forEach((el) => (el.hidden = !id));
  document.body.dataset.view = id || "";
  if (id) document.body.dataset.been = ""; // the front page dome draws itself only on arrival, not on the way back
  document.title = id ? `${VIEWS[id][0]} · ${S.name}` : `${S.name} · ${S.title}`;
  if (id) {
    const [title, body] = VIEWS[id];
    view.innerHTML = `<h2 tabindex="-1" data-text="${title.toUpperCase()}">${flaps(title)}</h2><div class="panel">${body}</div>`;
    sweep($("h2", view));
    watch($$(".row", view));
  } else $$(".word").forEach((w, i) => sweep(w, { delay: i * 200 }));
  scrollTo({ top: id ? 0 : homeScroll, behavior: "instant" });
  if (focus) $(id ? "#view h2" : "h1").focus({ preventScroll: true });
  pop(false);
  stay();
  mark();
  timeline();
  if (role !== null && id === "experience") land(role);
  role = null;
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
