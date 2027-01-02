// The opening screen. The words are plain HTML. It adds:
//   the portrait     me in pixels (js/pixel-me.js). It only draws while someone is pointing at it
//   the stickies     four around me, the pink one tells the story of my name: click to flip one, click again (or anywhere, or Escape) to flip it back
//   the pixels       the page opens as pixels that gather into the hero, and a few stay behind it (js/intro-pixels.js)
import { pixelMe, TALL } from "./pixel-me.js?v=3"
import { sky, arrive } from "./intro-pixels.js?v=3"

const calm = matchMedia("(prefers-reduced-motion: reduce)").matches
const box = document.querySelector(".intro__me")
const canvas = box.querySelector(".intro__portrait")
const me = pixelMe(canvas, { calm, onScale: stand })

function stand() {
    // in the room the stickies leave (the padding in css/home.css), feet on its floor
    const s = getComputedStyle(box)
    const [t, r, b, l] = ["Top", "Right", "Bottom", "Left"].map((side) => parseFloat(s[`padding${side}`]))
    const h = me.fit(Math.min(box.clientHeight - t - b, (box.clientWidth - l - r) * TALL))
    const at = me.place((box.clientWidth - h / TALL) / 2, box.clientHeight - b, h)
    box.style.setProperty("--x", `${at.x}px`)
    box.style.setProperty("--pw", `${at.w}px`)
    box.style.setProperty("--y", `${at.y}px`)
    box.style.setProperty("--ph", `${at.h}px`)
}
stand()
new ResizeObserver(stand).observe(box)
me.ready.then(() => canvas.classList.add("is-here")).catch(() => {})

let ticking = false
const tick = (now) => {
    me.step(now)
    if ((ticking = me.playing())) requestAnimationFrame(tick)
}
const wake = () => {
    if (!ticking && me.playing()) (ticking = true), requestAnimationFrame(tick)
}
const at = (e) => {
    const b = box.getBoundingClientRect()
    return [e.clientX - b.left, e.clientY - b.top]
}
let touch = false
box.addEventListener("pointerdown", (e) => (touch = e.pointerType !== "mouse"))
box.addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse") return
    me.point(...at(e), !e.target.closest("button, a"))
    wake()
})
box.addEventListener("pointerleave", () => me.leave())
box.addEventListener("click", (e) => {
    if (e.target.closest("button, a") || !me.hit(...at(e))) return
    me.poke(touch)
    wake()
})

// one sticky open at a time
const stories = [...document.querySelectorAll(".intro__story")]
const flip = (story, on) => {
    story.classList.toggle("is-open", on)
    story.setAttribute("aria-expanded", String(on))
    story.querySelectorAll(".note").forEach((face, i) => face.setAttribute("aria-hidden", String(on ? i === 0 : i === 1)))
}
const open = (story) => story.classList.contains("is-open")
document.addEventListener("click", (e) => !e.target.closest(".intro__handle") && stories.forEach((s) => (s.contains(e.target) ? flip(s, !open(s)) : open(s) && flip(s, false))))
addEventListener("keydown", (e) => e.key === "Escape" && stories.forEach((s) => open(s) && flip(s, false)))

// the opening: loose pixels gather into all of the above
const hero = document.querySelector(".intro")
const root = document.documentElement
const wait = (ms) => new Promise((r) => setTimeout(r, ms))
sky(hero, calm)
if (root.classList.contains("is-arriving")) {
    // the right letters and the portrait, but not for much longer than a second
    const sheet = document.querySelector('link[href*="fonts.googleapis.com/css2"]')
    const known = sheet.media === "all" ? Promise.resolve() : new Promise((r) => sheet.addEventListener("load", r, { once: true }))
    const fonts = known.then(() => Promise.all(["600 60px 'Mona Sans'", "400 18px 'Mona Sans'", "500 36px Caveat"].map((f) => document.fonts.load(f))))
    Promise.race([Promise.allSettled([fonts, me.ready]), wait(1200)])
        .then(() => root.classList.contains("is-arriving") && !scrollY && arrive(hero, me))
        .catch(() => {})
        .then(() => root.classList.remove("is-arriving"))
}
