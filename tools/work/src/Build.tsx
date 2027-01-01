// The steps that led to the final screens: sketches, wireframes and iterations in Ideation, the style guide and UI elements in Interface design.
// Every sketch and wireframe of a step is on the page at once, as one numbered figure, and a style guide is drawn live (real swatches, real type) when the project's tokens are known.
// Every image opens in the page's pop-up, through onOpen.
import * as React from "react"
import PipStyle from "./PipStyle"

export type Shot = { src: string; label: string; clear?: boolean; span?: boolean } // span: takes the whole row of a grid // clear: a cut-out with a transparent background, shown without a card behind it
export type StyleGuide = {
    colors: { group: string; swatches: { hex: string; name: string }[] }[]
    type: { family: string; css: string; google?: string; note: string; scale: { name: string; size: number; weight: number }[] }[]
}
export type Step = {
    tag: string
    lead: string
    text: string
    caption?: string // the figure caption (paper.mjs)
    strip?: Shot[] // a set of sketches or screens
    phones?: boolean // the set is phone screens: narrower, cut out from their background
    three?: boolean // three across (notebook pages)
    stack?: boolean // one per row on a phone, for detailed sketches
    captioned?: boolean // the images carry their own title and note, so no label underneath
    grid?: Shot[] // two or three across, for UI elements
    wide?: Shot & { crop?: boolean } // one board, full width; crop keeps a very tall board to one screen
    style?: StyleGuide
    pipStyle?: string // Pip's live design system board; the value is the 3D model to show
}

