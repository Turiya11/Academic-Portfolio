// The one case-study layout, written like a paper: abstract, introduction, related work, method, findings, ideation, interface design,
// discussion and future work. paper.mjs decides what goes in which section; the numbering is automatic (src/Paper.tsx).
// Every screen is a video (tools/work/video/) or an annotated still, and every figure opens or plays in place.
import * as React from "react"
import Figure from "./Figure.tsx"
import JourneyMap, { type Persona } from "./JourneyMap"
import ResearchChapter, { Blocks, ChapterStyle, OpenFigure, type Block, type Chapter } from "./ResearchChapters"
import Build, { BuildStyle, Shots, type Step, type Shot } from "./Build"
import { LayerStyle, Evidence, Limits, Planned, Flow, Built, References, type Layer } from "./ResearchLayer"
import { PaperStyle, Section, Abstract, MyRole, MethodsTable, PathTable, Chain, Notes, GapTable, AnnotatedScreens, type Annotated, type Gaps, type Methods, type NoteGroup, type Role } from "./Paper"

type ClipData = { src: string; poster?: string; label?: string; sound?: boolean; ratio?: number }
type Did = { lead: string; text: string; clips: ClipData[]; phones?: boolean }
type Props = {
    backLink: string
    title: string
    meta: string
    headline: string
    accent: string
    note?: string
    company?: { name: string; logo: string } // work projects: shown at the top of the side menu, above Brief
    nda?: boolean // shows the note as a highlighted box with a lock
    link?: { href: string; label: string }
    ratio?: number // width ÷ height of the wide videos
    hero: ClipData & { phones?: [ClipData, ClipData]; ratio?: number; title?: string; link?: string }
    role: Role // roles.mjs
    brief: { duration: string; context: string; background: string; impact: { n: string; l: string }[]; impactNote?: string }
    understanding: { quote: string; method: string; stickiesTitle?: string; stickies: NoteGroup[] } // the grouped notes
    methods: Methods
    research: { statement: string }
    related: Chapter // the competitive analysis
    findings: Chapter[]
    ideas: Block[] // what came out of the insights: questions, principles, decisions
    constraints?: Chapter // rules the medium sets (Co-Pilot)
    annotated: Annotated[]
    flows?: { lead: string; items: Annotated[] } // the key flows, screen by screen (flows.mjs)
    plates: { title: string; text: string; caption: string; shots: Shot[] }[]
    paper?: { label: string; href: string } // a button under the title
    read?: Record<string, string[]> // what I read in each research chapter (narratives.mjs)
    ecosystem?: { statement: string; hubLabel?: string; personas: Persona[] }
    story?: { did?: string; process?: string; reflection?: string } // the line that carries the reader from one section to the next
    didNote?: string
    why?: { title: string; statement: string; points: { label: string; text: string }[]; clip?: ClipData & { ratio?: number } } // why this medium, shown before the work; clip: a demo under the points
    build: Step[] // sketches, lo-fi and iteration go to Ideation; the style guide and UI elements to Interface design
    did: Did[]
    process: { label: string; image: string }[]
    reflection: { label: string; text: string }[]
    gaps: Gaps // each gap, what was designed, how it closes it
    layer: Layer // abstract, analysis, evidence, limits, planned study and references
    next: { title: string; link: string }
}

const IDEATION = ["Sketches", "Lo-fi", "Iteration"] // build steps that belong to Ideation; the rest are the interface
const ORDER = ["Key insights", "User pain points"] // insights close the findings; pain points sit after the data

