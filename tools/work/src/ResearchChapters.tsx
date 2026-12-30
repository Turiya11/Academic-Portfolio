// Research, laid out in full: one chapter after another, each opening with what I read in the data (narratives.mjs).
// A chapter's content is a list of blocks; see the Block type for what each one draws.
// Any text can mark a key point as ==like this==: it shows bold, on a highlighter mark.
import * as React from "react"
import Avatar, { type Face } from "./Avatar"
import { Loops, type Loop } from "./SystemDiagrams"

type Persona = {
    name: string
    role: string
    face?: Face | Face[] // an illustrated face, or two for a couple
    meta?: string
    quote?: string
    traits?: string[]
    background?: string[]
    pain?: string[]
    goals?: string[]
    needs?: string[]
    columns?: { t: string; items: string[] }[] // any other headings, such as an empathy map
}
export type Block = {
    h?: string // sub-heading
    p?: string // one short paragraph
    stats?: { n: string; l: string }[]
    cards?: { t: string; items: string[] }[]
    table?: { head: string[]; rows: string[][]; hl?: number; tag?: string } // hl: a row to pick out, tag: a badge on it
    image?: { src: string; alt: string; caption?: string }
    quote?: string
    note?: string
    persona?: Persona
    loops?: Loop[] // causal loop diagrams, drawn live
}
export type Chapter = { title: string; hint: string; blocks: Block[] }

