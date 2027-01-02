// The opening, in pixels. Everything sits on one grid of 4px squares:
//   arrive()  the page opens as loose lavender pixels, and they gather into the hero: the words, the stickies and me. Then the
//             real thing fades in on top. It never holds the page up: a click, a key, a scroll or a tap ends it, and css/home.css
//             shows the hero by itself if this file never runs
//   sky()     what stays behind the hero: a very faint drift of the same pixels, that gathers a little around the pointer
// Reduced motion: no opening, and the sky stands still.

const CELL = 4
const LAVENDER = [178, 166, 232]
const clamp = (v, a, b) => Math.min(b, Math.max(a, v))
const smooth = (a, b, v) => ((v = clamp((v - a) / (b - a), 0, 1)), v * v * (3 - 2 * v))
const ink = (r, g, b, a = 255) => ((a << 24) | (b << 16) | (g << 8) | r) >>> 0

// 4x4 ordered dither, the same pattern as the timeline's clouds
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((v) => (v + 0.5) / 16)
// the same at 8x8, for a sky with only a few pixels in it
const FINE = Array.from({ length: 64 }, (_, i) => BAYER[((i >> 3) & 3) * 4 + (i & 3)] + ([0, 2, 3, 1][(i >> 5) * 2 + ((i >> 2) & 1)] - 1.5) / 64)

// soft cloud noise, made once and tiled
const NW = 256, NH = 128
const noise = new Float32Array(NW * NH)
{
    let seed = 7
    const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647
    for (const [gx, gy, amp] of [[5, 5, 0.55], [12, 10, 0.3], [28, 20, 0.15]]) {
        const g = Array.from({ length: gx * gy }, rand)
        for (let y = 0; y < NH; y++)
            for (let x = 0; x < NW; x++) {
                const fx = (x / NW) * gx, fy = (y / NH) * gy
                const x0 = fx | 0, y0 = fy | 0
                const u = smooth(0, 1, fx - x0), v = smooth(0, 1, fy - y0)
                const at = (i, j) => g[((y0 + j) % gy) * gx + ((x0 + i) % gx)]
                noise[y * NW + x] += amp * ((at(0, 0) * (1 - u) + at(1, 0) * u) * (1 - v) + (at(0, 1) * (1 - u) + at(1, 1) * u) * v)
            }
    }
}

function layer(hero, name) {
    const canvas = document.createElement("canvas")
    canvas.className = `intro__pixels ${name}`
    canvas.setAttribute("aria-hidden", "true")
    hero.append(canvas)
    const pen = canvas.getContext("2d")
    const l = { canvas, w: 0, h: 0 }
    l.size = () => {
        const w = Math.ceil(hero.clientWidth / CELL), h = Math.ceil(hero.clientHeight / CELL)
        if (!w || !h || (w === l.w && h === l.h)) return false
        canvas.width = l.w = w
        canvas.height = l.h = h
        canvas.style.width = `${w * CELL}px`
        canvas.style.height = `${h * CELL}px`
        l.img = pen.createImageData(w, h)
        l.px = new Uint32Array(l.img.data.buffer)
        return true
    }
    l.show = () => pen.putImageData(l.img, 0, 0)
    l.size()
    return l
}

/* ------------------------------ the sky behind the hero ------------------------------ */

export function sky(hero, calm) {
    const l = layer(hero, "intro__pixels--sky")
    const FAINT = 26, LIT = 62 // how solid a pixel is out of 255: anywhere, and right at the pointer
    const REACH = 30 // squares around the pointer
    const pointer = { x: 0, y: 0, to: 0, near: 0 }
    let on = false, running = false, last = 0

    function draw(now) {
        const { w, h, px } = l
        const t = calm ? 0 : now / 900
        for (let y = 0; y < h; y++)
            for (let x = 0; x < w; x++) {
                const n = noise[((y * 1.4) & (NH - 1)) * NW + ((x + t) & (NW - 1))]
                let d = 0.075 * smooth(0.46, 0.74, n), glow = 0
                if (pointer.near > 0.02) {
                    const q = Math.hypot(x - pointer.x, y - pointer.y) / REACH
                    if (q < 1) d += 0.26 * (glow = pointer.near * (1 - q) * (1 - q))
                }
                px[y * w + x] = d > FINE[(y & 7) * 8 + (x & 7)] ? ink(...LAVENDER, FAINT + LIT * glow) : 0
            }
        l.show()
    }
    function tick(now) {
        if (!on || document.hidden) return (running = false)
        requestAnimationFrame(tick)
        // slow on purpose: the pixels tick, they don't slide. Quicker only while the pointer is with them
        if (now - last < (pointer.to || pointer.near > 0.02 ? 50 : 220)) return
        last = now
        pointer.near += (pointer.to - pointer.near) * 0.16
        draw(now)
    }
    const wake = () => {
        if (running || calm) return
        running = true
        requestAnimationFrame(tick)
    }
    draw(0)
    new ResizeObserver(() => l.size() && draw(last)).observe(hero)
    if (calm) return
    new IntersectionObserver(([e]) => (on = e.isIntersecting) && wake()).observe(hero)
    document.addEventListener("visibilitychange", wake)
    let gone
    const here = (e) => {
        const b = hero.getBoundingClientRect()
        pointer.x = (e.clientX - b.left) / CELL
        pointer.y = (e.clientY - b.top) / CELL
        pointer.to = 1
        clearTimeout(gone)
        if (e.pointerType !== "mouse") gone = setTimeout(() => (pointer.to = 0), 700)
    }
    hero.addEventListener("pointermove", here, { passive: true })
    hero.addEventListener("pointerdown", here, { passive: true })
    hero.addEventListener("pointerleave", () => (pointer.to = 0))
}

