const S = window.SITE;
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const calm = matchMedia("(prefers-reduced-motion: reduce)");

const esc = (s) =>
  String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const tags = (list) => (list?.length ? `<ul class="tags">${list.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>` : "");
const link = (href, text, cls = "") =>
  href ? `<a${cls && ` class="${cls}"`} href="${esc(href)}"${/^https?:/.test(href) ? ' target="_blank" rel="noopener"' : ""}>${esc(text)}</a>` : "";
// Fake but stable resource id, e.g. "i-3f9a12c0", so entries look like real resources.
const rid = (prefix, s) => {
  let h = 2166136261;
  for (const ch of s) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
  return `${prefix}-${(h >>> 0).toString(16).padStart(8, "0")}`;
};
const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "");
const fill = (id, list, render) => {
  const el = document.getElementById(id);
  if (!list?.length) return el.closest(".group, .bucket, .view").classList.add("empty");
  el.innerHTML = list.map(render).join("");
};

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

document.title = `${S.name} · ${S.title}`;
$$("[data-bind]").forEach((el) => (el.textContent = S[el.dataset.bind] ?? ""));
$("#year").textContent = new Date().getFullYear();
$("#deployed").textContent = new Date(document.lastModified).toISOString().slice(0, 10);
const resume = $("#resume-link");
S.resumeUrl ? (resume.href = S.resumeUrl) : resume.remove();

const words = S.name.split(" ");
const widest = Math.max(...words.map((w) => w.length));
$("#name").innerHTML = `<span class="sr">${esc(S.name)}</span>` + words.map((w) => `<span class="word" aria-hidden="true">${flaps(w)}</span>`).join("");
$(".marquee").style.cssText = `--cells:${widest};--free:${widest - words[0].length}`;
$(".marquee").classList.toggle("has-gap", widest - words[0].length > 1); // room for the summary beside the first name

fill("experience-list", S.experience, (x) => {
  const live = /present/i.test(x.end);
  return `<li>
    <div class="when"><p>uptime: ${esc(x.start)} to ${esc(x.end)}</p><p class="state ${live ? "on" : ""}">${live ? "running" : "stopped"}</p><code>${rid("i", x.role + x.org)}</code></div>
    <div><h3>${esc(x.role)}</h3>
      <p class="org">${esc(x.org)}${x.location ? " · " + esc(x.location) : ""}</p>
      <ul class="points">${(x.bullets || []).map((b) => `<li>${esc(b)}</li>`).join("")}</ul>
      ${tags(x.tags)}</div>
  </li>`;
});

fill("competitions-list", S.competitions, (c) => `<li>
    <p class="result">${flaps(c.result)}</p>
    <div><h3>${esc(c.name)}</h3>
      <p class="org"><time>${esc(c.date)}</time> · ${esc(c.role)}</p>
      ${c.details ? `<p>${esc(c.details)}</p>` : ""}</div>
  </li>`);

const project = (p) => `<article>
    <h4>${esc(p.name)}</h4>
    <p class="meta"><span class="state on">deployed</span> <code>${rid("svc", p.name)}</code></p>
    <p>${esc(p.description)}</p>
    ${tags(p.tags)}
    ${p.pdf || p.repo || p.demo ? `<p class="links">${p.pdf ? `<a class="btn" href="${esc(p.pdf)}" target="_blank" rel="noopener">Read paper (PDF)</a>` : ""}${link(p.repo, "source", "btn")}${link(p.demo, "live demo", "btn")}</p>` : ""}
  </article>`;
for (const c of ["network", "papers", "personal"]) fill(`projects-${c}`, (S.projects || []).filter((p) => p.category === c), project);

