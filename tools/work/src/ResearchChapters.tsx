// A chapter of research, laid out in full: it opens with what I read in the data (narratives.mjs), then its tables and figures.
// A chapter's content is a list of blocks; see the Block type for what each one draws.
// Any text can mark a key point as ==like this==: it shows bold. Tables and figures number themselves (src/Paper.tsx).
import * as React from "react"
import Figure from "./Figure.tsx"
import type { Shot } from "./Build"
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
.rf{display:flex;flex-direction:column;gap:20px;scroll-margin-top:32px}
.rf h4,.pp h4{margin:16px 0 -4px;font-size:var(--t-h4);font-weight:600;line-height:1.35;color:var(--ink)}
.rf-p{margin:0;max-width:72ch;font-size:var(--t-prose);line-height:1.6;color:var(--soft)}
mark.rf-hl{background:none;font-weight:600;color:var(--ink)}
.rf-quote{margin:4px 0;max-width:34ch;font-size:clamp(24px,2.5vw,32px);font-weight:500;letter-spacing:-.02em;line-height:1.25;color:var(--ink);text-wrap:balance}
.rf-quote mark.rf-hl{font-weight:inherit;color:var(--ai)}
.rf-note{margin:0;max-width:72ch;font-size:var(--t-body);line-height:1.5;color:var(--soft)}
/* figures share one pane of glass, split by hairlines */
.rf-stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));border-radius:20px;overflow:hidden;background:var(--glass);border:1px solid var(--edge);box-shadow:var(--glass-shadow)}
.rf-stat{padding:20px 22px;box-shadow:-1px -1px 0 rgba(30,35,60,.09)}
.rf-stat b{display:block;font-size:var(--t-h2);font-weight:600;letter-spacing:var(--ls-h2);line-height:1.05;color:var(--ai);font-variant-numeric:tabular-nums}
.rf-stat span{display:block;margin-top:8px;font-size:var(--t-body);line-height:1.5;color:var(--soft)}
.rf-cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:14px}
/* no card left alone on the last row */
@media (min-width:1041px){.rf-cards.n4{grid-template-columns:repeat(4,minmax(0,1fr))}.rf-cards.n5{grid-template-columns:repeat(6,minmax(0,1fr))}.rf-cards.n5>*{grid-column:span 2}.rf-cards.n5>:nth-child(n+4){grid-column:span 3}}
.rf-card{padding:20px 22px;border-radius:20px;background:var(--glass);border:1px solid var(--edge);box-shadow:var(--glass-shadow)}
.rf-card b{display:block;margin-bottom:10px;font-size:var(--t-h4);font-weight:600;line-height:1.3}
.rf-card ul{margin:0;padding:0 0 0 18px;display:flex;flex-direction:column;gap:7px;font-size:var(--t-body);line-height:1.5;color:var(--soft)}
.rf-card li::marker{color:var(--ai)}
.rf-tablewrap{overflow-x:auto}
.rf-table{width:100%;min-width:640px;border-collapse:collapse;font-size:var(--t-body);font-weight:400;line-height:1.5}
.rf-table th{padding:11px 14px;text-align:left;font-size:var(--t-label);font-weight:600;color:var(--ink);border-top:1.5px solid var(--ink)}
.rf-table td{padding:12px 14px;vertical-align:top;border-top:1px solid rgba(30,35,60,.08);color:var(--soft);transition:background .2s}
.rf-table tbody tr:last-child td{border-bottom:1.5px solid var(--ink)}
.rf-table td:first-child{font-weight:600;color:var(--ink)}
.rf-table tr.rf-pick td{background:color-mix(in srgb,var(--ai) 9%,#fff);color:var(--ink);border-top-color:color-mix(in srgb,var(--ai) 30%,transparent)}
.rf-table tr.rf-pick + tr td{border-top-color:color-mix(in srgb,var(--ai) 30%,transparent)}
.rf-table tr.rf-pick td:first-child{box-shadow:inset 4px 0 0 var(--ai);color:var(--ai)}
.rf-table tr.rf-pick:hover td{background:color-mix(in srgb,var(--ai) 13%,#fff)}
.rf-tag{display:inline-block;margin:0 0 0 8px;padding:2px 9px;border-radius:999px;background:var(--ai);color:#fff;font-size:var(--t-label);font-weight:600;line-height:1.45;vertical-align:1px;white-space:nowrap}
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
.rf-img button{display:block;width:100%;padding:0;border:0;cursor:zoom-in;border-radius:16px;overflow:hidden;background:#fff;box-shadow:0 0 0 1px rgba(30,35,60,.08)}
.fig-svg{display:block}.fig-svg svg{display:block;width:100%;height:auto}
.rf-img img{display:block;width:100%;height:auto;max-height:min(86vh,760px);object-fit:contain;transition:transform .5s cubic-bezier(.2,.9,.25,1)}
/* persona: who they are on the left, and tabs for what they need on the right */
.rf-person{display:grid;grid-template-columns:minmax(0,.9fr) minmax(0,1.4fr);border-radius:22px;background:var(--glass);border:1px solid var(--edge);box-shadow:var(--glass-shadow);overflow:hidden}
.rf-p-who{position:relative;display:flex;flex-direction:column;gap:14px;padding:clamp(18px,2.2vw,28px);background:color-mix(in srgb,var(--ai) 7%,transparent)}
.rf-p-top{display:flex;align-items:center;gap:clamp(12px,1.6vw,18px)}
.rf-faces{flex:none;display:flex}
.rf-faces .av{display:block;width:clamp(68px,7.4vw,92px);height:auto;border-radius:50%;box-shadow:0 0 0 4px #fff,0 10px 22px -12px rgba(30,35,60,.5);transition:transform .45s cubic-bezier(.3,1.6,.5,1)}
.rf-faces .av + .av{margin-left:-18px}
.rf-person:hover .rf-faces .av{transform:translateY(-3px) rotate(-5deg)}
.rf-person:hover .rf-faces .av + .av{transform:translateY(-3px) rotate(5deg)}
.rf-p-id{display:flex;flex-direction:column;gap:4px;min-width:0}
.rf-p-id b{font-size:var(--t-h3);font-weight:600;letter-spacing:var(--ls-h3);line-height:1.2}
.rf-p-id em{align-self:flex-start;padding:3px 10px;border-radius:9px;background:var(--ai);color:#fff;font-size:var(--t-label);font-weight:600;font-style:normal;line-height:1.5}
.rf-p-id span{margin-top:2px;font-size:var(--t-body);font-weight:400;line-height:1.45;color:var(--quiet)}
.rf-bubble{position:relative;margin:4px 0 0;padding:14px 16px;border-radius:16px;background:#fff;font-size:var(--t-h4);font-weight:500;line-height:1.35;color:var(--ink);box-shadow:0 10px 24px -18px rgba(30,35,60,.5)}
.rf-bubble:before{content:'';position:absolute;left:30px;top:-7px;width:14px;height:14px;background:#fff;transform:rotate(45deg);border-radius:3px 0 0 0}
.rf-traits{display:flex;flex-wrap:wrap;gap:6px;margin-top:auto}
.rf-traits i{padding:4px 11px;border-radius:999px;background:rgba(255,255,255,.85);box-shadow:0 0 0 1px rgba(30,35,60,.08);font-size:var(--t-label);font-weight:500;font-style:normal;color:var(--soft);transition:transform .2s,background .2s}
.rf-traits i:hover{transform:translateY(-2px);background:#fff}
.rf-p-what{display:flex;flex-direction:column;gap:14px;min-width:0;padding:clamp(18px,2.2vw,28px)}
.rf-groups{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:20px;padding:clamp(18px,2.2vw,28px);align-content:start}
.rf .rf-groups h4{margin:0 0 10px;color:var(--ink);letter-spacing:0;text-transform:none;font-size:var(--t-h4)}
.rf .rf-groups h4:before{content:"";display:inline-block;margin-right:8px;vertical-align:1px;width:8px;height:8px;border-radius:50%;background:var(--k)}
.rf-groups ul{margin:0;padding:0 0 0 18px;display:flex;flex-direction:column;gap:7px;font-size:var(--t-body);line-height:1.5;color:var(--soft)}
.rf-table th:first-child,.rf-table td:first-child{padding-left:0}
.rf-table tr.rf-pick td:first-child{padding-left:14px}
@media (max-width:760px){
  .rf{scroll-margin-top:84px}
  .rf-person{grid-template-columns:1fr}
}
@media (prefers-reduced-motion:reduce){.rf-faces .av{transition:none}}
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

// a block that is only a table, an image or loops wears its heading as the caption
const captioned = (b: Block) => !!(b.table || b.image || b.loops) && !b.p

export function Blocks({ blocks, name }: { blocks: Block[]; name?: string }) {
    const openFigure = React.useContext(OpenFigure)
    return (
        <>
            {blocks.map((b, i) => (
                <React.Fragment key={i}>
                    {b.h && !captioned(b) ? <h4>{b.h}</h4> : null}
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
                        <div className={`rf-cards n${b.cards.length}`}>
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
                                <caption className="pp-tcap">{(captioned(b) && b.h) || name}</caption>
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
                        <figure className="rf-img pp-fig">
                            <button type="button" aria-haspopup="dialog" onClick={() => openFigure([{ src: b.image!.src, label: b.image!.caption || b.h || b.image!.alt }], 0)}>
                                <Figure src={b.image.src} alt={b.image.alt} loading="lazy" decoding="async" />
                            </button>
                            <figcaption>{b.image.caption || b.h || b.image.alt}</figcaption>
                        </figure>
                    ) : null}
                    {b.loops ? (
                        <figure className="pp-fig">
                            <Loops loops={b.loops} />
                            <figcaption>{b.h || "Causal loops"}</figcaption>
                        </figure>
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

// the name each chapter goes by on the page
const NAMES: Record<string, [string, string]> = {
    "Primary & secondary research data": ["Primary and secondary data", "data"],
    "Competitive analysis": ["Competitive analysis", "alternatives"],
    "User pain points": ["Pain points", "pain-points"],
    "User persona": ["Personas", "personas"],
    "System mapping": ["System map", "system"],
    "Key insights": ["Insights", "insights"],
    "Car and wheel ergonomics": ["Car and wheel ergonomics", "ergonomics"],
}

// figures open in the page's own viewer (CaseStudy.tsx)
export const OpenFigure = React.createContext<(l: Shot[], i: number) => void>(() => {})

export const ChapterStyle = () => <style>{CSS}</style>

export function Prose({ text }: { text?: string[] }) {
    return text?.length ? (
        <div className="pp-prose">
            {text.map((t) => (
                <p key={t}>{t}</p>
            ))}
        </div>
    ) : null
}

// bare: the section around it already carries the heading
export default function ResearchChapter({ c, read, bare }: { c: Chapter; read?: Record<string, string[]>; bare?: boolean }) {
    const [title, id] = NAMES[c.title]
    return (
        <article className={bare ? "rf bare" : "rf"} id={bare ? undefined : id}>
            {bare ? null : <h3 className="pp-h3">{title}</h3>}
            <Prose text={read?.[id]} />
            <Blocks blocks={c.blocks} name={title} />
        </article>
    )
}