const CSS = `
.bd-step{display:flex;flex-direction:column;gap:20px;min-width:0}
.bd-set{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:clamp(14px,1.8vw,24px);align-items:start}
.bd-set.three{grid-template-columns:repeat(3,minmax(0,1fr))}
.bd-set.phones{grid-template-columns:repeat(6,minmax(0,1fr));gap:22px 16px}
.bd-set.phones .bd-shot small{font-size:var(--t-small);line-height:1.35}
.bd-set.phones .bd-frame img{filter:drop-shadow(0 10px 16px rgba(40,50,110,.18))}
.bd-shot{display:flex;flex-direction:column;gap:10px;min-width:0;margin:0;padding:0;border:0;background:none;color:inherit;font:inherit;text-align:left;cursor:zoom-in}
.bd-frame{display:block;border-radius:14px;overflow:hidden;background:#fff;box-shadow:0 0 0 1px rgba(40,50,90,.08),0 24px 44px -30px rgba(40,50,110,.55);transition:transform .45s cubic-bezier(.2,.8,.25,1),box-shadow .45s}
.bd-shot:hover .bd-frame{box-shadow:0 0 0 1px rgba(40,50,90,.08),0 34px 54px -30px rgba(40,50,110,.6)}
.bd-frame img{display:block;width:100%;height:auto}
.bd-shot.own .bd-frame{padding:14px 16px 16px}
.bd-shot small{font-size:var(--t-small);font-weight:500;color:var(--soft)}
.bd-wide .bd-frame{border-radius:clamp(12px,1.4vw,20px)}
.bd-wide.crop .bd-frame{position:relative;max-height:min(78vh,760px)}
.bd-wide.crop .bd-frame:after{content:'Open the full board';position:absolute;left:0;right:0;bottom:0;padding:70px 0 18px;text-align:center;font-size:var(--t-small);font-weight:600;color:#fff;background:linear-gradient(180deg,transparent,rgba(15,12,40,.85))}
.bd-grid{display:grid;grid-template-columns:repeat(var(--c,3),minmax(0,1fr));gap:clamp(12px,1.6vw,20px);align-items:start}
.bd-grid .bd-frame{display:flex;align-items:center;justify-content:center;aspect-ratio:4/3;padding:clamp(10px,1.4vw,18px);background:rgba(255,255,255,.85)}
.bd-grid .bd-frame img{width:100%;height:100%;object-fit:contain}
.bd-frame.clear,.bd-grid .bd-frame.clear{background:none;box-shadow:none;border-radius:0;overflow:visible}
.bd-grid .bd-frame.clear{aspect-ratio:auto;padding:0;justify-content:flex-start}
.bd-grid .bd-frame.clear img{width:auto;max-width:100%;height:auto;max-height:520px}
.bd-grid .bd-shot.span{grid-column:1/-1}
.bd-shot:hover .bd-frame.clear{box-shadow:none}
.bd-wide.crop .bd-frame.clear{overflow:hidden}
.bd-wide.crop .bd-frame.clear img{-webkit-mask-image:linear-gradient(180deg,#000 72%,transparent 97%);mask-image:linear-gradient(180deg,#000 72%,transparent 97%)}
.bd-wide.crop .bd-frame.clear:after{background:none;color:var(--ai);padding:0 0 8px}
.bd-frame.clear img{filter:drop-shadow(0 16px 26px rgba(40,50,110,.2)) drop-shadow(0 2px 4px rgba(40,50,110,.08))}
.bd-sg{display:grid;grid-template-columns:minmax(0,1.35fr) minmax(0,1fr);gap:16px}
.bd-sg > div{padding:clamp(20px,2.2vw,30px);border-radius:22px;border:1px solid var(--edge);background:linear-gradient(145deg,rgba(255,255,255,.7),rgba(255,255,255,.38));box-shadow:inset 0 1px 0 rgba(255,255,255,.85),0 18px 36px -24px rgba(60,70,170,.3);display:flex;flex-direction:column;gap:20px;min-width:0}
.bd-sg.only{grid-template-columns:1fr}
.bd-sg h4{margin:0;font-size:var(--t-label);font-weight:600;color:var(--quiet)}
.bd-row{display:flex;flex-direction:column;gap:10px}
.bd-sw{display:grid;grid-template-columns:repeat(auto-fill,minmax(84px,1fr));gap:12px}
.bd-sw div{display:flex;flex-direction:column;gap:6px;min-width:0}
.bd-sw b{display:block;height:58px;border-radius:14px;box-shadow:inset 0 0 0 1px rgba(20,20,40,.08);transition:transform .35s cubic-bezier(.3,1.6,.5,1)}
.bd-sw div:hover b{transform:translateY(-3px) scale(1.04)}
.bd-sw span{font-size:var(--t-label);font-weight:600;line-height:1.2;color:var(--ink)}
.bd-sw code{font:500 14px/1.3 var(--sans);color:var(--quiet)}
.bd-type{display:flex;flex-direction:column;gap:14px}
.bd-type + .bd-type{padding-top:18px;border-top:1px solid rgba(30,35,60,.1)}
.bd-aa{display:flex;align-items:flex-end;gap:14px}
.bd-aa b{font-size:clamp(56px,6vw,84px);line-height:.9;font-weight:600;color:var(--ai)}
.bd-aa p{margin:0 0 4px;font-size:var(--t-small);line-height:1.4;color:var(--soft)}
.bd-aa p strong{display:block;font-size:var(--t-body);color:var(--ink)}
.bd-scale{display:flex;flex-direction:column;gap:6px;margin:0;padding:0;list-style:none}
.bd-scale li{display:flex;align-items:baseline;gap:12px;min-width:0}
.bd-scale small{flex:none;width:132px;white-space:nowrap;font:500 14px/1.3 var(--sans);color:var(--quiet)}
.bd-scale span{min-width:0;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;line-height:1.2;color:var(--ink)}
@media (max-width:900px){
  .bd-sg{grid-template-columns:1fr}
}
@media (max-width:760px){
  .bd-grid,.bd-set,.bd-set.three{grid-template-columns:repeat(2,minmax(0,1fr))}
  .bd-set.phones{grid-template-columns:repeat(3,minmax(0,1fr))}
  .bd-set.stack{grid-template-columns:minmax(0,1fr)}
  }
@media (prefers-reduced-motion:reduce){
  .bd-frame,.bd-sw b{transition:none}
}
`

