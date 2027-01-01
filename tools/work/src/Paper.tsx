// The parts that make a case study read like a paper: numbered sections, numbered figures and tables, an abstract, the methods table,
// a finding followed through to a design, grouped notes on glass, the gap table and the annotated screens.
// Sections take their number from CaseStudy.tsx. Subsections, figures and tables count themselves in CSS, so nothing is numbered by hand.
import * as React from "react"
import { Shots, type Shot } from "./Build"

export type Method = { name: string; src: "Primary" | "Secondary"; kind: "Qualitative" | "Quantitative" | "Mixed"; n?: string; asked: string }
type Step = { step: string; did: string; out: string }
export type Methods = {
    statement: string
    used: Method[]
    forage: Step[] // gather and filter
    sense: Step[] // structure and decide
    chain?: { saw: string; means: string; could: string; did: string } // one finding from evidence to design
    zones?: [string, string] // plain names for the two halves
}
export type NoteGroup = { label: string; notes: string[] }
export type Gaps = { statement: string; rows: { gap: string; seen: string; fix: string; how: string }[]; note?: string; howLabel?: string } // howLabel: for a design that hasn't been tested, where "closes the gap" would claim too much
export type Role = { title: string; team: string; statement: string; did: { t: string; d: string }[]; decisions: { d: string; why: string }[]; own?: boolean; didTitle?: string; shared?: string } // own: on a team, these decisions were Turiya's; shared: the ones made together
export type Annotated = {
    title: string
    text: string
    caption: string
    status?: string // how far the design got (flows.mjs)
    more?: { caption: string; shots: Shot[] } // the screens around the annotated one (flows.mjs)
    phones?: boolean // several phone screens side by side
    screens: { src: string; alt: string; ratio?: number; marks: { x: number; y: number }[] }[] // where each number sits, as percentages
    notes: { t: string; what: string; why: string }[] // one per mark, in order
}