const row = (when, body) => `<li><span class="when">${esc(when)}</span><div>${body}</div></li>`;
fill("education-list", S.education, (e) => row(e.when, `<strong>${esc(e.degree)}</strong><p>${esc(e.school)}</p>${e.note ? `<p>${esc(e.note)}</p>` : ""}`));
fill("cert-list", S.certifications, (c) => row(c.year, `<strong>${esc(c.name)}</strong>`));
fill("honors-list", S.honors, (h) => row(h.year, `<strong>${esc(h.name)}</strong>`));
fill("coursework-list", S.coursework, (t) => `<li><strong>${esc(t.term)}</strong><ul>${(t.courses || []).map((c) => `<li>${esc(c)}</li>`).join("")}</ul></li>`);
fill("contact-list", S.contact, (c) => `<li><span class="verb">GET</span> <code>/${esc(c.label)}</code>${link(c.href, c.text)}</li>`);

/* ---------- the same content as Terraform ---------- */

const str = (s) => `<span class="s">"${esc(String(s).replace(/\\/g, "\\\\").replace(/"/g, '\\"').replace(/([$%])\{/g, "$1$1{"))}"</span>`;
const list = (items) => `[${items.map(str).join(", ")}]`;
const block = (type, name, item) => {
  const attrs = Object.entries(item).filter(([, v]) => v?.length);
  const pad = Math.max(...attrs.map(([k]) => k.length));
  return `<span class="k">resource</span> ${str(type)} ${str(slug(name))} {\n${attrs
    .map(([k, v]) => `  ${k.padEnd(pad)} = ${!Array.isArray(v) ? str(v) : v.join("").length < 60 ? list(v) : `[\n${v.map((x) => `    ${str(x)},\n`).join("")}  ]`}`)
    .join("\n")}\n}`;
};
const statements = Object.entries(S.skills || {});
$("#skills-list").innerHTML = statements.map(([sid, items]) => `<div class="group"><h3>${esc(sid)}</h3>${tags(items)}</div>`).join("");

const buckets = [["education", S.education, "degree"], ["certifications", S.certifications, "name"], ["honors", S.honors, "name"], ["coursework", S.coursework, "term"]].filter(([, l]) => l?.length);
const SOURCES = {
  experience: () => S.experience.map((x) => block("instance", x.role, x)),
  competitions: () => S.competitions.map((x) => block("securityhub_finding", x.name, x)),
  projects: () => S.projects.map((x) => block("ecs_service", x.name, x)),
  skills: () => statements.map(([sid, items]) => block("iam_policy", sid, { effect: "Allow", actions: items })),
  education: () => buckets.flatMap(([b, l, key]) => l.map((x) => block("s3_object", x[key], { bucket: b, ...x }))),
  contact: () => S.contact.map((x) => block("api_gateway_route", x.label, x)),
};
const COUNTS = {
  experience: S.experience?.length, competitions: S.competitions?.length, projects: S.projects?.length,
  skills: statements.length, education: buckets.length, contact: S.contact?.length,
};

/* ---------- sections ---------- */

const views = $$(".view").filter((v) => COUNTS[v.id] || (v.remove(), $(`.topbar a[href="#${v.id}"]`).remove()));
const total = views.reduce((n, v) => n + COUNTS[v.id], 0);
const labelOf = (v) => $("h2", v).dataset.label || $("h2", v).dataset.text;
views.forEach((v) => ($("h2", v).dataset.text = $("h2", v).textContent));
const cells = Math.max(...views.map((v) => labelOf(v).length));
$("main").style.setProperty("--cells", cells);
const count = (v) => `${COUNTS[v.id]} ${v.dataset.unit}${COUNTS[v.id] === 1 ? "" : "s"}`;
const entry = (v) => `<a class="row" href="#${v.id}">
    <span class="label" data-text="${esc(labelOf(v).toUpperCase())}">${flaps(labelOf(v), cells)}</span>
    <span class="addr"><span>${esc(v.dataset.service)}</span> <code>${esc(v.dataset.type)}.${v.id}</code></span>
    <span class="count"><span class="known">${count(v)}</span><span class="unknown" aria-hidden="true">(known after apply)</span></span>
  </a>`;
$("#rows").innerHTML = views.map((v) => `<li>${entry(v)}</li>`).join("");

