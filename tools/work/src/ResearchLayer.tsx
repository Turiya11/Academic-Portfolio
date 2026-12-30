// The research layer: the parts that say what was asked, how it was analysed, what it supports, what it can't show and what
// comes next. Only a page that passes `layer` gets them (content in tools/work/pip-layer.mjs and research-layers.mjs).
// The section numbers, headings and glass come from src/Paper.tsx.
import * as React from "react"
import { Arrow } from "./Paper"

type StepT = { t: string; d: string; out?: string }
export type Layer = {
    deep?: boolean
    glance: { t: string; d: string; key?: boolean }[] // key: the one to read first
    // either the steps and worked example given here, or `path`: the project's own sensemaking path and chain, moved here from Research methods
    analysis: {
        statement: string
        path?: boolean
        steps?: StepT[]
        exampleTitle?: string
        example?: { label: string; text: string }[]
        fold?: { title: string; codesLabel: string; codes: string[]; themesLabel: string; themes: string[] }
    }
    evidence: { statement: string; head: [string, string, string]; rows: { decision: string; evidence: string; confidence?: string; level?: number; open?: string }[] } // a confidence with its level (1 low … 4 high), or what is still open
    limits: { title: string; points: string[]; fold?: { title: string; points: string[] } }
    planned?: {
        tag: string
        statement: string
        intro: string
        groups?: { tools: { k?: string; t: string; d?: string; icon: keyof typeof ICONS }[]; compare: { t: string; q: string }[] }[] // two or three things compared, with what each comparison asks
        steps?: StepT[] // or a simple order of steps
        cards?: { t: string; d: string }[]
        gate?: string
        close?: string
    }
    built?: { t: string; d: string }
    references?: { text: string; doi?: string }[]
}

const CSS = `
.rl-flow{display:grid;grid-template-columns:var(--cols);align-items:stretch;margin:0;padding:0;list-style:none}
.rl-step{display:flex;flex-direction:column;gap:8px;padding:18px;border-radius:14px;background:rgba(255,255,255,.62);box-shadow:inset 0 0 0 1px var(--edge)}
.rl-step i{display:grid;place-items:center;width:30px;height:30px;border-radius:50%;background:var(--rk,var(--ai));color:#fff;font-size:var(--t-small);font-style:normal;font-weight:600}
.rl-step b{font-size:var(--t-h4);font-weight:600}
.rl-step p{margin:0;font-size:var(--t-body);line-height:1.5;color:var(--soft)}
.rl-step em{align-self:flex-start;margin-top:auto;padding:4px 11px;border-radius:999px;background:color-mix(in srgb,var(--ai) 12%,#fff);color:var(--ai);font-size:var(--t-label);font-weight:600;font-style:normal}
.rl-flow .pp-arrow{align-self:center;margin:0 4px}
.rl-refs{margin:0;padding:0 0 0 28px;max-width:80ch;display:flex;flex-direction:column;gap:10px;font-size:var(--t-body);line-height:1.5;color:var(--soft)}
.rl-refs a{text-decoration:underline;text-underline-offset:3px;overflow-wrap:anywhere}
.rl-table{width:100%;border-collapse:collapse;text-align:left}
.rl-table th,.rl-table td{padding:14px 20px 14px 0;vertical-align:top;font-size:var(--t-body);line-height:1.5}
.rl-table thead th{padding:11px 20px 11px 0;border-top:1.5px solid var(--ink);font-size:var(--t-label);font-weight:600}
.rl-table tbody tr:last-child>*{border-bottom:1.5px solid var(--ink)}
.rl-table tbody th{width:36%;font-weight:600}
.rl-table tbody td{color:var(--soft)}
.rl-table tbody th,.rl-table tbody td{border-top:1px solid rgba(30,35,60,.1)}
.rl-table td:last-child{width:20%;font-weight:600;color:var(--ink)}
.rl-table.open td:last-child{font-weight:400}
@media (min-width:761px){.rl-table.open td:last-child{width:26%}}
.rl-lv{display:flex;gap:4px;margin-top:8px}
.rl-lv i{width:22px;height:6px;border-radius:3px;background:rgba(30,35,60,.14)}
.rl-lv i.f{background:var(--ai)}
.rl-limits{margin:0;padding:0 0 0 20px;max-width:74ch;display:flex;flex-direction:column;gap:12px;font-size:var(--t-prose);line-height:1.6}
.rl-limits li::marker{color:var(--ai)}
.rl-tag{display:inline-block;vertical-align:3px;letter-spacing:0;padding:4px 12px;border-radius:999px;border:1.5px dashed var(--ai);color:var(--ai);font-size:var(--t-label);font-weight:600}
.rl-p{margin:0;max-width:74ch;font-size:var(--t-body);line-height:1.5}
.rl-end{display:flex;flex-direction:column;gap:10px}
.rl-abc{display:grid;grid-template-columns:var(--cols);align-items:center;margin:0;padding:0;list-style:none}
.rl-tool{display:flex;flex-direction:column;align-items:center;align-self:stretch;gap:6px;padding:22px 16px;border-radius:18px;background:rgba(255,255,255,.62);box-shadow:inset 0 0 0 1px var(--edge);text-align:center}
.rl-tool svg{width:76px;height:60px;color:var(--ai)}
.rl-tool b{font-size:var(--t-h4);font-weight:600;line-height:1.35}
.rl-tool b span{color:var(--ai)}
.rl-abc + .rl-abc{margin-top:22px}
.rl-tool small{font-size:var(--t-small);line-height:1.45;color:var(--soft)}
.rl-vs{position:relative;display:flex;flex-direction:column;align-items:center;gap:8px;padding:0 10px;text-align:center}
.rl-vs b{position:relative;padding:4px 12px;border-radius:999px;background:var(--rk,var(--ai));color:#fff;font-size:var(--t-label);font-weight:600}
.rl-vs:before{content:'';position:absolute;left:0;right:0;top:13px;border-top:2px dashed color-mix(in srgb,var(--ai) 55%,transparent)}
.rl-vs span{font-size:var(--t-small);font-weight:500;line-height:1.4}
@media (max-width:1240px){@media (max-width:860px){
  .rl-flow{grid-template-columns:1fr}
  .rl-flow .pp-arrow{justify-self:center;transform:rotate(90deg);margin:10px 0}
  .rl-step{display:grid;grid-template-columns:30px minmax(0,1fr);gap:6px 14px;align-items:center}
  .rl-step p,.rl-step em{grid-column:2;justify-self:start}
  .rl-abc{grid-template-columns:1fr}
  .rl-vs{padding:16px 0}
  .rl-vs:before{left:50%;right:auto;top:0;bottom:0;border-top:0;border-left:2px dashed color-mix(in srgb,var(--ai) 55%,transparent)}
  .rl-vs span{position:relative;padding:4px 12px;border-radius:10px;background:#fbfafd}
}
@media (max-width:760px){
  .rl-table thead{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}
  .rl-table,.rl-table tbody,.rl-table tr,.rl-table th,.rl-table td{display:block}
  .rl-table tbody th,.rl-table tbody td,.rl-table tbody tr td:last-child{width:auto;padding:0;border-top:0}
  .rl-table tr{padding:18px 0}
  .rl-table caption{display:block}
  .rl-table tbody tr:last-child>*{border-bottom:0}
  .rl-table tbody tr + tr{border-top:1px solid rgba(30,35,60,.12)}
  .rl-table td{margin-top:10px}
  .rl-table td:before{content:attr(data-l);display:block;margin-bottom:2px;font-size:var(--t-label);font-weight:600;color:var(--quiet)}
}
@media (max-width:560px){`