const CSS = `
.rf{--t-body:17px;--t-small:15px;display:flex;flex-direction:column;gap:clamp(56px,6vw,88px)}
.rf-toc{display:flex;flex-wrap:wrap;gap:8px 22px;margin:0 0 -24px;padding:0;list-style:none;font-size:var(--t-small);font-weight:600}
.cs .rf-toc a{color:var(--ink);text-decoration:underline;text-decoration-color:var(--ai);text-underline-offset:4px}
.rf-ch{display:flex;flex-direction:column;gap:18px;scroll-margin-top:32px}
.rf-ch > h3{margin:0;padding-top:22px;border-top:2px solid color-mix(in srgb,var(--ai) 40%,transparent);font-size:var(--t-h2);font-weight:600;letter-spacing:var(--ls-h2);line-height:1.2}
.rf-read{display:flex;flex-direction:column;gap:12px;margin-bottom:8px}
.rf-read p{margin:0;max-width:72ch;font-size:18px;line-height:1.65;color:var(--ink)}
.rf-ch h4{display:flex;align-items:center;gap:10px;margin:12px 0 -6px;font-size:var(--t-label);font-weight:600;letter-spacing:var(--ls-caps);text-transform:uppercase;color:var(--ai)}
.rf-ch h4:before{content:'';flex:none;width:18px;height:2px;border-radius:2px;background:currentColor}
.rf-ch > h4:first-child{margin-top:0}
.rf-p{margin:0;font-size:var(--t-body);font-weight:400;line-height:1.5;color:var(--soft)}
/* the highlighter: bold straight away, then the marker sweeps across */
mark.rf-hl{padding:0 .12em;margin:0 -.04em;border-radius:.25em;font-weight:600;color:var(--ink);background:linear-gradient(100deg,rgba(255,224,102,.0) 0,rgba(255,224,102,.85) .4em,rgba(255,214,79,.8) 100%) no-repeat 0 62%/0% 74%;-webkit-box-decoration-break:clone;box-decoration-break:clone;transition:background-size .9s cubic-bezier(.6,.05,.25,1);transition-delay:var(--hd,.6s)}
mark.rf-hl.on{background-size:100% 74%}
.rf-quote{position:relative;margin:0;padding:22px 26px 22px 70px;border-radius:18px;background:linear-gradient(120deg,color-mix(in srgb,var(--ai) 11%,#fff),#fdecef);font-size:var(--t-h3);font-weight:600;letter-spacing:var(--ls-h3);line-height:1.3;color:var(--ink);overflow:hidden}
.rf-quote:before{content:'\\201C';position:absolute;left:18px;top:2px;font:700 76px/1 Georgia,serif;color:var(--ai);opacity:.55}
.rf-note{display:flex;gap:10px;align-items:flex-start;margin:0;padding:12px 16px;border-radius:12px;background:rgba(30,35,60,.05);font-size:var(--t-small);font-weight:400;line-height:1.5;color:var(--soft)}
.rf-note:before{content:'i';flex:none;display:grid;place-items:center;width:18px;height:18px;margin-top:2px;border-radius:50%;background:color-mix(in srgb,var(--ai) 16%,#fff);color:var(--ai);font:700 11px/1 Georgia,serif}
.rf-stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:12px}
.rf-stat{position:relative;padding:18px;border-radius:16px;background:linear-gradient(160deg,#fff 40%,color-mix(in srgb,var(--ai) 9%,#fff));box-shadow:0 0 0 1px rgba(30,35,60,.07);overflow:hidden;transition:transform .25s,box-shadow .25s}
.rf-stat:hover{transform:translateY(-2px);box-shadow:0 0 0 1px color-mix(in srgb,var(--ai) 30%,transparent),0 14px 26px -18px color-mix(in srgb,var(--ai) 70%,transparent)}
.rf-stat b{display:block;font-size:var(--t-h2);font-weight:600;letter-spacing:var(--ls-h2);line-height:1.05;color:var(--ai);font-variant-numeric:tabular-nums}
.rf-stat span{display:block;margin-top:8px;font-size:var(--t-small);font-weight:400;line-height:1.5;color:var(--soft)}
.rf-cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:12px}
.rf-card{position:relative;padding:18px 18px 16px;border-radius:16px;background:#fff;box-shadow:0 0 0 1px rgba(30,35,60,.07);overflow:hidden;transition:transform .25s,box-shadow .25s}
.rf-card:before{content:'';position:absolute;left:0;top:0;right:0;height:4px;background:linear-gradient(90deg,var(--c1),var(--c2))}
.rf-card:hover{transform:translateY(-3px);box-shadow:0 0 0 1px rgba(30,35,60,.09),0 18px 30px -22px rgba(30,35,60,.45)}
.rf-card:nth-child(5n+1){--c1:#ff9fbb;--c2:#a98bff}
.rf-card:nth-child(5n+2){--c1:#7cc4ff;--c2:#5fd8b4}
.rf-card:nth-child(5n+3){--c1:#ffd24d;--c2:#ff9a6b}
.rf-card:nth-child(5n+4){--c1:#b8a2ff;--c2:#ff8fbf}
.rf-card:nth-child(5n+5){--c1:#86d97a;--c2:#63b4ee}
.rf-card b{display:block;margin-bottom:10px;font-size:var(--t-body);font-weight:600;line-height:1.25}
.rf-card ul{margin:0;padding:0;list-style:none;display:flex;flex-direction:column;gap:7px;font-size:var(--t-small);font-weight:400;line-height:1.5;color:var(--soft)}
.rf-card li{position:relative;padding-left:16px}
.rf-card li:before{content:'';position:absolute;left:1px;top:.62em;width:6px;height:6px;border-radius:50%;background:var(--c2)}
.rf-tablewrap{overflow-x:auto;border-radius:16px;box-shadow:0 0 0 1px rgba(30,35,60,.09)}
.rf-table{width:100%;min-width:640px;border-collapse:collapse;background:#fff;font-size:var(--t-small);font-weight:400;line-height:1.5}
.rf-table th{padding:11px 14px;text-align:left;font-size:var(--t-label);font-weight:600;letter-spacing:var(--ls-caps);text-transform:uppercase;color:var(--quiet);background:rgba(30,35,60,.04)}
.rf-table td{padding:12px 14px;vertical-align:top;border-top:1px solid rgba(30,35,60,.08);color:var(--soft);transition:background .2s}
.rf-table tbody tr:hover td{background:rgba(30,35,60,.025)}
.rf-table td:first-child{font-weight:600;color:var(--ink)}
.rf-table tr.rf-pick td{background:color-mix(in srgb,var(--ai) 9%,#fff);color:var(--ink);border-top-color:color-mix(in srgb,var(--ai) 30%,transparent)}
.rf-table tr.rf-pick + tr td{border-top-color:color-mix(in srgb,var(--ai) 30%,transparent)}
.rf-table tr.rf-pick td:first-child{box-shadow:inset 4px 0 0 var(--ai);color:var(--ai)}
.rf-table tr.rf-pick:hover td{background:color-mix(in srgb,var(--ai) 13%,#fff)}
.rf-tag{display:inline-block;margin:0 0 0 8px;padding:2px 9px;border-radius:999px;background:var(--ai);color:#fff;font-size:11px;font-weight:600;letter-spacing:.04em;line-height:1.6;vertical-align:1px;white-space:nowrap}
.rf-dots{display:inline-flex;gap:4px;vertical-align:-1px}
.rf-dots i{width:11px;height:11px;border-radius:50%;background:rgba(30,35,60,.12)}
.rf-dots i.f{background:color-mix(in srgb,var(--ai) 55%,#5b5470)}
.rf-pick .rf-dots{gap:7px}
.rf-pick .rf-dots i.f{background:var(--ai);box-shadow:0 0 0 3px color-mix(in srgb,var(--ai) 18%,transparent)}
.rf-meter{display:flex;align-items:center;gap:10px;min-width:130px}
.rf-meter span{flex:1;height:8px;border-radius:99px;background:rgba(30,35,60,.08);overflow:hidden}
.rf-meter span i{display:block;height:100%;width:0;border-radius:inherit;background:linear-gradient(90deg,color-mix(in srgb,var(--ai) 55%,#fff),var(--ai));transition:width 1s cubic-bezier(.2,.9,.25,1) .2s}
.rf-meter.on span i{width:var(--v)}
.rf-meter b{flex:none;min-width:3ch;font-weight:600;color:var(--ink);font-variant-numeric:tabular-nums}
.rf-img{margin:0;display:flex;flex-direction:column;gap:8px}
.rf-img a{display:block;border-radius:16px;overflow:hidden;background:#fff;box-shadow:0 0 0 1px rgba(30,35,60,.08)}
.rf-img img{display:block;width:100%;height:auto;transition:transform .5s cubic-bezier(.2,.9,.25,1)}
.rf-img a:hover img{transform:scale(1.015)}
.rf-img figcaption{font-size:var(--t-small);font-weight:400;color:var(--quiet)}
/* persona: who they are on the left, and tabs for what they need on the right */
.rf-person{display:grid;grid-template-columns:minmax(0,.9fr) minmax(0,1.4fr);border-radius:22px;background:#fff;box-shadow:0 0 0 1px rgba(30,35,60,.07),0 22px 40px -32px rgba(30,35,60,.5);overflow:hidden}
.rf-p-who{position:relative;display:flex;flex-direction:column;gap:14px;padding:clamp(18px,2.2vw,28px);background:linear-gradient(165deg,color-mix(in srgb,var(--ai) 12%,#fff),#fbf7f2)}
.rf-p-top{display:flex;align-items:center;gap:clamp(12px,1.6vw,18px)}
.rf-faces{flex:none;display:flex}
.rf-faces .av{display:block;width:clamp(68px,7.4vw,92px);height:auto;border-radius:50%;box-shadow:0 0 0 4px #fff,0 10px 22px -12px rgba(30,35,60,.5);transition:transform .45s cubic-bezier(.3,1.6,.5,1)}
.rf-faces .av + .av{margin-left:-18px}
.rf-person:hover .rf-faces .av{transform:translateY(-3px) rotate(-5deg)}
.rf-person:hover .rf-faces .av + .av{transform:translateY(-3px) rotate(5deg)}
.rf-p-id{display:flex;flex-direction:column;gap:4px;min-width:0}
.rf-p-id b{font-size:var(--t-h3);font-weight:600;letter-spacing:var(--ls-h3);line-height:1.2}
.rf-p-id em{align-self:flex-start;padding:3px 10px;border-radius:9px;background:var(--ai);color:#fff;font-size:12px;font-weight:600;font-style:normal;line-height:1.5}
.rf-p-id span{margin-top:2px;font-size:var(--t-small);font-weight:400;line-height:1.45;color:var(--quiet)}
.rf-bubble{position:relative;margin:4px 0 0;padding:14px 16px;border-radius:16px;background:#fff;font-size:var(--t-body);font-weight:500;line-height:1.35;color:var(--ink);box-shadow:0 10px 24px -18px rgba(30,35,60,.5)}
.rf-bubble:before{content:'';position:absolute;left:30px;top:-7px;width:14px;height:14px;background:#fff;transform:rotate(45deg);border-radius:3px 0 0 0}
.rf-traits{display:flex;flex-wrap:wrap;gap:6px;margin-top:auto}
.rf-traits i{padding:4px 11px;border-radius:999px;background:rgba(255,255,255,.85);box-shadow:0 0 0 1px rgba(30,35,60,.08);font-size:var(--t-label);font-weight:500;font-style:normal;color:var(--soft);transition:transform .2s,background .2s}
.rf-traits i:hover{transform:translateY(-2px);background:#fff}
.rf-p-what{display:flex;flex-direction:column;gap:14px;min-width:0;padding:clamp(18px,2.2vw,28px)}
.rf-groups{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:20px;padding:clamp(18px,2.2vw,28px);align-content:start}
.rf-ch .rf-groups h4{margin:0 0 10px;color:var(--ink);letter-spacing:0;text-transform:none;font-size:var(--t-small)}
.rf-ch .rf-groups h4:before{width:8px;height:8px;border-radius:50%;background:var(--k)}
.rf-groups ul{margin:0;padding:0 0 0 18px;display:flex;flex-direction:column;gap:7px;font-size:var(--t-small);line-height:1.5;color:var(--soft)}
@media (max-width:760px){
  .rf-ch{scroll-margin-top:84px}
  .rf-person{grid-template-columns:1fr}
  .rf-quote{padding-left:56px}
  .rf-quote:before{left:14px;font-size:60px}
}
@media (prefers-reduced-motion:reduce){.rf-card,.rf-stat,.rf-faces .av{transition:none}}
`