views.forEach((v, i) => {
  const h2 = $("h2", v);
  const full = h2.dataset.text;
  const label = labelOf(v);
  h2.tabIndex = -1;
  h2.innerHTML = flaps(label, cells).replace(/<span class="sr">.*?<\/span>/, `<span class="sr">${esc(full)}</span>`);
  const source = SOURCES[v.id];
  h2.insertAdjacentHTML("afterend", `<div class="caption">
      <p>${full === label ? "" : `<strong>${esc(full)}</strong>`}<span>${esc(v.dataset.path)}</span></p>
      ${source ? `<button type="button" class="btn swap" aria-pressed="false">View as Terraform</button>` : ""}
    </div>`);
  v.insertAdjacentHTML("beforeend", `<div class="next board">${entry(views[(i + 1) % views.length])}</div>`);
  $(".swap", v)?.addEventListener("click", (e) => {
    const on = v.classList.toggle("as-code");
    e.target.setAttribute("aria-pressed", on);
    e.target.textContent = on ? "View as page" : "View as Terraform";
    if (!$(".source", v)) $(".caption", v).insertAdjacentHTML("afterend", `<pre class="source" tabindex="0" aria-label="${esc(full)} as Terraform">${source().join("\n\n")}</pre>`);
  });
});

/* ---------- navigation: one view at a time, the opened row becomes the heading ---------- */

