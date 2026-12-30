// One entry per case-study page: the layout and the content passed to it.
// Links are relative to /work/<slug>/ so they work under GitHub Pages' /Portfolio/ path.
// The page content lives in briefs.mjs. 3TFlow is under NDA: its page (threetflow.mjs) shows public screens and Turiya's research synthesis only.
import { lumi, dentigo, kg, pip } from "./briefs.mjs"
import { copilot } from "./research-copilot.mjs"
import { doodleverse } from "./research-doodleverse.mjs"
import { threetflow, ndaVeil } from "./threetflow.mjs"
import { methods } from "./methods.mjs"
import { gaps } from "./reflections.mjs"
import { pipLayer } from "./pip-layer.mjs"
import { copilotLayer, lumiLayer, dentigoLayer } from "./research-layers.mjs"
import { kgLayer, doodleverseLayer, threetflowLayer } from "./research-layers-more.mjs"
import { read } from "./narratives.mjs"
import { kgBuild, copilotBuild, lumiBuild, dentigoBuild, doodleverseBuild, pipBuild } from "./build-steps.mjs"

import { paper } from "./paper.mjs"

const home = { backLink: "../../#work" }
const bg = "rgb(245, 243, 234)"
const FILE = "CaseStudy"

export const pages = [
    { slug: "lumi", file: FILE, title: "Lumi — case study · Turiya Joshi", bg, props: paper("lumi", { ...home, methods: methods["lumi"], read: read["lumi"], gaps: gaps["lumi"], ...lumi, build: lumiBuild, layer: lumiLayer, next: { title: "Dentigo", link: "../dentigo/" } }) },
    { slug: "copilot", file: FILE, title: "Adaptive Emotional AI Co-Pilot — case study · Turiya Joshi", bg, props: paper("copilot", { ...home, methods: methods["copilot"], read: read["copilot"], gaps: gaps["copilot"], ...copilot, build: copilotBuild, layer: copilotLayer, next: { title: "Lumi", link: "../lumi/" } }) },
    { slug: "dentigo", file: FILE, title: "Dentigo — case study · Turiya Joshi", bg, props: paper("dentigo", { ...home, methods: methods["dentigo"], read: read["dentigo"], gaps: gaps["dentigo"], ...dentigo, build: dentigoBuild, layer: dentigoLayer, next: { title: "Doodleverse", link: "../doodleverse/" } }) },
    { slug: "doodleverse", file: FILE, title: "Doodleverse — case study · Turiya Joshi", bg, props: paper("doodleverse", { ...home, methods: methods["doodleverse"], read: read["doodleverse"], gaps: gaps["doodleverse"], ...doodleverse, build: doodleverseBuild, layer: doodleverseLayer, next: { title: "3TFlow", link: "../3tflow/" } }) },
    { slug: "3tflow", file: FILE, title: "3TFlow — case study · Turiya Joshi", bg, ...ndaVeil, props: paper("3tflow", { ...home, methods: methods["3tflow"], read: read["3tflow"], gaps: gaps["3tflow"], ...threetflow, layer: threetflowLayer, next: { title: "KG Hub", link: "../encora/" } }) },
    { slug: "encora", file: FILE, title: "KG Hub (Encora) — case study · Turiya Joshi", bg, props: paper("encora", { ...home, methods: methods["encora"], read: read["encora"], gaps: gaps["encora"], ...kg, build: kgBuild, layer: kgLayer, next: { title: "Pip", link: "../pip/" } }) },
    { slug: "pip", file: FILE, title: "Pip — case study · Turiya Joshi", bg, props: paper("pip", { ...home, methods: methods["pip"], read: read["pip"], gaps: gaps["pip"], ...pip, build: pipBuild, layer: pipLayer, next: { title: "Adaptive Emotional AI Co-Pilot", link: "../copilot/" } }) },
]