const CSS = `
/* type: one family (Mona Sans) in three loaded weights (400, 500, 600) and one scale for every work page.
   prose 18, card titles 18, text and tables 16, captions and labels 14; headings and leads below. */
.cs{--t-lead2:clamp(20px,1.7vw,24px);--t-sec:clamp(23px,2vw,28px);--t-prose:18px;--t-h4:18px;--t-label:14px;--edge:rgba(255,255,255,.78);--rail:228px;--gut:clamp(16px,2.6vw,40px);
  min-height:100vh;color:var(--ink);font-family:var(--sans);-webkit-font-smoothing:antialiased;line-height:1.45;
  background:radial-gradient(circle at 88% 120px,rgba(255,217,163,.55) 0,rgba(255,217,163,0) 260px),linear-gradient(180deg,#BFD9FF 0,#EAF3FF 900px,#DAD8FF 45%,#F8E9F2 75%,#F3EEE2 100%)}
:where(.cs) :is(b,strong){font-weight:600}
.cs a{color:inherit;text-decoration:none}
.cs :focus-visible{outline:2px solid var(--ai);outline-offset:3px;border-radius:6px}
.cs-rail{position:fixed;left:0;top:0;bottom:0;width:var(--rail);padding:34px 18px 28px 30px;display:flex;flex-direction:column;justify-content:center;z-index:4}
.cs-back{position:absolute;top:36px;left:46px;font-size:var(--t-label);font-weight:600;color:var(--soft);transition:color .2s}
.cs-back:hover{color:var(--ink)}
.cs-rail nav{display:flex;flex-direction:column;gap:6px}
.cs-rail.has-co{padding-top:140px}
.cs-co{position:absolute;top:84px;left:46px;width:calc(var(--rail) - 60px);display:flex;align-items:center;gap:10px;margin:0;font-size:var(--t-small);font-weight:600;line-height:1.25;color:var(--ink)}
.cs-co img{flex:none;width:30px;height:30px;border-radius:8px;object-fit:cover;box-shadow:0 0 0 1px rgba(30,35,60,.08),0 6px 14px -8px rgba(30,35,60,.45)}
.cs-rail nav a{position:relative;display:grid;grid-template-columns:18px 1fr;gap:6px;padding:7px 0 7px 16px;font-size:var(--t-small);font-weight:400;color:var(--quiet);transition:color .2s}
.cs-rail nav a:hover{color:var(--ink)}
.cs-rail nav a.on{color:var(--ai);font-weight:600}
.cs-rail nav a.on:before{content:'';position:absolute;left:0;top:7px;bottom:7px;width:3px;border-radius:2px;background:var(--a)}
.cs-flows{display:flex;flex-direction:column;gap:clamp(48px,5vw,76px)}
.cs-main{margin-left:var(--rail);max-width:1320px;padding:92px var(--gut) 40px;display:flex;flex-direction:column;gap:clamp(72px,9vw,128px)}
.cs-top{display:flex;flex-direction:column;gap:clamp(24px,3vw,36px)}
.cs-top h1{margin:0;font-size:var(--t-display);font-weight:600;letter-spacing:var(--ls-display);line-height:1}
.cs-top h1.long{line-height:1}
.cs-top .cs-head{margin:16px 0 0;max-width:46ch;font-size:var(--t-lead2);font-weight:500;letter-spacing:-.012em;line-height:1.4}
.cs-meta{margin:0 0 14px;font-size:var(--t-h4);font-weight:500;color:var(--ai)}
/* phone screens as a hero: the same wide frame as a video hero, with the main screen in the middle and one either side */
.cs-stage{position:relative;box-sizing:border-box;width:100%;max-width:calc(100vh * var(--ar));aspect-ratio:var(--ar);display:flex;align-items:center;justify-content:center;gap:5%;border-radius:clamp(12px,1.4vw,20px);overflow:hidden;background:radial-gradient(60% 90% at 50% 55%,color-mix(in srgb,var(--ai) 30%,#fff),transparent),linear-gradient(160deg,#fff6f2,color-mix(in srgb,var(--ai) 22%,#fff));box-shadow:0 0 0 1px rgba(40,50,90,.08),0 32px 64px -32px rgba(40,50,110,.5)}
.cs-stage .cs-clip{flex:none;width:23%}
.cs-stage .cs-clip.side{width:19%}
.cs .cs-live{align-self:flex-start;display:inline-flex;align-items:center;gap:9px;height:44px;padding:0 20px 0 16px;border-radius:999px;border:1px solid rgba(255,255,255,.7);background:rgba(255,255,255,.45);backdrop-filter:blur(14px) saturate(150%);-webkit-backdrop-filter:blur(14px) saturate(150%);box-shadow:inset 0 1px 0 rgba(255,255,255,.85),0 18px 36px -24px rgba(60,70,170,.3);color:var(--ai);font-size:var(--t-small);font-weight:600;text-decoration:none;transition:background .25s ease,gap .25s ease}
.cs .cs-paper{padding:0 20px;color:var(--ai);font-weight:600}
.cs .cs-live:hover,.cs .cs-live:focus-visible{background:rgba(255,255,255,.8);gap:12px}
.cs-live:focus-visible{outline:2px solid var(--ai);outline-offset:3px}
.cs-live i{width:7px;height:7px;border-radius:50%;background:#34c75a;box-shadow:0 0 0 3px rgba(52,199,90,.18)}
.cs-live span{font-size:1em}
.cs-live .sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}
.cs-small{margin:0;font-size:var(--t-small);font-weight:400;line-height:1.5;color:var(--soft)}
.cs-small a{text-decoration:underline;text-underline-offset:3px}
.cs-nda{display:flex;align-items:flex-start;gap:14px;margin:0;padding:clamp(16px,1.8vw,22px) clamp(18px,2.2vw,28px);border-radius:18px;background:var(--ai);color:#fff;font-size:var(--t-body);font-weight:600;line-height:1.5;box-shadow:0 18px 36px -22px rgba(60,40,150,.6)}
.cs-nda svg{flex:none;width:24px;height:24px;margin-top:1px}
.cs-card{padding:clamp(20px,2vw,28px);border-radius:22px;border:1px solid var(--edge);background:linear-gradient(145deg,rgba(255,255,255,.66),rgba(255,255,255,.34));box-shadow:inset 0 1px 0 rgba(255,255,255,.85),0 18px 36px -24px rgba(60,70,170,.3);display:flex;flex-direction:column;gap:12px}
.cs-card p{margin:0;font-size:var(--t-body);line-height:1.5;color:var(--soft)}
.cs-card .cs-eye{margin:0;font-size:var(--t-h4);font-weight:600;line-height:1.35;color:var(--ai)}
.cs-clip{position:relative;width:100%;margin:0;border-radius:clamp(12px,1.4vw,20px);overflow:hidden;background:#fff;box-shadow:0 0 0 1px rgba(40,50,90,.08),0 32px 64px -32px rgba(40,50,110,.5);line-height:0;cursor:pointer}
.cs-clip video{display:block;width:100%;height:auto;object-fit:cover}
.cs-clip.wide{max-width:calc(100vh * var(--ar))}
.cs-clip.wide video{aspect-ratio:var(--ar)}
.cs-clip.still{cursor:default}
.cs-clip.still img{display:block;width:100%;height:auto;aspect-ratio:var(--ar);object-fit:cover;object-position:top}
.cs-clip.phone{border-radius:clamp(18px,2.2vw,30px)}
.cs-clip.phone video{aspect-ratio:618/1376}
.cs-ctrl{position:absolute;right:12px;bottom:12px;display:flex;gap:6px;line-height:1}
.cs-ctrl button{display:inline-flex;align-items:center;justify-content:center;min-width:34px;height:34px;padding:0 10px;border:0;border-radius:999px;background:rgba(20,24,40,.62);color:#fff;font:600 14px/1 var(--sans);cursor:pointer;backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px)}
.cs-phones{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:clamp(12px,1.8vw,24px)}
.cs-ph{display:flex;flex-direction:column;gap:10px;min-width:0}
.cs-phones .cs-clip{max-width:calc(92vh * 0.449);margin:0 auto}
.cs-ph small{text-align:center;font-size:var(--t-small);font-weight:500;color:var(--soft)}
.cs-lb{width:min(1320px,94vw);max-width:none;max-height:90vh;padding:0;border:0;border-radius:24px;background:#fbfaf7;color:var(--ink);box-shadow:0 40px 90px -20px rgba(20,20,60,.6);overflow:hidden}
.cs-lb[open]{display:flex;flex-direction:column;animation:cs-lb-in .28s cubic-bezier(.2,.9,.25,1)}
.cs-lb::backdrop{background:rgba(25,25,55,.55);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px)}
@keyframes cs-lb-in{from{opacity:0;transform:translateY(14px) scale(.985)}to{opacity:1;transform:none}}
.cs-lb-head{flex:none;display:flex;align-items:center;gap:10px;padding:14px clamp(16px,2.4vw,28px);border-bottom:1px solid rgba(30,35,60,.1)}
.cs-lb-head h3{flex:1;min-width:0;margin:0;font-size:var(--t-h3);font-weight:600;letter-spacing:var(--ls-h3);line-height:1.25}
.cs-lb-head small{flex:none;font-size:var(--t-small);font-weight:500;color:var(--quiet)}
.cs-lb-btn{flex:none;width:40px;height:40px;border:0;border-radius:50%;background:rgba(30,35,60,.08);color:var(--ink);font-size:18px;line-height:1;cursor:pointer}
.cs-lb-btn:hover{background:rgba(30,35,60,.15)}
.cs-lb-btn:disabled{opacity:.35;cursor:default}
.cs-lb-body{flex:1 1 auto;min-height:0;overflow:auto;overscroll-behavior:contain;padding:clamp(12px,2vw,24px)}
.cs-lb-body:focus{outline:none}
.cs-lb-body{display:flex;flex-direction:column}
.cs-lb-body .fig-svg{flex-shrink:0;width:100%;margin:auto 0;border-radius:12px;overflow:hidden}
.cs-lb-body img{display:block;flex-shrink:0;width:100%;height:auto;margin:auto 0;border-radius:12px}
@media (max-width:680px){.cs-lb{width:100vw;max-height:100dvh;height:100dvh;border-radius:0}.cs-lb-head small{display:none}}
@media (prefers-reduced-motion:reduce){.cs-lb[open]{animation:none}}
.cs-refl{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:16px}
.cs-refl>*{grid-column:span 2}
/* no card left alone on the last row */
@media (min-width:681px){.cs-refl>:nth-child(3n+1):nth-last-child(4),.cs-refl>:nth-child(3n+1):nth-last-child(4)~*,.cs-refl>:nth-child(3n+1):nth-last-child(2),.cs-refl>:nth-child(3n+2):last-child{grid-column:span 3}}
.cs-next{display:flex;align-items:center;justify-content:space-between;gap:20px;padding:clamp(24px,3vw,40px) clamp(24px,3.4vw,48px);border-radius:28px}
.cs-next small{display:block;font-size:var(--t-label);font-weight:600}
.cs-next b{display:block;margin-top:6px;font-size:var(--t-h3);font-weight:600;letter-spacing:var(--ls-h3);line-height:1.3}
.cs-next span{flex:none;display:inline-flex;align-items:center;justify-content:center;width:clamp(48px,6vw,72px);height:clamp(48px,6vw,72px);border-radius:50%;font-size:24px}
@media (max-width:1040px){
  .cs{--rail:0px}
  .cs-rail nav,.cs-co{display:none}
  .cs-rail{position:static;width:auto;padding:0;display:block}
  .cs-back{position:fixed;top:24px;left:var(--gut);z-index:5;display:inline-flex;align-items:center;height:42px;padding:0 18px;border-radius:999px;border:1px solid var(--edge);background:rgba(255,255,255,.5);backdrop-filter:blur(18px);-webkit-backdrop-filter:blur(18px)}
}
@media (max-width:680px){
  .cs{--t-prose:17px}
  .cs-stage{aspect-ratio:auto;padding:24px}
  .cs-stage .cs-clip{width:min(100%,260px)}
  .cs-stage .cs-clip.side{display:none}
  .cs-back{padding:0 14px}
  .cs-phones{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;margin:0 calc(var(--gut) * -1);padding:0 var(--gut) 8px;gap:12px}
  .cs-ph{flex:0 0 74vw;scroll-snap-align:center}
  .cs-refl>*{grid-column:1/-1}
}
`