let current = null;
const viewFor = (hash) => views.find((v) => `#${v.id}` === hash) || null;
function show(view, focus) {
  $("#home").hidden = !!view;
  views.forEach((v) => (v.hidden = v !== view));
  $$(".topbar a").forEach((a) => (view && a.hash === `#${view.id}` ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current")));
  document.body.classList.toggle("inside", !!view);
  current = view;
  scrollTo({ top: 0, behavior: "instant" });
  if (focus) (view ? $("h2", view) : $("#name")).focus({ preventScroll: true });
}
async function route() {
  const from = current;
  const to = viewFor(location.hash);
  if (from === to) return;
  Sky.fly(to ? 5 : -5);
  const boardOf = (view, target) => (view ? $("h2 .flaps", view) : $(`#rows a[href="#${target.id}"] .flaps`));
  if (!document.startViewTransition || calm.matches) show(to, true);
  else {
    const old = from && to ? $(`.next a[href="#${to.id}"] .flaps`, from) : boardOf(from, to);
    const opened = old && old.getBoundingClientRect().top < innerHeight && old;
    opened && (opened.style.viewTransitionName = "opened");
    let fresh;
    const vt = document.startViewTransition(() => {
      opened && (opened.style.viewTransitionName = "");
      show(to, true);
      if (opened) (fresh = boardOf(to, from)).style.viewTransitionName = "opened";
    });
    await vt.finished.catch(() => {});
    fresh && (fresh.style.viewTransitionName = "");
  }
  if (!to && !current && home.classList.contains("gone")) apply(); // never come home to an empty board
  if (to && current === to) $$(".result", to).forEach((r, i) => ((r.dataset.text = $(".sr", r).textContent.toUpperCase()), sweep(r, { delay: i * 120 })));
}
addEventListener("hashchange", route);
addEventListener("scroll", () => document.body.classList.toggle("scrolled", scrollY > 8), { passive: true });

/* ---------- terraform plan / apply / destroy ---------- */

const home = $("#home");
const out = $("#out");
const say = (html) => (out.innerHTML = html);
let run = 0;
const boards = () => [...$$(".word").map((el, i) => [el, words[i].toUpperCase(), i * 90]), ...$$("#rows .label").map((el, i) => [el, el.dataset.text, 260 + i * 110])];
async function apply() {
  const id = ++run;
  home.classList.remove("gone");
  home.classList.add("pending");
  say(`Plan: <span class="add">${total} to add</span>, 0 to change, 0 to destroy.`);
  Sky.cover(1);
  Sky.fly(6);
  const done = boards().map(async ([el, text, delay]) => {
    await sweep(el, { text, delay });
    if (id === run) el.closest(".row")?.classList.add("up");
  });
  await Promise.all(done);
  if (id !== run) return;
  home.classList.remove("pending");
  $$("#rows .row").forEach((r) => r.classList.remove("up"));
  say(`<span class="add">Apply complete! Resources: ${total} added, 0 changed, 0 destroyed.</span>`);
}
async function destroy() {
  const id = ++run;
  home.classList.add("pending", "gone");
  say(`Plan: 0 to add, 0 to change, <span class="cut">${total} to destroy</span>.`);
  Sky.cover(0);
  await Promise.all(boards().map(([el, , delay]) => sweep(el, { text: "", delay, steps: 2 })));
  if (id === run) say(`<span class="cut">Destroy complete! Resources: ${total} destroyed.</span> Run apply to bring everything back.`);
}
const IDEAS = [
  ["plan", "show what would change"],
  ["apply", "build the board"],
  ["destroy", "tear it all down"],
  ["state list", "list every section"],
  [`state show ${views[0].id}`, "open a section, any name works"],
  ["output", "resume and contact links"],
];
const COMMANDS = {
  apply, destroy,
  plan: () => {
    const up = !home.classList.contains("gone");
    say(up ? "No changes. Your infrastructure matches the configuration."
      : `${views.map((v) => `<span class="add">+</span> ${v.dataset.type}.${v.id}`).join("\n")}\nPlan: <span class="add">${total} to add</span>, 0 to change, 0 to destroy.`);
  },
  "state list": () => say(views.map((v) => `${v.dataset.type}.${v.id}`).join("\n")),
  output: () => say(`resume   = ${link(S.resumeUrl, S.resumeUrl)}\n${(S.contact || []).map((c) => `${esc(c.label).padEnd(8)} = ${link(c.href, c.text)}`).join("\n")}`),
  help: () => say(IDEAS.map(([cmd, what]) => `${cmd.padEnd(22)} ${what}`).join("\n")),
};
const exec = (text) => {
  const cmd = text.trim().toLowerCase().replace(/^terraform\s+/, "").replace(/\s+/g, " ") || "help";
  const target = cmd.match(/^state show (?:\w+\.)?(\w+)$/);
  if (target && viewFor(`#${target[1]}`)) location.hash = target[1];
  else if (Object.hasOwn(COMMANDS, cmd)) COMMANDS[cmd]();
  else say(`Terraform has no command named "${esc(cmd)}". Type help to see the commands.`);
};
const cmd = $("#cmd");
const ideas = $("#ideas");
ideas.innerHTML = IDEAS.map(([c, what]) => `<li><button type="button" data-cmd="${c}"><code>${c}</code><span>${what}</span></button></li>`).join("");
const openIdeas = (on) => {
  if (on && !ideas.classList.contains("open")) ideas.scrollIntoView({ block: "nearest", behavior: calm.matches ? "auto" : "smooth" });
  ideas.classList.toggle("open", on);
};
cmd.addEventListener("focus", () => openIdeas(true));
cmd.addEventListener("click", () => openIdeas(true));
cmd.addEventListener("input", () => openIdeas(true));
$(".field").addEventListener("focusout", (e) => $(".field").contains(e.relatedTarget) || openIdeas(false));
$(".field").addEventListener("keydown", (e) => {
  if (e.key === "Escape") return cmd.focus(), openIdeas(false);
  const step = { ArrowDown: 1, ArrowUp: -1 }[e.key];
  if (!step || !ideas.classList.contains("open")) return;
  e.preventDefault();
  const stops = [cmd, ...$$("button", ideas)];
  stops[(stops.indexOf(document.activeElement) + step + stops.length) % stops.length].focus();
});
ideas.addEventListener("mousedown", (e) => e.preventDefault()); // Safari does not focus buttons, so keep focus in the field until the click lands
$("#cli").addEventListener("submit", (e) => {
  e.preventDefault();
  exec(cmd.value);
  cmd.value = "";
  openIdeas(false);
});
$$("[data-cmd]").forEach((b) => b.addEventListener("click", () => {
  if (ideas.contains(b)) cmd.focus(), openIdeas(false);
  exec(b.dataset.cmd);
}));

/* ---------- start ---------- */

show(viewFor(location.hash));
if (current) Sky.cover(1);
else apply();
