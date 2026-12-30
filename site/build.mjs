// Writes index.html and work/<slug>/index.html from content.mjs. No dependencies: node site/build.mjs
import { mkdirSync, writeFileSync } from "node:fs"
import { dirname, join } from "node:path"
import { fileURLToPath } from "node:url"
import { person, home, experience, education, skills, projects } from "./content.mjs"

const root = join(dirname(fileURLToPath(import.meta.url)), "..")
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c])
const paras = (list = []) => list.map((t) => `<p>${esc(t)}</p>`).join("\n")
const facts = (rows) => `<dl class="facts">${rows.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>`

const page = ({ up, title, description, body }) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="icon" type="image/png" sizes="48x48" href="${up}assets/images/favicon-48.png">
<link rel="apple-touch-icon" href="${up}assets/images/apple-touch-icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Mona+Sans:wght@400;500;600&display=swap">
<link rel="stylesheet" href="${up}css/site.css">
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="top wrap">
<a class="top__name" href="${up || "./"}">${esc(person.name)}</a>
<nav aria-label="Main">
<a href="${up}#projects">Projects</a>
<a href="${up}#experience">Experience</a>
<a href="${up}#education">Education</a>
<a href="${up}${person.cv}">CV (PDF)</a>
</nav>
</header>
<main id="main">
${body}
</main>
<footer class="foot">
<div class="wrap">
<h2>Contact</h2>
<p><a href="mailto:${person.email}">${person.email}</a></p>
<p class="foot__links"><a href="${person.linkedin}">LinkedIn</a> <a href="${person.github}">GitHub</a> <a href="${up}${person.cv}">CV (PDF)</a></p>
</div>
</footer>
</body>
</html>
`

const thumb = (p, up) =>
    p.thumbs
        ? `<div class="row__pic row__pic--phones" role="img" aria-label="${esc(p.thumbAlt)}">${p.thumbs.map((s) => `<img src="${up}${s}" alt="" loading="lazy">`).join("")}</div>`
        : `<div class="row__pic"><img src="${up}${p.thumb}" alt="${esc(p.thumbAlt)}" loading="lazy"></div>`

const media = (f, up) =>
    f.video
        ? `<video controls muted playsinline preload="none" poster="${up}${f.video}.jpg" aria-label="${esc(f.alt)}"><source src="${up}${f.video}.mp4" type="video/mp4"></video>`
        : `<a class="zoom" href="${up}${f.img}"><img src="${up}${f.img}" alt="${esc(f.alt)}. Opens full size." loading="lazy"></a>`
const figure = (f, up, cls = "") => `<figure class="${[cls, f.wide && "is-wide"].filter(Boolean).join(" ")}">${media(f, up)}<figcaption>${esc(f.caption)}</figcaption></figure>`

const table = (t) => `<div class="table" tabindex="0" role="region" aria-label="${esc(t.caption || t.head.join(", "))}"><table>${t.caption ? `<caption>${esc(t.caption)}</caption>` : ""}<thead><tr>${t.head.map((h) => `<th scope="col">${esc(h)}</th>`).join("")}</tr></thead><tbody>${t.rows.map((r) => `<tr>${r.map((c, i) => (i ? `<td data-label="${esc(t.head[i])}">${esc(c)}</td>` : `<th scope="row">${esc(c)}</th>`)).join("")}</tr>`).join("")}</tbody></table></div>`

const bars = (b) => `<table class="bars"><caption>${esc(b.caption)}</caption><thead class="sr"><tr><th scope="col">Cue</th><th scope="col">Students</th></tr></thead><tbody>${b.rows.map(([k, n]) => `<tr><th scope="row">${esc(k)}</th><td><span class="bar" style="width:${((n / b.total) * 82).toFixed(1)}%"></span><span class="bar__n">${n}</span></td></tr>`).join("")}</tbody></table>`

const section = (s, up) => `<section class="part">
<h2>${esc(s.h)}</h2>
<div class="part__body">
${s.p ? `<div class="prose">${paras(s.p)}</div>` : ""}
${s.list ? `<ul class="prose">${s.list.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>` : ""}
${s.bars ? bars(s.bars) : ""}
${s.table ? table(s.table) : ""}
${s.figs ? `<div class="figs">${s.figs.map((f) => figure(f, up)).join("")}</div>` : ""}
</div>
</section>`

/* ---------- home ---------- */
const index = page({
    up: "",
    title: `${person.name}, academic portfolio`,
    description: home.intro[0],
    body: `<section class="hero wrap">