const CSS = `
.pp{--glass:linear-gradient(145deg,rgba(255,255,255,.72),rgba(255,255,255,.4));--glass-shadow:inset 0 1px 0 rgba(255,255,255,.9),0 20px 40px -30px rgba(50,60,150,.45);counter-reset:fig tbl}
.pp-sec{counter-reset:sub;display:flex;flex-direction:column;gap:clamp(22px,2.4vw,30px);scroll-margin-top:32px}
.pp-sec > * + .pp-block,.pp-sec > * + .bd-step,.pp-sec > * + .rf:not(.bare){margin-top:clamp(20px,3vw,40px)}
.pp-h2{display:flex;gap:.55em;margin:0;font-size:clamp(32px,3.4vw,46px);font-weight:600;letter-spacing:-.03em;line-height:1.1}
.pp-h2 span,.pp-h3:before{color:var(--ai);font-variant-numeric:tabular-nums}
.pp-h3{margin:0;font-size:var(--t-sec);font-weight:600;letter-spacing:-.02em;line-height:1.25}
.pp-h3:before{counter-increment:sub;content:var(--n) "." counter(sub);margin-right:.55em}
.pp-lead{margin:0;max-width:44ch;font-size:var(--t-lead2);font-weight:500;letter-spacing:-.012em;line-height:1.4}
.pp-p,.pp-prose p{margin:0;max-width:72ch;font-size:var(--t-prose);line-height:1.6}
.pp-prose{display:flex;flex-direction:column;gap:14px}
.pp-block{display:flex;flex-direction:column;gap:20px;min-width:0}
.pp-pane{padding:clamp(18px,2.2vw,28px);border-radius:22px;border:1px solid var(--edge);background:var(--glass);box-shadow:var(--glass-shadow)}
.pp-fig{display:flex;flex-direction:column;gap:14px;margin:0;min-width:0}
.pp-fig > figcaption,.pp-tcap{max-width:80ch;font-size:var(--t-body);line-height:1.5;color:var(--soft)}
.pp-fig > figcaption:before,.pp-tcap:before{font-weight:600;color:var(--ink)}
.pp-fig > figcaption:before{counter-increment:fig;content:"Figure " counter(fig) ". "}
.pp-tcap{caption-side:top;padding-bottom:12px;text-align:left}
.pp-tcap:before{counter-increment:tbl;content:"Table " counter(tbl) ". "}
.pp-fig > figcaption b{font-weight:600;color:var(--ink)}
/* the abstract: run-in heads on one pane of glass */
.pp-abs{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,2.4fr);gap:18px clamp(24px,4vw,64px);padding:clamp(22px,3vw,40px)}
.pp-abs h2{margin:0;font-size:var(--t-sec);font-weight:600;letter-spacing:-.02em;line-height:1.25}
.pp-abs dl{margin:0;display:flex;flex-direction:column;gap:14px}
.pp-abs dl div{max-width:68ch;font-size:var(--t-prose);line-height:1.6}
.pp-abs dt{display:inline;font-weight:600;color:var(--ai)}
.pp-abs dt:after{content:". "}
.pp-abs dd{display:inline;margin:0}
.pp-by{display:flex;flex-wrap:wrap;gap:6px 32px;margin:18px 0 0;font-size:var(--t-body);line-height:1.5;color:var(--soft)}
.pp-by b{margin-right:.35em;font-weight:600;color:var(--ink)}
/* my role: what I did on glass, then the decisions in the project's colour */
.pp-did{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,340px),1fr));gap:24px clamp(24px,4vw,56px);margin:0}
.pp-did dt{margin:0 0 4px;font-size:var(--t-h4);font-weight:600;line-height:1.3;color:var(--ai)}
.pp-did dd{margin:0;font-size:var(--t-body);line-height:1.55}
.pp-calls{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px;margin:0;padding:0;list-style:none}
.pp-calls li{display:flex;flex-direction:column;gap:12px;padding:26px 26px 28px;border-radius:22px;background:var(--rk,var(--ai));color:#fff}
.pp-calls b{font-size:var(--t-sec);font-weight:600;letter-spacing:-.02em;line-height:1.2;text-wrap:balance}
.pp-calls span{font-size:var(--t-body);line-height:1.5}
@media (min-width:901px){.pp-calls.n2{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media (min-width:1041px){.pp-did.n6,.pp-did.n3{grid-template-columns:repeat(3,minmax(0,1fr))}}
/* tables: a rule above, a rule below, hairlines between */
.pp-tw{overflow-x:auto}
.pp-table{width:100%;min-width:720px;border-collapse:collapse;text-align:left;font-size:var(--t-body);line-height:1.5}
.pp-table th,.pp-table td{padding:13px 20px 13px 0;vertical-align:top;border-top:1px solid rgba(30,35,60,.14)}
.pp-table thead th{padding:11px 20px 11px 0;border-top:1.5px solid var(--ink);font-size:var(--t-label);font-weight:600}
.pp-table tbody tr:last-child>*{border-bottom:1.5px solid var(--ink)}
.pp-table tbody th{font-weight:600}
.pp-table td{color:var(--soft)}
.pp-table td small,.pp-table th small{display:block;margin-top:4px;font-size:var(--t-label);font-weight:400;color:var(--soft)}
.pp-table .ph th{padding-top:20px;font-size:var(--t-label);color:var(--ai)}
.pp-table td.out{color:var(--ink)}
/* one finding, followed to a design */
.pp-chain{display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr) auto minmax(0,1fr) auto minmax(0,1fr);gap:0 10px;align-items:stretch;margin:0;padding:0;list-style:none}
.pp-chain > li{display:flex;flex-direction:column;gap:8px;padding:20px 22px;border-radius:20px;border:1px solid var(--edge);background:var(--glass);box-shadow:var(--glass-shadow);font-size:var(--t-body);line-height:1.5}
.pp-chain > li b{font-size:var(--t-body);font-weight:600;color:var(--ai)}
.pp-chain > li:last-child{background:var(--rk,var(--ai));border-color:transparent;color:#fff}
.pp-chain > li:last-child b{color:#fff}
.pp-chain > li.gap{padding:0;border:0;background:none;box-shadow:none;align-self:center}
.pp-arrow{display:block;width:26px;height:14px;color:var(--ai)}
/* grouped notes: one pane, a column to each group */
.pp-notes{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:26px clamp(20px,2.6vw,36px)}
.pp-notes h4{margin:0 0 4px;font-size:var(--t-h4);font-weight:600;line-height:1.3;color:var(--ai)}
.pp-notes ul{margin:0;padding:0;list-style:none}
.pp-notes li{padding:11px 0;font-size:var(--t-body);line-height:1.5}
.pp-notes li + li{border-top:1px solid rgba(30,35,60,.1)}
/* screens with numbers on them, and what each number means underneath */
.pp-status{margin:0;font-size:var(--t-small);line-height:1.45;color:var(--soft)}
.pp-screens{display:grid;gap:clamp(16px,3vw,44px)}
.pp-screens.phones{grid-template-columns:repeat(3,minmax(0,1fr));padding:clamp(20px,3.4vw,52px);border-radius:26px;border:1px solid var(--edge);background:var(--glass);box-shadow:var(--glass-shadow)}
.pp-screen{position:relative;display:block;width:100%;padding:0;border:0;background:none;cursor:zoom-in}
.pp-screen img{display:block;width:100%;height:auto;border-radius:clamp(12px,1.4vw,20px);box-shadow:0 0 0 1px rgba(40,50,90,.08),0 32px 64px -36px rgba(40,50,110,.6)}
.pp-screen:not(.phone) img{aspect-ratio:var(--ar);object-fit:cover}
.pp-mark{position:absolute;display:grid;place-items:center;width:32px;height:32px;margin:-16px 0 0 -16px;border-radius:50%;background:var(--rk,var(--ai));color:#fff;font:600 14px/1 var(--sans);box-shadow:0 0 0 3px #fff,0 6px 14px rgba(20,20,60,.4)}
.pp-keys{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,280px),1fr));gap:14px;margin:0;padding:0;list-style:none}
@media (min-width:1041px){.pp-keys.n4{grid-template-columns:repeat(2,minmax(0,1fr))}.pp-keys.n5{grid-template-columns:repeat(6,minmax(0,1fr))}.pp-keys.n5>*{grid-column:span 2}.pp-keys.n5>:nth-child(n+4){grid-column:span 3}}
.pp-keys li{display:grid;grid-template-columns:32px minmax(0,1fr);gap:4px 14px;align-content:start;padding:20px 22px 20px 18px;border-radius:20px;border:1px solid var(--edge);background:var(--glass);box-shadow:var(--glass-shadow)}
.pp-keys .pp-mark{position:static;margin:0;box-shadow:none}
.pp-keys b{align-self:center;font-size:var(--t-h4);font-weight:600;line-height:1.35}
.pp-keys p{grid-column:2;margin:0;font-size:var(--t-body);line-height:1.5}
.pp-keys p + p{margin-top:4px;color:var(--soft)}
.pp-keys p span{font-weight:600;color:var(--ai)}
@media (max-width:1040px){.pp-sec{scroll-margin-top:84px}}
@media (max-width:900px){
  .pp-abs,.pp-calls{grid-template-columns:minmax(0,1fr)}
  .pp-chain{grid-template-columns:minmax(0,1fr);gap:8px}
  .pp-chain > li.gap{justify-self:center;transform:rotate(90deg);margin:6px 0}
}
@media (max-width:680px){
  .pp-tcap{position:sticky;left:0;box-sizing:border-box;max-width:calc(100vw - 2 * var(--gut))}
  .pp-screens.phones{display:flex;overflow-x:auto;scroll-snap-type:x mandatory}
  .pp-screens.phones .pp-screen{flex:0 0 82%;scroll-snap-align:center}
  .pp-screen:not(.phone) .pp-mark{width:24px;height:24px;margin:-12px 0 0 -12px;font-size:12px;box-shadow:0 0 0 2px #fff}
}
`
export const PaperStyle = () => <style>{CSS}</style>