// A clip can also be a still image (3TFlow, under NDA, has only public screenshots): it sits in the same frame as a video.
function Clip(props: { clip: ClipData; cls: string; ratio?: number }) {
    const { clip, cls, ratio } = props
    if (!/\.(jpe?g|png|webp)$/i.test(clip.src)) return <VideoClip {...props} />
    return (
        <figure className={`cs-clip still ${cls}`} style={ratio ? ({ "--ar": ratio } as React.CSSProperties) : undefined}>
            <img src={clip.src} alt={clip.label || ""} loading="lazy" decoding="async" />
        </figure>
    )
}

/* Plays while on screen and pauses when it scrolls away. Nothing downloads until it is close to the viewport. */
function VideoClip({ clip, cls, ratio }: { clip: ClipData; cls: string; ratio?: number }) {
    const box = React.useRef<HTMLElement | null>(null)
    const video = React.useRef<HTMLVideoElement | null>(null)
    const [paused, setPaused] = React.useState(false)
    const [muted, setMuted] = React.useState(true)
    const manual = React.useRef(false)

    React.useEffect(() => {
        const v = video.current
        if (!v) return
        v.muted = true
        const calm = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
        if (calm) {
            manual.current = true
            setPaused(true)
        }
        // setting src cancels a pending play(), so it always happens first
        const fetchIt = () => {
            if (!v.getAttribute("src")) v.setAttribute("src", clip.src)
        }
        const near = new IntersectionObserver(
            ([e]) => {
                if (!e.isIntersecting) return
                fetchIt()
                near.disconnect()
            },
            { rootMargin: "900px 0px" }
        )
        const seen = new IntersectionObserver(
            ([e]) => {
                if (manual.current) return
                if (e.isIntersecting) {
                    fetchIt()
                    v.play().catch(() => setPaused(true))
                } else v.pause()
            },
            { threshold: 0.35 }
        )
        near.observe(v)
        seen.observe(v)
        return () => {
            near.disconnect()
            seen.disconnect()
        }
    }, [clip.src])

    const toggle = () => {
        const v = video.current
        if (!v) return
        manual.current = true
        if (v.paused) {
            if (!v.getAttribute("src")) v.setAttribute("src", clip.src)
            v.play()
            setPaused(false)
        } else {
            v.pause()
            setPaused(true)
        }
    }

    return (
        <figure className={`cs-clip ${cls}`} ref={box} style={ratio ? ({ "--ar": ratio } as React.CSSProperties) : undefined} onClick={toggle}>
            <video ref={video} poster={clip.poster} muted loop playsInline preload="none" aria-label={clip.label} onPause={() => setPaused(true)} onPlay={() => setPaused(false)} />
            <div className="cs-ctrl" onClick={(e) => e.stopPropagation()}>
                {clip.sound ? (
                    <button
                        type="button"
                        aria-pressed={!muted}
                        onClick={() => {
                            const v = video.current
                            if (!v) return
                            v.muted = !v.muted
                            setMuted(v.muted)
                        }}
                    >
                        {muted ? "Sound on" : "Sound off"}
                    </button>
                ) : null}
                <button type="button" aria-label={paused ? "Play video" : "Pause video"} onClick={toggle}>
                    {paused ? "▶" : "❚❚"}
                </button>
            </div>
        </figure>
    )
}

