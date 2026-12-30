// The parts under the first screens: the timeline, the archive, the garden and the pixels between them.
// They're fetched once the opening has been painted, or at once when someone heads for them.
const target = () => {
    try {
        return location.hash.length > 1 && document.getElementById(decodeURIComponent(location.hash.slice(1)))
    } catch {
        return null
    }
}

let all = null
let built = false
const load = () =>
    (all ??= (async () => {
        await Promise.all([import("./journey.js?v=59"), import("./about.js?v=65"), import("./garden.js?v=36")])
        await import("./team.js?v=28") // sits inside the archive
        // they decorate what the others build
        await Promise.all([import("./pixels.js?v=4"), import("./rest.js?v=2")])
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
    const soon = () => load()
    for (const type of ["scroll", "pointerdown", "keydown"]) addEventListener(type, soon, { once: true, passive: true })
    const idle = window.requestIdleCallback || ((f) => setTimeout(f, 300))
    const start = () => idle(soon, { timeout: 1500 })
    document.readyState === "complete" ? start() : addEventListener("load", start, { once: true })
}