// deep: a lighter accent (Lumi) goes a touch darker behind white text, so it stays readable
export const LayerStyle = ({ deep }: { deep?: boolean }) => <style>{deep ? CSS + "\n.cs{--rk:color-mix(in srgb,var(--ai) 88%,#14142a)}" : CSS}</style>

const Skip = ({ children }: { children: React.ReactNode }) => (
    <li aria-hidden="true" style={{ display: "contents" }}>
        {children}
    </li>
)

// numbered steps with an arrow between them
export const Flow = ({ steps }: { steps: StepT[] }) => (
    <div className="pp-pane">
        <ol className="rl-flow" style={{ ["--cols" as string]: steps.map(() => "minmax(0,1fr)").join(" auto ") } as React.CSSProperties}>
            {steps.map((s, i) => (
                <React.Fragment key={s.t}>
                    {i ? (
                        <Skip>
                            <Arrow />
                        </Skip>
                    ) : null}
                    <li className="rl-step">
                        <i aria-hidden="true">{i + 1}</i>
                        <b>{s.t}</b>
                        <p>{s.d}</p>
                        {s.out ? <em>{s.out}</em> : null}
                    </li>
                </React.Fragment>
            ))}
        </ol>
    </div>
)

// a real table; on a phone each row becomes a card, and the explicit roles keep it a table for screen readers
export const Evidence = ({ e }: { e: Layer["evidence"] }) => (
    <table className={e.rows[0].open ? "rl-table open" : "rl-table"} role="table">
        <caption className="pp-tcap">Design decisions, the evidence behind them and what is still open</caption>
        <thead role="rowgroup">
            <tr role="row">
                {e.head.map((h) => (
                    <th key={h} scope="col" role="columnheader">
                        {h}
                    </th>
                ))}
            </tr>
        </thead>
        <tbody role="rowgroup">
            {e.rows.map((r) => (
                <tr key={r.decision} role="row">
                    <th scope="row" role="rowheader">
                        {r.decision}
                    </th>
                    <td role="cell" data-l={e.head[1]}>
                        {r.evidence}
                    </td>
                    <td role="cell" data-l={e.head[2]}>
                        {r.confidence || r.open}
                        {r.level ? (
                            <span className="rl-lv" aria-hidden="true">
                                {[1, 2, 3, 4].map((n) => (
                                    <i key={n} className={n <= r.level! ? "f" : undefined} />
                                ))}
                            </span>
                        ) : null}
                    </td>
                </tr>
            ))}
        </tbody>
    </table>
)