export const Arrow = () => (
    <svg className="pp-arrow" viewBox="0 0 26 14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M2 7h22M18 1.5L24 7l-6 5.5" />
    </svg>
)

export function Section({ id, n, title, children }: { id: string; n?: number; title: string; children: React.ReactNode }) {
    return (
        <section className="pp-sec" id={id} aria-labelledby={`${id}-h`} style={{ "--n": `"${n}"` } as React.CSSProperties}>
            <h2 className="pp-h2" id={`${id}-h`}>
                {n ? <span>{n}</span> : null}
                {title}
            </h2>
            {children}
        </section>
    )
}

export const Abstract = ({ rows }: { rows: { t: string; d: string }[] }) => (
    <section className="pp-pane pp-abs" id="abstract" aria-labelledby="abstract-h">
        <h2 id="abstract-h">Abstract</h2>
        <dl>
            {rows.map((r) => (
                <div key={r.t}>
                    <dt>{r.t}</dt>
                    <dd>{r.d}</dd>
                </div>
            ))}
        </dl>
    </section>
)

// on a team project the decisions were shared, and the heading says so
export const MyRole = ({ r }: { r: Role }) => (
    <>
        <p className="pp-lead">{r.statement}</p>
        <div className="pp-block">
            <h3 className="pp-h3">{r.didTitle || "What I did"}</h3>
            <dl className={`pp-pane pp-did n${r.did.length}`}>
                {r.did.map((x) => (
                    <div key={x.t}>
                        <dt>{x.t}</dt>
                        <dd>{x.d}</dd>
                    </div>
                ))}
            </dl>
        </div>
        <div className="pp-block">
            <h3 className="pp-h3">{r.own || r.team === "Individual" ? "Decisions I made" : "Decisions I helped make"}</h3>
            <ul className={`pp-calls n${r.decisions.length}`}>
                {r.decisions.map((x) => (
                    <li key={x.d}>
                        <b>{x.d}</b>
                        <span>{x.why}</span>
                    </li>
                ))}
            </ul>
            {r.shared ? <p className="pp-p">{r.shared}</p> : null}
        </div>
    </>
)