function Shots({ shots, onOpen, cls, bare }: { shots: Shot[]; onOpen: (l: Shot[], i: number) => void; cls?: string; bare?: boolean }) {
    return (
        <>
            {shots.map((s, i) => (
                <button type="button" className={`bd-shot ${cls || ""}${s.span ? " span" : ""}`} key={s.src} aria-haspopup="dialog" onClick={() => onOpen(shots, i)}>
                    <span className={s.clear ? "bd-frame clear" : "bd-frame"}>
                        <img src={s.src.includes("framerusercontent") ? s.src + "?scale-down-to=1024" : s.src} alt={s.label} loading="lazy" decoding="async" />
                    </span>
                    {bare ? null : <small>{s.label}</small>}
                </button>
            ))}
        </>
    )
}

function Style({ g }: { g: StyleGuide }) {
    React.useEffect(() => {
        for (const t of g.type) {
            if (!t.google) continue
            const href = `https://fonts.googleapis.com/css2?family=${t.google}&display=swap`
            if (document.querySelector(`link[href="${href}"]`)) continue
            const l = document.createElement("link")
            l.rel = "stylesheet"
            l.href = href
            document.head.appendChild(l)
        }
    }, [])
    return (
        <div className={g.type.length ? "bd-sg" : "bd-sg only"}>
            <div>
                {g.colors.map((c) => (
                    <div className="bd-row" key={c.group}>
                        <h4>{c.group}</h4>
                        <div className="bd-sw">
                            {c.swatches.map((s) => (
                                <div key={s.hex + s.name}>
                                    <b style={{ background: s.hex }} />
                                    <span>{s.name}</span>
                                    <code>{s.hex}</code>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
            {g.type.length ? (
            <div>
                {g.type.map((t) => (
                    <div className="bd-type" key={t.family}>
                        <h4>Type</h4>
                        <div className="bd-aa">
                            <b style={{ fontFamily: t.css }}>Aa</b>
                            <p>
                                <strong>{t.family}</strong>
                                {t.note}
                            </p>
                        </div>
                        <ul className="bd-scale">
                            {t.scale.map((s) => (
                                <li key={s.name}>
                                    <small>
                                        {s.name} · {s.size}
                                    </small>
                                    <span style={{ fontFamily: t.css, fontSize: Math.min(s.size, 34), fontWeight: s.weight }}>{s.name}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>
            ) : null}
        </div>
    )
}

export default function Build({ steps, onOpen }: { steps: Step[]; onOpen: (l: Shot[], i: number) => void }) {
    return (
        <>
            {steps.map((s) => {
                const set = s.strip && s.phones ? s.strip.map((x) => ({ ...x, clear: true })) : s.strip
                return (
                    <div className="bd-step" key={s.tag}>
                        <h3 className="pp-h3">{s.tag}</h3>
                        <p className="pp-p">
                            {s.lead} {s.text}
                        </p>
                        <figure className="pp-fig">
                            {set ? (
                                <div className={s.phones ? "bd-set phones" : s.three || set.length > 8 ? "bd-set three" : s.stack ? "bd-set stack" : "bd-set"}>
                                    <Shots shots={set} onOpen={onOpen} bare={s.captioned} cls={s.captioned ? "own" : ""} />
                                </div>
                            ) : null}
                            {s.wide ? <Shots shots={[s.wide]} onOpen={onOpen} bare cls={`bd-wide${s.wide.crop ? " crop" : ""}`} /> : null}
                            {s.grid ? (
                                <div className="bd-grid" style={{ "--c": Math.min(3, s.grid.length) } as React.CSSProperties}>
                                    <Shots shots={s.grid} onOpen={onOpen} />
                                </div>
                            ) : null}
                            {s.style ? <Style g={s.style} /> : null}
                            {s.pipStyle ? <PipStyle model={s.pipStyle} /> : null}
                            <figcaption>{s.caption || s.tag}</figcaption>
                        </figure>
                    </div>
                )
            })}
        </>
    )
}
export const BuildStyle = () => <style>{CSS}</style>
export { Shots }
