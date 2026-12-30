// The timeline, right under the opening, and the garden at the end of the page.
// The timeline is fetched as soon as the opening has been painted; the garden waits for a quiet moment, or for someone to head there.
const target = () => {
    try {
        return location.hash.length > 1 && document.getElementById(decodeURIComponent(location.hash.slice(1)))
    } catch {
        return null
    }
}

let timeline = null
const loadTimeline = () => (timeline ??= import("./journey.js?v=62"))

let all = null
let built = false
const load = () =>
    (all ??= (async () => {
        await Promise.all([loadTimeline(), import("./garden.js?v=37")])
        await import("./rest.js?v=3")
        built = true
    })())

// a link to a part further down: build the page first, so it lands in the right place
const goTo = (el) => load().then(() => requestAnimationFrame(() => el.scrollIntoView()))
document.addEventListener("click", (e) => {
    const a = e.target.closest?.('a[href^="#"]')
    if (!a || built) return
    const el = document.getElementById(a.getAttribute("href").slice(1))
    if (el) goTo(el)
})
if (target()) goTo(target())
else {
    requestAnimationFrame(() => setTimeout(loadTimeline))
    const soon = () => load()
    for (const type of ["scroll", "pointerdown", "keydown"]) addEventListener(type, soon, { once: true, passive: true })
    const idle = window.requestIdleCallback || ((f) => setTimeout(f, 300))
    const start = () => idle(soon, { timeout: 1500 })
    document.readyState === "complete" ? start() : addEventListener("load", start, { once: true })
}