const Scroll = ({ label, children }: { label: string; children: React.ReactNode }) => (
    <div className="pp-tw" tabIndex={0} role="region" aria-label={label}>
        {children}
    </div>
)

export const MethodsTable = ({ m }: { m: Methods }) => (
    <Scroll label="Research methods">
        <table className="pp-table">
            <caption className="pp-tcap">Methods, and the question each one answered</caption>
            <thead>
                <tr>
                    <th scope="col" style={{ width: "30%" }}>
                        Method
                    </th>
                    <th scope="col" style={{ width: "22%" }}>
                        Type
                    </th>
                    <th scope="col">Question it answered</th>
                </tr>
            </thead>
            <tbody>
                {m.used.map((u) => (
                    <tr key={u.name}>
                        <th scope="row">
                            {u.name}
                            {u.n ? <small>{u.n}</small> : null}
                        </th>
                        <td>
                            {u.src}, {u.kind.toLowerCase()}
                        </td>
                        <td>{u.asked}</td>
                    </tr>
                ))}
            </tbody>
        </table>
    </Scroll>
)

// the sensemaking path, after Pirolli and Card's foraging and sensemaking loops
export const PathTable = ({ m }: { m: Methods }) => {
    const zones = m.zones || ["Gather and filter", "Structure and decide"]
    return (
        <Scroll label="Steps of the analysis">
            <table className="pp-table">
                <caption className="pp-tcap">Steps of the analysis, and what each one produced</caption>
                <thead>
                    <tr>
                        <th scope="col" style={{ width: "22%" }}>
                            Step
                        </th>
                        <th scope="col">What I did</th>
                        <th scope="col" style={{ width: "34%" }}>
                            What came out of it
                        </th>
                    </tr>
                </thead>
                {[m.forage, m.sense].map((steps, z) => (
                    <tbody key={zones[z]} className={z ? undefined : "mid"}>
                        <tr className="ph">
                            <th colSpan={3} scope="rowgroup">
                                {zones[z]}
                            </th>
                        </tr>
                        {steps.map((s) => (
                            <tr key={s.step}>
                                <th scope="row">{s.step}</th>
                                <td>{s.did}</td>
                                <td className="out">{s.out}</td>
                            </tr>
                        ))}
                    </tbody>
                ))}
            </table>
        </Scroll>
    )
}