<div class="hero__copy">
<h1>${esc(home.title)}</h1>
<div class="prose">${paras(home.intro)}</div>
</div>
<img class="hero__me" src="assets/images/about/cutouts/me.webp" width="966" height="937" alt="Portrait of Turiya Joshi">
${facts(home.facts)}
</section>
<section class="wrap" id="projects">
<h2 class="h-sec">Projects, by the question each one asks</h2>
<ol class="rows">
${projects.map((p, i) => `<li class="row${i ? "" : " row--lead"}"><a href="work/${p.slug}/">
${thumb(p, "")}
<div class="row__copy">
<h3>${esc(p.question)}</h3>
<p class="row__name"><b>${esc(p.name)}</b> <span>${esc(p.kind)}</span></p>
<p>${esc(p.summary)}</p>
<p class="row__how">${esc(p.methods)}</p>
</div></a></li>`).join("\n")}
</ol>
</section>
<section class="ahead">
<div class="wrap">
<h2 class="h-sec">${esc(home.next.title)}</h2>
<div class="prose">${paras(home.next.text)}</div>
</div>
</section>
<section class="wrap" id="experience">
<h2 class="h-sec">Experience</h2>
<ul class="cv">
${experience.map((e) => `<li><p class="cv__when">${esc(e.when)}</p><div><h3>${esc(e.role)}</h3><p class="cv__place">${esc(e.place)}</p><p>${esc(e.text)}</p>${e.points ? `<ul>${e.points.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>` : ""}${e.link ? `<p><a href="${e.link[1]}">${esc(e.link[0])}</a></p>` : ""}</div></li>`).join("\n")}
</ul>
</section>
<section class="wrap" id="education">
<h2 class="h-sec">Education and training</h2>
<ul class="cv">
${education.map((e) => `<li><p class="cv__when">${esc(e.when)}</p><div><h3>${esc(e.what)}</h3><p class="cv__place">${esc(e.where)}</p>${e.text ? `<p>${esc(e.text)}</p>` : ""}</div></li>`).join("\n")}
</ul>
</section>
<section class="wrap" id="skills">
<h2 class="h-sec">Skills</h2>
<dl class="skills">${skills.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>
</section>`,
})
writeFileSync(join(root, "index.html"), index)

/* ---------- projects ---------- */
projects.forEach((p, i) => {
    const up = "../../"
    const next = projects[(i + 1) % projects.length]
    const html = page({
        up,
        title: `${p.name}, ${person.name}`,
        description: p.summary,
        body: `<article class="wrap case">
<header class="case__head">
<h1>${esc(p.question)}</h1>
<p class="lead"><b>${esc(p.name)}.</b> ${esc(p.summary)}</p>
${facts(p.facts)}
${p.note ? `<p class="note">${esc(p.note)}</p>` : ""}
</header>
${p.hero ? figure(p.hero, up, "case__hero") : ""}
${p.phones ? `<div class="phones">${p.phones.map((f) => figure(f, up)).join("")}</div>` : ""}
<section class="short" aria-labelledby="short">
<h2 id="short">In short</h2>
<dl>${p.short.map(([k, v]) => `<div${k === "Finding" ? ' class="is-key"' : ""}><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>
${p.link ? `<p><a href="${esc(p.link[1])}">${esc(p.link[0])}</a></p>` : ""}
</section>
${p.sections.map((s) => section(s, up)).join("\n")}
${p.references ? `<section class="part"><h2>References</h2><div class="part__body"><ul class="refs">${p.references.map(([t, u]) => `<li>${esc(t)} <a href="${esc(u)}">${esc(u)}</a></li>`).join("")}</ul></div></section>` : ""}
<nav class="next" aria-label="More projects"><p>Next project: ${esc(next.name)}</p><a href="../${next.slug}/">${esc(next.question)}</a><p><a href="${up}#projects">All projects</a></p></nav>
</article>`,
    })
    mkdirSync(join(root, "work", p.slug), { recursive: true })
    writeFileSync(join(root, "work", p.slug, "index.html"), html)
})
console.log(`Built the home page and ${projects.length} project pages.`)