// ==key point== → a highlighted, bold run
function rich(s: string): React.ReactNode {
    if (!s.includes("==")) return s
    return s.split(/==(.+?)==/g).map((x, i) =>
        i % 2 ? (
            <mark className="rf-hl on" key={i}>
                {x}
            </mark>
        ) : (
            x
        ),
    )
}

// table cells: "●●○" draws as dots, "83%" as a bar, anything else as text
function cell(c: string): React.ReactNode {
    if (/^[●○]+$/.test(c)) {
        const full = [...c].filter((x) => x === "●").length
        return (
            <span className="rf-dots" role="img" aria-label={`${full} of ${c.length}`}>
                {[...c].map((x, i) => (
                    <i key={i} className={x === "●" ? "f" : undefined} />
                ))}
            </span>
        )
    }
    if (/^\d{1,3}%$/.test(c))
        return (
            <span className="rf-meter on" style={{ "--v": c } as React.CSSProperties}>
                <span aria-hidden="true">
                    <i />
                </span>
                <b>{c}</b>
            </span>
        )
    return rich(c)
}

// colour for each kind of persona list
const kind = (t: string) =>
    /pain|frustr|break/i.test(t) ? "#e8607a" : /goal/i.test(t) ? "var(--ai)" : /need/i.test(t) ? "#2ba58a" : /feel/i.test(t) ? "#e79a2f" : /say|think/i.test(t) ? "#4f8fe0" : "#7a7f93"