export const Chain = ({ links }: { links: { label: string; text: string }[] }) => (
    <ol className="pp-chain">
        {links.map((l, i) => (
            <React.Fragment key={l.label}>
                {i ? (
                    <li className="gap" aria-hidden="true">
                        <Arrow />
                    </li>
                ) : null}
                <li>
                    <b>{l.label}</b>
                    {l.text}
                </li>
            </React.Fragment>
        ))}
    </ol>
)

export const Notes = ({ groups }: { groups: NoteGroup[] }) => (
    <div className="pp-pane pp-notes">
        {groups.map((g) => (
            <div key={g.label}>
                <h4>{g.label}</h4>
                <ul>
                    {g.notes.map((n) => (
                        <li key={n}>{n}</li>
                    ))}
                </ul>
            </div>
        ))}
    </div>
)

export const GapTable = ({ g }: { g: Gaps }) => (
    <Scroll label="Gaps and design responses">
        <table className="pp-table">
            <caption className="pp-tcap">Each gap, and what the design does about it</caption>
            <thead>
                <tr>
                    <th scope="col" style={{ width: "34%" }}>
                        Gap
                    </th>
                    <th scope="col">What I designed</th>
                    <th scope="col">{g.howLabel || "How it closes the gap"}</th>
                </tr>
            </thead>
            <tbody>
                {g.rows.map((r) => (
                    <tr key={r.gap}>
                        <th scope="row">
                            {r.gap}
                            <small>{r.seen}</small>
                        </th>
                        <td>{r.fix}</td>
                        <td className="out">{r.how}</td>
                    </tr>
                ))}
            </tbody>
        </table>
    </Scroll>
)

export function AnnotatedScreens({ a, onOpen }: { a: Annotated; onOpen: (l: Shot[], i: number) => void }) {
    let n = 0
    const shots = a.screens.map((s) => ({ src: s.src, label: s.alt }))
    return (
        <div className="pp-block">
            <h3 className="pp-h3">{a.title}</h3>
            <p className="pp-p">{a.text}</p>
            {a.status ? (
                <p className="pp-status">
                    <b>Status:</b> {a.status}
                </p>
            ) : null}
            <figure className="pp-fig">
                <div className={a.phones ? "pp-screens phones" : "pp-screens"}>
                    {a.screens.map((s, i) => (
                        <button type="button" key={s.src} className={a.phones ? "pp-screen phone" : "pp-screen"} aria-haspopup="dialog" style={{ "--ar": s.ratio } as React.CSSProperties} onClick={() => onOpen(shots, i)}>
                            <img src={s.src} alt={s.alt} loading="lazy" decoding="async" />
                            {s.marks.map((k) => (
                                <span className="pp-mark" key={`${k.x}-${k.y}`} aria-hidden="true" style={{ left: `${k.x}%`, top: `${k.y}%` }}>
                                    {++n}
                                </span>
                            ))}
                        </button>
                    ))}
                </div>
                <figcaption>{a.caption}</figcaption>
            </figure>
            <ol className={`pp-keys n${a.notes.length}`}>
                {a.notes.map((k, i) => (
                    <li key={k.t}>
                        <span className="pp-mark" aria-hidden="true">
                            {i + 1}
                        </span>
                        <b>{k.t}</b>
                        <p>{k.what}</p>
                        <p>
                            <span>Why:</span> {k.why}
                        </p>
                    </li>
                ))}
            </ol>
            {a.more ? (
                <figure className="pp-fig">
                    <div className="bd-set">
                        <Shots shots={a.more.shots} onOpen={onOpen} />
                    </div>
                    <figcaption>{a.more.caption}</figcaption>
                </figure>
            ) : null}
        </div>
    )
}
