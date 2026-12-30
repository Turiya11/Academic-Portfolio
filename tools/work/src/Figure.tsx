// An <img> that draws our own SVG diagrams inline. An SVG inside <img> cannot use the page's web font and falls back to
// Helvetica; inline, the system maps are set in Mona Sans like everything around them. Other images stay plain <img>.
import * as React from "react"

const cache = new Map<string, Promise<string>>()
const load = (src: string) => {
    if (!cache.has(src))
        cache.set(
            src,
            fetch(src)
                .then((r) => (r.ok ? r.text() : ""))
                // prefix the ids, so a marker or shadow never picks up another drawing's
                .then((t) => t.slice(Math.max(0, t.indexOf("<svg"))).replace(/id="(\w+)"/g, 'id="map-$1"').replace(/url\(#(\w+)\)/g, "url(#map-$1)"))
                .catch(() => ""),
        )
    return cache.get(src)!
}

export default function Figure({ src, alt, ...rest }: React.ImgHTMLAttributes<HTMLImageElement> & { src: string; alt: string }) {
    const [svg, setSvg] = React.useState("")
    React.useEffect(() => {
        setSvg("")
        if (!src.endsWith(".svg")) return
        let live = true
        load(src).then((t) => live && setSvg(t))
        return () => {
            live = false
        }
    }, [src])
    return svg ? <span className="fig-svg" role="img" aria-label={alt} dangerouslySetInnerHTML={{ __html: svg }} /> : <img src={src} alt={alt} {...rest} />
}