function PersonaCard({ p }: { p: Persona }) {
    const groups = (
        [
            ["Family background", p.background],
            ["Pain points", p.pain],
            ["Goals", p.goals],
            ["Needs", p.needs],
            ...(p.columns ?? []).map((c) => [c.t, c.items] as const),
        ] as (readonly [string, string[] | undefined])[]
    ).filter((g): g is readonly [string, string[]] => !!g[1]?.length)
    const faces = p.face ? ([] as Face[]).concat(p.face) : []
    return (
        <article className="rf-person">
            <div className="rf-p-who">
                <div className="rf-p-top">
                    {faces.length ? (
                        <span className="rf-faces">
                            {faces.map((f, i) => (
                                <Avatar key={i} face={f} size={92} />
                            ))}
                        </span>
                    ) : null}
                    <div className="rf-p-id">
                        <b>{p.name}</b>
                        <em>{p.role}</em>
                        {p.meta ? <span>{p.meta}</span> : null}
                    </div>
                </div>
                {p.quote ? <blockquote className="rf-bubble">{rich(p.quote)}</blockquote> : null}
                {p.traits?.length ? (
                    <div className="rf-traits">
                        {p.traits.map((t) => (
                            <i key={t}>{t}</i>
                        ))}
                    </div>
                ) : null}
            </div>
            <div className="rf-groups">
                {groups.map(([t, items]) => (
                    <div key={t} style={{ "--k": kind(t) } as React.CSSProperties}>
                        <h4>{t}</h4>
                        <ul>
                            {items.map((x) => (
                                <li key={x}>{rich(x)}</li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>
        </article>
    )
}

function Blocks({ blocks }: { blocks: Block[] }) {
    return (
        <>
            {blocks.map((b, i) => (
                <React.Fragment key={i}>
                    {b.h ? <h4>{b.h}</h4> : null}
                    {b.p ? <p className="rf-p">{rich(b.p)}</p> : null}
                    {b.quote ? <p className="rf-quote">{rich(b.quote)}</p> : null}
                    {b.stats ? (
                        <div className="rf-stats">
                            {b.stats.map((s) => (
                                <div className="rf-stat" key={s.l}>
                                    <b>{s.n}</b>
                                    <span>{rich(s.l)}</span>
                                </div>
                            ))}
                        </div>
                    ) : null}
                    {b.cards ? (
                        <div className="rf-cards">
                            {b.cards.map((c, n) => (
                                <div className="rf-card" key={c.t} style={{ "--i": n } as React.CSSProperties}>
                                    <b>{c.t}</b>
                                    <ul>
                                        {c.items.map((x) => (
                                            <li key={x}>{rich(x)}</li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>
                    ) : null}
                    {b.table ? (
                        <div className="rf-tablewrap" tabIndex={0} role="region" aria-label="Table">
                            <table className="rf-table">
                                <thead>
                                    <tr>
                                        {b.table.head.map((h) => (
                                            <th key={h} scope="col">
                                                {h}
                                            </th>
                                        ))}
                                    </tr>
                                </thead>
                                <tbody>
                                    {b.table.rows.map((r, k) => (
                                        <tr key={r[0]} className={k === b.table!.hl ? "rf-pick" : undefined}>
                                            {r.map((c, n) => (
                                                <td key={n}>
                                                    {cell(c)}
                                                    {n === 0 && k === b.table!.hl && b.table!.tag ? <span className="rf-tag">{b.table!.tag}</span> : null}
                                                </td>
                                            ))}
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    ) : null}
                    {b.image ? (
                        <figure className="rf-img">
                            <a href={b.image.src} target="_blank" rel="noreferrer">
                                <img src={b.image.src} alt={b.image.alt} loading="lazy" decoding="async" />
                            </a>
                            {b.image.caption ? <figcaption>{b.image.caption}</figcaption> : null}
                        </figure>
                    ) : null}
                    {b.loops ? (
                        <div>
                            <Loops loops={b.loops} />
                        </div>
                    ) : null}
                    {b.persona ? (
                        <div>
                            <PersonaCard p={b.persona} />
                        </div>
                    ) : null}
                    {b.note ? <p className="rf-note">{rich(b.note)}</p> : null}
                </React.Fragment>
            ))}
        </>
    )
}

// the order an argument is built in, and the name each chapter goes by on the page
const ORDER: [string, string, string][] = [
    ["Primary & secondary research data", "Primary and secondary data", "data"],
    ["Competitive analysis", "Competitive analysis", "alternatives"],
    ["User pain points", "Pain points", "pain-points"],
    ["User persona", "Personas", "personas"],
    ["System mapping", "System map", "system"],
    ["Key insights", "Insights", "insights"],
    ["Car and wheel ergonomics", "Car and wheel ergonomics", "ergonomics"],
]

export default function ResearchChapters({ chapters, read }: { chapters: Chapter[]; read?: Record<string, string[]> }) {
    const list = ORDER.flatMap(([from, title, id]) => {
        const c = chapters.find((x) => x.title === from)
        return c ? [{ ...c, id, title, read: read?.[id] }] : []
    })
    return (
        <div className="rf">
            <style>{CSS}</style>
            <ul className="rf-toc" aria-label="Chapters">
                {list.map((c) => (
                    <li key={c.id}>
                        <a href={`#${c.id}`}>{c.title}</a>
                    </li>
                ))}
            </ul>
            {list.map((c) => (
                <article className="rf-ch" id={c.id} key={c.id} aria-labelledby={`${c.id}-h`}>
                    <h3 id={`${c.id}-h`}>{c.title}</h3>
                    {c.read ? (
                        <div className="rf-read">
                            {c.read.map((t) => (
                                <p key={t}>{t}</p>
                            ))}
                        </div>
                    ) : null}
                    <Blocks blocks={c.blocks} />
                </article>
            ))}
        </div>
    )
}