export const Limits = ({ l }: { l: Layer["limits"] }) => (
    <ul className="rl-limits">
        {[...l.points, ...(l.fold?.points || [])].map((x) => (
            <li key={x}>{x}</li>
        ))}
    </ul>
)

const ICONS = {
    bell: (
        <>
            <path d="M22 42c4-4 4-8 4-15a12 12 0 0 1 24 0c0 7 0 11 4 15z" fill="currentColor" fillOpacity=".18" />
            <path d="M34 48a4 4 0 0 0 8 0M38 10V7M14 18c-3 4-4 9-3 14M62 18c3 4 4 9 3 14" />
        </>
    ),
    steps: (
        <>
            <rect x="10" y="38" width="11" height="14" rx="3" fill="currentColor" fillOpacity=".12" />
            <rect x="26" y="28" width="11" height="24" rx="3" fill="currentColor" fillOpacity=".28" />
            <rect x="42" y="18" width="11" height="34" rx="3" fill="currentColor" fillOpacity=".5" />
            <rect x="58" y="8" width="11" height="44" rx="3" fill="currentColor" />
        </>
    ),
    warn: (
        <>
            <path d="M38 8l25 43H13z" fill="currentColor" fillOpacity=".14" />
            <path d="M38 24v13M38 44v.5" />
        </>
    ),
    stop: (
        <>
            <rect x="16" y="8" width="44" height="44" rx="10" fill="currentColor" fillOpacity=".14" />
            <path d="M32 42V19h8a7.5 7.5 0 0 1 0 15h-8" />
        </>
    ),
    list: (
        <>
            <rect x="14" y="4" width="48" height="52" rx="6" />
            <path d="M24 17h28M24 26h28M24 35h28M24 44h18" />
        </>
    ),
    one: (
        <>
            <rect x="6" y="8" width="64" height="44" rx="6" />
            <rect x="24" y="20" width="28" height="20" rx="4" fill="currentColor" fillOpacity=".18" />
        </>
    ),
    ring: (
        <>
            <circle cx="38" cy="30" r="24" />
            <circle cx="38" cy="30" r="9" fill="currentColor" />
            <g opacity=".45">
                <circle cx="6" cy="14" r="3.5" />
                <circle cx="70" cy="46" r="3.5" />
                <circle cx="68" cy="10" r="2.5" />
            </g>
        </>
    ),
}

export const Planned = ({ p }: { p: NonNullable<Layer["planned"]> }) => (
    <>
        <p className="pp-lead">
            {p.statement} <span className="rl-tag">{p.tag}</span>
        </p>
        <p className="rl-p">{p.intro}</p>
        {p.steps ? <Flow steps={p.steps} /> : null}
        {p.groups ? (
        <div className="pp-pane">
            {p.groups.map((g, gi) => (
            <ol className="rl-abc" key={gi} style={{ ["--cols" as string]: g.tools.map(() => "minmax(0,1fr)").join(` minmax(130px,${g.tools.length > 2 ? ".62" : ".9"}fr) `) } as React.CSSProperties}>
                {g.tools.map((t, i) => (
                    <React.Fragment key={t.t}>
                        {i ? (
                            <li className="rl-vs">
                                <b>{g.compare[i - 1].t}</b>
                                <span>{g.compare[i - 1].q}</span>
                            </li>
                        ) : null}
                        <li className="rl-tool">
                            <svg viewBox="0 0 76 60" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                {ICONS[t.icon]}
                            </svg>
                            <b>
                                {t.k ? <span>{t.k} </span> : null}
                                {t.t}
                            </b>
                            {t.d ? <small>{t.d}</small> : null}
                        </li>
                    </React.Fragment>
                ))}
            </ol>
            ))}
        </div>
        ) : null}
        {p.cards ? (
            <div className="cs-refl">
                {p.cards.map((c) => (
                    <div className="cs-card" key={c.t}>
                        <h3 className="cs-eye">{c.t}</h3>
                        <p>{c.d}</p>
                    </div>
                ))}
            </div>
        ) : null}
        {p.gate || p.close ? (
            <div className="rl-end">
                {p.gate ? <p className="rl-p">{p.gate}</p> : null}
                {p.close ? <p className="rl-p">{p.close}</p> : null}
            </div>
        ) : null}
    </>
)

export const Built = ({ b }: { b: NonNullable<Layer["built"]> }) => (
    <p className="cs-small rl-built">
        <b>{b.t}</b> {b.d}
    </p>
)

export const References = ({ r }: { r: NonNullable<Layer["references"]> }) => (
    <ol className="rl-refs">
        {r.map((x) => (
            <li key={x.text}>
                {x.text}{" "}
                {x.doi ? (
                    <a href={x.doi} target="_blank" rel="noreferrer">
                        {x.doi}
                    </a>
                ) : null}
            </li>
        ))}
    </ol>
)