/* ------------------------------ the opening ------------------------------ */

// the hero as it's laid out right now, painted roughly at one pixel for each css pixel: its colours are what the squares become
function paint(hero, me) {
    const box = hero.getBoundingClientRect()
    const c = document.createElement("canvas")
    c.width = Math.ceil(box.width / CELL) * CELL
    c.height = Math.ceil(box.height / CELL) * CELL
    const pen = c.getContext("2d")
    const rect = (el) => {
        const b = el.getBoundingClientRect()
        return [b.left - box.left, b.top - box.top, b.width, b.height]
    }
    const portrait = hero.querySelector(".intro__portrait")
    if (me.still()) pen.drawImage(me.still(), ...rect(portrait))
    for (const el of hero.querySelectorAll(".btn")) {
        const [x, y, w, h] = rect(el)
        const main = el.classList.contains("btn--main")
        pen.beginPath()
        pen.roundRect(x + 1, y + 1, w - 2, h - 2, h / 2)
        pen.fillStyle = main ? "#5a46c6" : "#fff"
        pen.fill()
        if (main) continue
        pen.lineWidth = 3
        pen.strokeStyle = "#b9aee8"
        pen.stroke()
    }
    for (const el of hero.querySelectorAll(".note--front")) {
        pen.fillStyle = getComputedStyle(el).getPropertyValue("--paper-c")
        pen.fillRect(...rect(el))
        const photo = el.querySelector("img")
        if (photo?.complete && photo.naturalWidth) pen.drawImage(photo, ...rect(photo))
    }
    const range = document.createRange()
    const words = document.createTreeWalker(hero, NodeFilter.SHOW_TEXT)
    while (words.nextNode()) {
        const node = words.currentNode
        const el = node.parentElement
        if (!node.data.trim() || el.closest(".note--back")) continue
        const s = getComputedStyle(el)
        pen.font = `${s.fontWeight} ${s.fontSize} ${s.fontFamily}`
        pen.letterSpacing = s.letterSpacing === "normal" ? "0px" : s.letterSpacing
        pen.fillStyle = s.color
        for (const m of node.data.matchAll(/\S+/g)) {
            range.setStart(node, m.index)
            range.setEnd(node, m.index + m[0].length)
            const b = range.getBoundingClientRect()
            const f = pen.measureText(m[0])
            pen.fillText(m[0], b.left - box.left, b.top - box.top + (b.height + f.fontBoundingBoxAscent - f.fontBoundingBoxDescent) / 2)
        }
    }
    // and down to one pixel for each square
    const small = document.createElement("canvas")
    small.width = c.width / CELL
    small.height = c.height / CELL
    const eye = small.getContext("2d")
    eye.imageSmoothingQuality = "high"
    eye.drawImage(c, 0, 0, small.width, small.height)
    return eye.getImageData(0, 0, small.width, small.height).data
}

const LOOSE = 260, TRAVEL = 820, SPREAD = 420 // ms: how long they float, how long one takes, how far apart they leave

// resolves when the hero is there
export function arrive(hero, me) {
    return new Promise((done) => {
        const l = layer(hero, "intro__pixels--arrive")
        const { w, h, px } = l
        const data = paint(hero, me)
        const bits = []
        for (let i = 0; i < w * h; i++) {
            const a = data[i * 4 + 3]
            if (a < 70) continue
            const x = i % w, y = (i / w) | 0
            // from somewhere around where it's going, further out the later it leaves
            const turn = Math.random() * Math.PI * 2, far = (0.15 + Math.random() * 0.85) * Math.max(40, w * 0.3)
            const x0 = x + Math.cos(turn) * far, y0 = y + Math.sin(turn) * far * 0.8
            bits.push({
                x, y, a,
                // anywhere at all, if that would be off the edge
                x0: x0 < 0 || x0 >= w ? Math.random() * w : x0, y0: y0 < 0 || y0 >= h ? Math.random() * h : y0,
                bend: (Math.random() - 0.5) * 24,
                wait: LOOSE + SPREAD * (0.65 * (x / w) + 0.35 * Math.random()),
                c: [data[i * 4], data[i * 4 + 1], data[i * 4 + 2]],
            })
        }
        const t0 = performance.now()
        let over = false
        const end = () => {
            if (over) return
            over = true
            for (const type of ["pointerdown", "keydown", "wheel", "touchmove"]) removeEventListener(type, end)
            l.canvas.classList.add("is-done")
            setTimeout(() => l.canvas.remove(), 500)
            done()
        }
        for (const type of ["pointerdown", "keydown", "wheel", "touchmove"]) addEventListener(type, end, { passive: true })
        const frame = (now) => {
            if (over) return
            const t = now - t0
            px.fill(0)
            const born = clamp(t / 220, 0, 1)
            for (const b of bits) {
                const p = clamp((t - b.wait) / TRAVEL, 0, 1)
                const e = p * p * (3 - 2 * p)
                const arc = Math.sin(e * Math.PI) * b.bend
                const drift = (1 - e) * t * 0.006
                const x = Math.round(b.x0 + (b.x - b.x0) * e + arc * 0.5 + drift), y = Math.round(b.y0 + (b.y - b.y0) * e + arc)
                if (x < 0 || y < 0 || x >= w || y >= h) continue
                const k = smooth(0.35, 1, p)
                const mix = (i) => LAVENDER[i] + (b.c[i] - LAVENDER[i]) * k
                px[y * w + x] = ink(mix(0), mix(1), mix(2), born * (120 + (b.a - 120) * k))
            }
            l.show()
            t < LOOSE + SPREAD + TRAVEL + 90 ? requestAnimationFrame(frame) : end()
        }
        requestAnimationFrame(frame)
    })
}
