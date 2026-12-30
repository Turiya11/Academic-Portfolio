# Turiya Joshi — Portfolio

Hand-built portfolio site 

```
index.html          the page: opening, timeline, selected work, experience, about, garden
about/              sends old links to the About section on the home page
css/styles.css      shared styles; css/brand.css has the colours and type sizes
css/home.css        the opening, experience, nav
js/intro.js         the opening's portrait, and the sticky that flips to the story behind my name
js/later.js         loads the timeline and garden after the first screen
js/pixel-me.js      the portrait: me in pixels, drawn square by square, and what I do when someone points at me (parts: assets/images/turiya-parts.webp)
js/liquid.js        liquid glass that bends what's behind it (Chromium; frosted glass elsewhere)
js/rest.js          rests sections that are off screen (loops pause; far ones are not drawn)
js/butterflies.js   the glowing dots with a card, and the hoverable butterflies they stand in for (port of the Framer ButterflyHero)
js/pixel-butterfly.js  the three pixel butterflies that fly along the timeline
js/pixel-cloud.js   the pixel clouds behind the timeline
js/journey.js       "My design journey" horizontal timeline
js/about.js         the About section: the archive card and the "Hello world!" folder. Parked folders: thoughts (js/thoughts.js), what I can do for you, the wall, calendar, record player, things I like
js/team.js          the jigsaw in the "team" folder; it flips over to me behind my MacBook, with glass cards coming out of it (content at the top)
js/garden.js        the garden footer (port of the Framer GardenFooter)
js/notes.js         sends visitors' notes (garden form, brainboard stickies) to the private Google Sheet: "Academic" tab for this site, "Work" for the other portfolio (script: tools/garden-notes/Code.gs)
work/<project>/     case-study pages (built, see below)
assets/images/      illustration, cloud and star images
tools/              dev-only helpers (asset builder, screenshot script)
```

Run locally: `python3 -m http.server 4175` in this folder, then open http://localhost:4175.

Case-study pages (`work/lumi`, `work/dentigo`, `work/encora`, `work/pip`) share one layout,
`tools/work/src/CaseStudy.tsx`, and their words live in `tools/work/briefs.mjs`.
Each case study reads like a paper: `tools/work/paper.mjs` sorts a project's content into the sections and holds the annotated screens,
`tools/work/src/CaseStudy.tsx` and `Paper.tsx` lay it out, and `ResearchChapters.tsx` draws the findings. Figures and tables number themselves. The paragraphs that open each one are in
`tools/work/narratives.mjs`; "My role" and the team sizes are in `roles.mjs` (no teammate names); the findings, limits and next steps are in `research-layers.mjs` and `research-layers-more.mjs`.
After changing either: `cd tools/work && npm install && npm run build`.
`work/3tflow` is a static page, parked under NDA. The older page components in `tools/work/src/` are no longer built.

Every screen on those pages is a video in `assets/video/work/`. Lumi, Dentigo and KG Hub are walkthroughs of the real
screens with a scripted pointer: the steps are in `tools/work/video/scenes.mjs`, the screens in `tools/work/video/shots/`
and `assets/images/`. With the site running on :4175, `cd tools/work/video && node render.mjs` renders all of them,
and `node render.mjs lm-mood` renders one. Pip's clips are trimmed from the real prototype recordings with `clip.swift`.
Both tools need Chrome and macOS (they encode through AVFoundation, no ffmpeg).

