// The opening screen. The words are plain HTML and don't wait for this file. It adds:
//   the portrait     me in pixels (js/pixel-me.js). It only draws while someone is pointing at it
//   the name story   a small dialog, opened by the pink sticky
import { pixelMe, TALL } from "./pixel-me.js?v=3"

const calm = matchMedia("(prefers-reduced-motion: reduce)").matches
const box = document.querySelector(".intro__me")
const canvas = box.querySelector(".intro__portrait")
const me = pixelMe(canvas, { calm, onScale: stand })

function stand() {
    const h = me.fit(box.clientHeight)
    // to the right of the sticky, feet on the floor of the box
    const free = box.clientWidth - h / TALL
    me.place(Math.max(0, free * 0.72), box.clientHeight, h)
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
    me.point(...at(e), !e.target.closest("button"))
    wake()
})
box.addEventListener("pointerleave", () => me.leave())
box.addEventListener("click", (e) => {
    if (e.target.closest("button") || !me.hit(...at(e))) return
    me.poke(touch)
    wake()
})

const story = document.getElementById("name-story")
document.querySelector(".intro__story").addEventListener("click", () => story.showModal())
story.addEventListener("click", (e) => (e.target === story || e.target.closest(".story__close")) && story.close())