export default function CaseStudy(p: Props) {
    const [on, setOn] = React.useState("")
    const sections = [
        ["role", "My role"],
        ["introduction", "Introduction"],
        ["related", "Related work"],
        ["method", "Method"],
        ["findings", "Findings"],
        ["ideation", "Ideation"],
        ["interface", "Interface design"],
        ...(p.flows ? [["flows", "Key flows"]] : []),
        ["discussion", "Discussion"],
        ...(p.layer.planned ? [["future", "Future work"]] : []),
    ]
    // process images open in a pop-up instead of a new tab
    const [shot, setShot] = React.useState<number | null>(null)
    const [shots, setShots] = React.useState<Shot[]>([])
    const open = (l: Shot[], i: number) => {
        setShots(l)
        setShot(i)
    }
    const lb = React.useRef<HTMLDialogElement | null>(null)
    const lbBody = React.useRef<HTMLDivElement | null>(null)
    const lbPointer = React.useRef(false)
    const closeLb = () => {
        lbPointer.current = true
        lb.current?.close()
    }
    const thumb = (src: string) => (src.includes("framerusercontent") ? src + "?scale-down-to=1024" : src)
    const [sharp, setSharp] = React.useState<number | null>(null) // which pop-up image has its full size loaded
    React.useEffect(() => {
        if (shot === null) return
        const src = shots[shot].src
        if (thumb(src) === src) return setSharp(shot)
        // the thumbnail is already cached, so it shows at once and the full image replaces it; Safari would otherwise open a thin, empty pop-up
        const im = new Image()
        im.onload = () => setSharp(shot)
        im.src = src
        return () => {
            im.onload = null
        }
    }, [shot])
    const step = (d: number) => setShot((i) => (i === null ? i : Math.min(shots.length - 1, Math.max(0, i + d))))

    React.useEffect(() => {
        const d = lb.current
        if (!d || shot === null) return
        if (!d.open) d.showModal() // native dialog: keeps focus inside, Esc closes, focus returns to the thumbnail
        if (lbBody.current) {
            lbBody.current.scrollTop = 0
            lbBody.current.focus({ preventScroll: true })
        }
    }, [shot])

    React.useEffect(() => {
        if (shot === null) return
        const html = document.documentElement
        const before = html.style.overflow
        html.style.overflow = "hidden"
        return () => {
            html.style.overflow = before
        }
    }, [shot === null])

    React.useEffect(() => {
        const secs = sections.map(([id]) => document.getElementById(id)).filter(Boolean) as HTMLElement[]
        const onScroll = () => {
            let cur = ""
            for (const s of secs) if (s.getBoundingClientRect().top < window.innerHeight * 0.4) cur = s.id
            setOn(cur)
        }
        onScroll()
        window.addEventListener("scroll", onScroll, { passive: true })
        return () => window.removeEventListener("scroll", onScroll)
    }, [])

    const theme = { "--a": p.accent, "--ai": p.accent } as React.CSSProperties
    const num = (id: string) => sections.findIndex(([x]) => x === id) + 1
    const early = p.build.filter((s) => IDEATION.includes(s.tag))
    const late = p.build.filter((s) => !IDEATION.includes(s.tag))
    const boards: Shot[] = p.process.map((s) => ({ src: s.image, label: s.label }))
    const find = (t: string) => p.findings.find((c) => c.title === t)!
    const middle = p.findings.filter((c) => !["Primary & secondary research data", ...ORDER].includes(c.title)).reverse() // personas, then the system they sit in
    const { path, steps, example, exampleTitle, fold, statement } = p.layer.analysis

    // a reflection that is a plan ("Next, I'd…") sits with the future work
    const planned = !!p.layer.planned && /^Next/.test(p.story?.reflection || "")
    const reflection = p.reflection.length ? (
        <div className="pp-block">
            <h3 className="pp-h3">{p.story?.reflection?.replace(/\.$/, "") || "Reflection"}</h3>
            <Points points={p.reflection} />
        </div>
    ) : null

    return (
        <OpenFigure.Provider value={open}>
        <div className="cs pp" style={theme}>
            <PaperStyle />
            <ChapterStyle />
            <BuildStyle />
            <LayerStyle deep={p.layer.deep} />
            <style>{CSS}</style>
            <aside className={p.company ? "cs-rail has-co" : "cs-rail"}>
                <a className="cs-back" href={p.backLink}>
                    ← Back to work
                </a>
                {p.company ? (
                    <p className="cs-co">
                        <img src={p.company.logo} alt="" />
                        {p.company.name}
                    </p>
                ) : null}
                <nav aria-label="Contents">
                    {sections.map(([id, label], i) => (
                        <a key={id} href={`#${id}`} className={on === id ? "on" : ""} aria-current={on === id ? "true" : undefined}>
                            <span>{i + 1}</span>
                            {label}
                        </a>
                    ))}
                </nav>
            </aside>

            <main className="cs-main">
                <header className="cs-top">
                    <div>
                        <p className="cs-meta">{p.meta.split(" · ").join(", ")}</p>
                        <h1 className={p.title.length > 14 ? "long" : undefined}>{p.title}</h1>
                        <p className="cs-head">{p.headline}</p>
                        <p className="pp-by">
                            <span>
                                <b>My role</b> {p.role.title}
                            </span>
                            <span>
                                {p.role.team === "Individual" ? <b>Individual project</b> : <><b>Team members</b> {p.role.team.replace(" members", "")}</>}
                            </span>
                            <span>
                                <b>Duration</b> {p.brief.duration}
                            </span>
                        </p>
                    </div>
                    {p.hero.link ? (
                        <a className="cs-live" href={p.hero.link} target="_blank" rel="noopener noreferrer">
                            <i aria-hidden="true" />
                            {p.hero.title}
                            <span aria-hidden="true">↗</span>
                            <em className="sr">(opens in a new tab)</em>
                        </a>
                    ) : null}
                    {p.paper ? (
                        <a className="cs-live cs-paper" href={p.paper.href} target="_blank" rel="noopener">
                            {p.paper.label}
                            <span aria-hidden="true">↗</span>
                            <em className="sr">(PDF, opens in a new tab)</em>
                        </a>
                    ) : null}
                    <Abstract rows={p.layer.glance} />
                    <figure className="pp-fig">
                        {p.hero.phones ? (
                            <div className="cs-stage" style={{ "--ar": p.hero.ratio } as React.CSSProperties}>
                                <Clip clip={p.hero.phones[0]} cls="phone side" />
                                <Clip clip={p.hero} cls="phone" />
                                <Clip clip={p.hero.phones[1]} cls="phone side" />
                            </div>
                        ) : (
                            <Clip clip={p.hero} cls="wide" ratio={p.hero.ratio || p.ratio} />
                        )}
                        <figcaption>{p.hero.label}</figcaption>
                    </figure>
                </header>

                <Section id="role" n={num("role")} title="My role">
                    <MyRole r={p.role} />
                </Section>

                <Section id="introduction" n={num("introduction")} title="Introduction">
                    <div className="pp-prose">
                        <p>{p.brief.background}</p>
                        <p>{p.brief.context}</p>
                    </div>
                    <p className="rf-quote">{p.understanding.quote}</p>
                    <div className="rf-stats">
                        {p.brief.impact.map((s) => (
                            <div className="rf-stat" key={s.l}>
                                <b>{s.n}</b>
                                <span>{s.l}</span>
                            </div>
                        ))}
                    </div>
                    {p.brief.impactNote ? <p className="cs-small">{p.brief.impactNote}</p> : null}
                    {p.note && p.nda ? (
                        <p className="cs-nda">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                <rect x="4" y="10.5" width="16" height="10.5" rx="2.5" />
                                <path d="M8 10.5V7.5a4 4 0 0 1 8 0v3" />
                                <circle cx="12" cy="15.5" r="1.3" fill="currentColor" stroke="none" />
                            </svg>
                            <span>{p.note}</span>
                        </p>
                    ) : p.note || p.link ? (
                        <p className="cs-small">
                            {p.note}{" "}
                            {p.link ? (
                                <a href={p.link.href} target="_blank" rel="noreferrer">
                                    {p.link.label}
                                </a>
                            ) : null}
                        </p>
                    ) : null}
                </Section>

                <Section id="related" n={num("related")} title="Related work">
                    <ResearchChapter c={p.related} read={p.read} bare />
                </Section>

                <Section id="method" n={num("method")} title="Method">
                    <p className="pp-lead">{p.methods.statement}</p>
                    <MethodsTable m={p.methods} />
                    <div className="pp-block">
                        <h3 className="pp-h3">Analysis</h3>
                        <p className="pp-p">{statement}</p>
                        {path ? null : <Flow steps={steps!} />}
                        <PathTable m={p.methods} />
                    </div>
                    {fold ? (
                        <div className="pp-block">
                            <h3 className="pp-h3">{fold.title}</h3>
                            <Notes
                                groups={[
                                    { label: fold.codesLabel, notes: fold.codes },
                                    { label: fold.themesLabel, notes: fold.themes },
                                ]}
                            />
                        </div>
                    ) : null}
                    <div className="pp-block">
                        <h3 className="pp-h3">{exampleTitle || "One finding, followed to a design"}</h3>
                        <Chain
                            links={
                                example ||
                                (p.methods.chain
                                    ? [
                                          { label: "What I saw", text: p.methods.chain.saw },
                                          { label: "What it means", text: p.methods.chain.means },
                                          { label: "What could help", text: p.methods.chain.could },
                                          { label: "What I designed", text: p.methods.chain.did },
                                      ]
                                    : [])
                            }
                        />
                    </div>
                </Section>

                <Section id="findings" n={num("findings")} title="Findings">
                    <p className="pp-lead">{p.research.statement}</p>
                    <ResearchChapter c={find("Primary & secondary research data")} read={p.read} />
                    <ResearchChapter c={find("User pain points")} read={p.read} />
                    <div className="pp-block">
                        <h3 className="pp-h3">{p.understanding.stickiesTitle}</h3>
                        <p className="pp-p">{p.understanding.method}</p>
                        <Notes groups={p.understanding.stickies} />
                    </div>
                    {middle.map((c) => (
                        <React.Fragment key={c.title}>
                            <ResearchChapter c={c} read={p.read} />
                            {c.title === "User persona" && p.ecosystem ? (
                                <div className="pp-block">
                                    <h3 className="pp-h3">Journey</h3>
                                    <p className="pp-p">{p.ecosystem.statement}</p>
                                    <figure className="pp-fig">
                                        <JourneyMap personas={p.ecosystem.personas} hubLabel={p.ecosystem.hubLabel} />
                                        <figcaption>{p.ecosystem.personas.length > 1 ? "The journey of each persona. Choose a person to see theirs." : `The journey of ${p.ecosystem.personas[0].role}.`}</figcaption>
                                    </figure>
                                </div>
                            ) : null}
                        </React.Fragment>
                    ))}
                    <ResearchChapter c={find("Key insights")} read={p.read} />
                </Section>

                <Section id="ideation" n={num("ideation")} title="Ideation">
                    {p.story?.did ? <p className="pp-lead">{p.story.did}</p> : null}
                    <div className="pp-block rf">
                        <h3 className="pp-h3">From insight to idea</h3>
                        <Blocks blocks={p.ideas} name="What we found, what it means and the opportunity in it" />
                    </div>
                    {p.why ? (
                        <div className="pp-block">
                            <h3 className="pp-h3">{p.why.title}</h3>
                            <p className="pp-p">{p.why.statement}</p>
                            <Points points={p.why.points} />
                            {p.why.clip ? (
                                <figure className="pp-fig">
                                    <Clip clip={p.why.clip} cls="wide" ratio={p.why.clip.ratio || p.ratio} />
                                    <figcaption>{p.why.clip.label}</figcaption>
                                </figure>
                            ) : null}
                        </div>
                    ) : null}
                    {p.constraints ? <ResearchChapter c={p.constraints} read={p.read} /> : null}
                    <Build steps={early} onOpen={open} />
                    {boards.length ? (
                        <div className="pp-block">
                            <h3 className="pp-h3">Structure and flows</h3>
                            <figure className="pp-fig">
                                <div className={boards.length === 3 ? "bd-set three" : "bd-set"}>
                                    <Shots shots={boards} onOpen={open} />
                                </div>
                                <figcaption>{boards.length > 1 ? "Working boards. Open one to read it in full." : boards[0].label}</figcaption>
                            </figure>
                        </div>
                    ) : null}
                    <div className="pp-block">
                        <h3 className="pp-h3">Decisions and their evidence</h3>
                        <p className="pp-p">{p.layer.evidence.statement}</p>
                        <Evidence e={p.layer.evidence} />
                    </div>
                </Section>

                <Section id="interface" n={num("interface")} title="Interface design">
                    {p.didNote ? <p className="pp-lead">{p.didNote}</p> : null}
                    {p.annotated.map((a) => (
                        <AnnotatedScreens a={a} key={a.title} onOpen={open} />
                    ))}
                    <Build steps={late} onOpen={open} />
                    {p.plates.map((x) => (
                        <div className="pp-block" key={x.title}>
                            <h3 className="pp-h3">{x.title}</h3>
                            <p className="pp-p">{x.text}</p>
                            <figure className="pp-fig">
                                {x.shots.length > 1 ? (
                                    <div className="bd-set">
                                        <Shots shots={x.shots} onOpen={open} />
                                    </div>
                                ) : (
                                    <Shots shots={x.shots} onOpen={open} bare />
                                )}
                                <figcaption>{x.caption}</figcaption>
                            </figure>
                        </div>
                    ))}
                    <div className="pp-block">
                        <h3 className="pp-h3">{p.did.length > 1 ? "The final screens, in use" : "The final screens"}</h3>
                        {p.layer.built ? <Built b={p.layer.built} /> : null}
                        <div className="cs-flows">
                            {p.did.map((d) => (
                                <figure className="pp-fig" key={d.lead}>
                                    {d.phones ? (
                                        <div className="cs-phones">
                                            {d.clips.map((c) => (
                                                <div className="cs-ph" key={c.src}>
                                                    <Clip clip={c} cls="phone" />
                                                    {c.label ? <small>{c.label}</small> : null}
                                                </div>
                                            ))}
                                        </div>
                                    ) : (
                                        <Clip clip={d.clips[0]} cls="wide" ratio={d.clips[0].ratio || p.ratio} />
                                    )}
                                    <figcaption>
                                        <b>{d.lead}</b> {d.text}
                                    </figcaption>
                                </figure>
                            ))}
                        </div>
                    </div>
                </Section>

                {p.flows ? (
                    <Section id="flows" n={num("flows")} title="Key flows">
                        <p className="pp-lead">{p.flows.lead}</p>
                        {p.flows.items.map((a) => (
                            <AnnotatedScreens a={a} key={a.title} onOpen={open} media={a.clip ? <Clip clip={a.clip} cls="wide" ratio={a.clip.ratio} /> : undefined} />
                        ))}
                    </Section>
                ) : null}

                <Section id="discussion" n={num("discussion")} title="Discussion">
                    <p className="pp-lead">{p.gaps.statement}</p>
                    <GapTable g={p.gaps} />
                    {p.gaps.note ? <p className="cs-small">{p.gaps.note}</p> : null}
                    <div className="pp-block" id="limits">
                        <h3 className="pp-h3">{p.layer.limits.title}</h3>
                        <Limits l={p.layer.limits} />
                    </div>
                    {planned ? null : reflection}
                </Section>

                {p.layer.planned ? (
                    <Section id="future" n={num("future")} title="Future work">
                        <Planned p={p.layer.planned} />
                        {planned ? reflection : null}
                    </Section>
                ) : null}

                {p.layer.references ? (
                    <Section id="references" title="References">
                        <References r={p.layer.references} />
                    </Section>
                ) : null}

                <dialog
                    className="cs-lb"
                    ref={lb}
                    aria-labelledby="cs-lb-t"
                    onClose={() => {
                        if (lb.current?.open) return // a quick click on the next thumbnail may have reopened it already
                        setShot(null)
                        if (lbPointer.current) (document.activeElement as HTMLElement | null)?.blur?.() // closed with the mouse: no ring left on the thumbnail
                        lbPointer.current = false
                    }}
                    onClick={(e) => {
                        if (e.target === lb.current) closeLb() // a click on the backdrop lands on the dialog itself
                    }}
                    onKeyDown={(e) => {
                        if (e.key === "ArrowRight") step(1)
                        if (e.key === "ArrowLeft") step(-1)
                    }}
                >
                    {shot !== null ? (
                        <>
                            <header className="cs-lb-head">
                                <h3 id="cs-lb-t">{shots[shot].label}</h3>
                                <small>
                                    {shot + 1} / {shots.length}
                                </small>
                                <button type="button" className="cs-lb-btn" aria-label="Previous image" disabled={shot === 0} onClick={() => step(-1)}>
                                    ‹
                                </button>
                                <button type="button" className="cs-lb-btn" aria-label="Next image" disabled={shot === shots.length - 1} onClick={() => step(1)}>
                                    ›
                                </button>
                                <button type="button" className="cs-lb-btn" aria-label="Close" onClick={closeLb}>
                                    ✕
                                </button>
                            </header>
                            <div className="cs-lb-body" ref={lbBody} tabIndex={0}>
                                <Figure src={sharp === shot ? shots[shot].src : thumb(shots[shot].src)} alt={shots[shot].label} />
                            </div>
                        </>
                    ) : null}
                </dialog>

                <a className="cs-next" href={p.next.link}>
                    <div>
                        <small>Next project</small>
                        <b>{p.next.title}</b>
                    </div>
                    <span aria-hidden="true">→</span>
                </a>
            </main>
        </div>
        </OpenFigure.Provider>
    )
}

const Points = ({ points }: { points: { label: string; text: string }[] }) => (
    <div className="cs-refl">
        {points.map((r) => (
            <div className="cs-card" key={r.label}>
                <h4 className="cs-eye">{r.label}</h4>
                <p>{r.text}</p>
            </div>
        ))}
    </div>
)
