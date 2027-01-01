// Turns a project's content into the shape of a paper: abstract, introduction, related work, method, findings, ideation, interface design,
// discussion, future work. The words come from briefs.mjs, the research files and the research layers; this file only says what goes where,
// and adds the figure captions and the notes on the annotated screens. Every note repeats something already recorded in those files.
import { flows } from "./flows.mjs"
import { roles } from "./roles.mjs"
const site = (p) => `../../assets/images/${p}`
const still = (p) => `../../assets/video/work/${p}.jpg`

// blocks that are ideas, not findings: [chapter title, block numbers] moved to Ideation, in reading order
const IDEAS = {
    lumi: [["Key insights", [2]]],
    copilot: [["Key insights", [1, 2, 3]]],
    dentigo: [["Key insights", [1, 2, 3]]],
    doodleverse: [["Key insights", [1, 2]]],
    "3tflow": [["Key insights", [2, 3, 4, 5]]],
    encora: [["Key insights", [1, 2]], ["System mapping", [3]]],
    pip: [["Key insights", [1, 2]], ["Competitive analysis", [2]]],
}

// figure captions for the sketches, wireframes and boards in build-steps.mjs, by step
const CAPTIONS = {
    lumi: {
        Sketches: "Storyboard of the concept in six panels.",
        "Lo-fi": "Fourteen low-fidelity screens for the mother, her partner and the family.",
        "Style guide": "Colour and type.",
        "UI elements": "Mood characters, task cards, grounding prompts and the tab bar.",
    },
    copilot: {
        Sketches: "Twelve sketches of sensing, warning and answering.",
        "Lo-fi": "Nine wireframes, grouped by whether the car is parked, driving or asking for a decision.",
        Iteration: "Heuristic review of the first screens, with the fix each finding led to.",
        "Style guide": "Driver states, surfaces and type.",
        "UI elements": "One grammar for six alert types.",
    },
    "3tflow": {
        Sketches: "Three notebook pages from the project.",
        "Lo-fi": "Wireframe sketches of the six flows, redrawn for this page.",
        Iteration: "Five layouts for the same tickets, with what each is best for.",
    },
    dentigo: { Sketches: "Storyboards of a complex crown and of a clinic's first order.", "Style guide": "Brand colours and neutrals." },
    doodleverse: {
        Iteration: "The how-to-play panel, before and after.",
        "Style guide": "Glowing ink in the passthrough room.",
        "UI elements": "What a child can see and touch, and what each part signals.",
    },
    encora: {
        Sketches: "Eight sketchbook pages, from a graph-first to a question-first product.",
        "Style guide": "Colour and type.",
        "UI elements": "Buttons, tags, avatars and the navigation bar in each state.",
    },
    pip: {
        Sketches: "Eight sketches of Pip in the headset.",
        "Lo-fi": "Eighteen low-fidelity screens: capture, orbit, thought card, AR and reminders.",
        "Style guide": "The design system, drawn live. Drag the model to turn it.",
        "UI elements": "The avatar picker.",
    },
}

// screens with numbered notes. x and y are percentages of the screen; what: what is on it, why: the finding it answers
const m = (x, y) => ({ x, y })
const ANNOTATED = {
    lumi: [
        {
            title: "Annotated screens",
            text: "Three screens carry the idea: she checks in, a pattern appears over days, and her partner hears about it gently.",
            caption: "The mother's home, her mood patterns and the partner's home.",
            phones: true,
            screens: [
                { src: site("lumi/home.jpg"), alt: "Lumi home for the mother, with a row of mood characters and a journal button", marks: [m(8, 17.5), m(94, 69), m(12, 86.5)] },
                { src: site("lumi/patterns.jpg"), alt: "Mood patterns over seven days, with a pattern notice", marks: [m(8, 53)] },
                { src: site("lumi/partner.jpg"), alt: "The partner's home, with a message that Neha may need extra support", marks: [m(8, 13.5), m(8, 34)] },
            ],
            notes: [
                { t: "A check-in in one tap", what: "She picks a character instead of filling in a form.", why: "Mothers may recognise their symptoms and still not seek help." },
                { t: "A private journal", what: "Writing sits one tap from the check-in.", why: "Fear of judgement came up in the interviews and the papers." },
                { t: "Should I seek help?", what: "The question is always in reach, without a diagnosis.", why: "Screening has no follow-up." },
                { t: "A pattern notice", what: "It names a change over days and points to people, not a condition.", why: "Emotional support often comes too late." },
                { t: "A signal to her partner", what: "“Neha may need extra support today”, with one next step.", why: "Partners want to help but don't know how to talk about it." },
                { t: "Small gestures", what: "Flowers, a note, a gift or a meal, one tap each.", why: "He wants to fix it and can't express it." },
            ],
        },
    ],
    copilot: [
        {
            title: "Annotated screen",
            text: "This is the moment the co-pilot first speaks. It has to be read in one glance.",
            caption: "The rest-stop offer on the centre screen when the driver looks tired.",
            screens: [{ src: still("cp-nudge-drowsy"), alt: "Centre screen: You look tired. Rest stop in 2.4 km. Want me to take you there?", ratio: 16 / 9, marks: [m(85.5, 12.7), m(31, 30), m(59.5, 46.5), m(58.6, 64), m(2.8, 85.5)] }],
            notes: [
                { t: "The state, in one word", what: "A word and a colour name what the car has noticed.", why: "Drivers don't trust what they can't read." },
                { t: "A rest stop on the map", what: "The nearest stop is already on the route.", why: "Stopping is the fix drivers name in their posts." },
                { t: "Why I am asking", what: "The reason sits one line below the question.", why: "Drivers want help they can trust, not a scolding." },
                { t: "One question, two answers", what: "Take me, or Not now. The driver stays in control.", why: "US guidance allows 2 s at most for one look." },
                { t: "Light before sound", what: "The cabin light turns cooler and brighter, and the voice speaks once.", why: "In 3 of 6 cars tested, the warnings were likely to be switched off." },
            ],
        },
    ],
    dentigo: [
        {
            title: "Tracking a case, annotated",
            text: "The order list answers the question clinics phone the lab about: where is this case?",
            caption: "Active orders, with sample data.",
            screens: [{ src: still("dg-track"), alt: "Active orders with a status, progress bar and ETA for each case", ratio: 1524 / 986, marks: [m(16.7, 46.4), m(16.9, 65.7), m(24.2, 88.8), m(24.2, 79.5)] }],
            notes: [
                { t: "Filters by stage", what: "In production, design review, quality check, shipping, or waiting on information.", why: "Nobody can see where a case is." },
                { t: "Status and ETA", what: "Each case shows its stage, progress and expected day.", why: "Manual tracking causes delays and follow-ups." },
                { t: "Message, on the case", what: "The conversation starts from the order it is about.", why: "When the main technician is away, the case stalls." },
                { t: "The details that go wrong", what: "Material, shade and teeth stay on the card.", why: "Shade and fit details get lost between calls, slips and emails." },
            ],
        },
        {
            title: "Reviewing a scan, annotated",
            text: "The clinic and the lab agree on the piece here, before anything is made.",
            caption: "The 3D model viewer, with sample data.",
            screens: [{ src: still("dg-viewer"), alt: "3D model viewer with layers, measurements and annotations beside a dental scan", ratio: 1524 / 986, marks: [m(21, 52), m(55.5, 14), m(76.6, 27.5), m(76.6, 72)] }],
            notes: [
                { t: "Layers", what: "Scan, preparation, design and neighbouring teeth switch on and off.", why: "Shade and fit are hard to share by text or phone." },
                { t: "Annotate and measure", what: "Both tools sit above the model, in view.", why: "Instructions arrive incomplete, so technicians call back." },
                { t: "Measurements with a check", what: "Each value says whether it is fine or needs a look.", why: "Every remake costs chair time." },
                { t: "Notes on the spot", what: "A note names the area and how much it matters.", why: "Small miscommunications turn into remakes." },
            ],
        },
    ],
    doodleverse: [
        {
            title: "Annotated scene",
            text: "One frame from the headset, just before the drawing wakes up.",
            caption: "The board, the drawing and the wand on Meta Quest 3.",
            screens: [{ src: still("dv-hero"), alt: "A drawn apple with a face on the board, with a wand and an instruction pill", ratio: 1600 / 899, marks: [m(28.5, 8.7), m(33.5, 50), m(41, 85), m(71, 78)] }],
            notes: [
                { t: "The next step, above the board", what: "One instruction at a time, in the direction the child is looking.", why: "The first version had nine steps to read before the fun started." },
                { t: "Any drawing works", what: "This apple is as good as any other. Nothing is scored.", why: "Around 11 to 14, many children decide they can't draw." },
                { t: "A pill beside the hand", what: "The hint appears where the action happens.", why: "Buttons and controllers are something to learn first." },
                { t: "The wand", what: "A star-tipped wand is the one way to wake the drawing.", why: "Flat drawings give no payoff or surprise." },
            ],
        },
    ],
    "3tflow": [
        {
            title: "The ticket queue, annotated",
            text: "Every ticket in one queue: what's unresolved, what's unassigned, and how close each one is to its SLA.",
            caption: "The ticket dashboard, as shown on 3tflow.com.",
            screens: [{ src: site("3tflow/tickets.jpg"), alt: "3TFlow dashboard: unresolved and unassigned tickets, a status breakdown, open tickets per project and recent tickets with SLA progress", ratio: 1321 / 812, marks: [m(17.5, 13.5), m(17.5, 31), m(41.2, 31), m(65, 41)] }],
            notes: [
                { t: "Tickets, tasks and timesheet", what: "The three parts of the job are tabs of one screen.", why: "Closing one ticket took five tools." },
                { t: "What's unresolved", what: "Open, in progress, escalated and waiting, with counts.", why: "Status updates were chased by hand." },
                { t: "What nobody owns yet", what: "Unassigned tickets are flagged, with Assign beside each one.", why: "Assigning a ticket went from 6 steps to 3." },
                { t: "SLA progress", what: "Each recent ticket shows how much of its time is used.", why: "Tickets quietly aged out." },
            ],
        },
        {
            title: "The task board, annotated",
            text: "One ticket, many tasks: the work splits across teams on a board, and every card shows its owner and the SLA time left.",
            caption: "The task board, as shown on 3tflow.com.",
            screens: [{ src: site("3tflow/tasks.jpg"), alt: "3TFlow task board with To Do, In Progress, Review and Done columns", ratio: 1321 / 728, marks: [m(17, 16), m(17, 23.5), m(17, 40), m(37.3, 44)] }],
            notes: [
                { t: "Filters across the top", what: "By client, project, type, priority, person or stage.", why: "A support partner serves many clients at once." },
                { t: "Four stages", what: "To do, in progress, review and done, each with a count.", why: "The work was tracked in spreadsheets." },
                { t: "One owner per card", what: "Every task names the person doing it.", why: "Requests were spread across inboxes and chat threads." },
                { t: "SLA time left", what: "The clock is on the card itself.", why: "For an agent, everything feels urgent." },
            ],
        },
    ],
    encora: [
        {
            title: "Query results, annotated",
            text: "The answer to a research question, with the evidence for it on the same screen.",
            caption: "Results for one research question, with sample data.",
            screens: [{ src: site("kg/a2-results.jpg"), alt: "A knowledge graph around lung cancer, with filters on the left and relations with their source counts on the right", ratio: 1.5, marks: [m(15.5, 56.5), m(40.5, 60), m(75.3, 23), m(75.3, 91)] }],
            notes: [
                { t: "A filter for evidence", what: "Relations can be limited to those with at least two sources.", why: "Biomarker data can be conflicting or inconclusive." },
                { t: "One connected graph", what: "Genes, drugs, biomarkers and side effects sit around the disease, each with its own colour.", why: "Data sat in separate tools and was stitched together by hand." },
                { t: "Sources on every relation", what: "The number of sources, and of trials, sits beside each link.", why: "Regulators ask for documented provenance." },
                { t: "Save the selection", what: "An insight keeps its graph and its sources.", why: "Researchers want to save searches and sessions to come back to." },
            ],
        },
        {
            title: "Comparing two graphs, annotated",
            text: "Two graphs side by side, with what they share and where they differ.",
            caption: "Lung cancer and blood cancer compared, with sample data.",
            screens: [{ src: site("kg/b2-compare.jpg"), alt: "Two knowledge graphs side by side with counts of shared and unique entities", ratio: 1.5, marks: [m(24, 21), m(33.8, 43.5), m(37, 73.5), m(77, 83.5)] }],
            notes: [
                { t: "Shared and unique", what: "Three counts give the answer before the graphs do.", why: "Comparing graphs was one of the three features the team voted for." },
                { t: "A ring marks a match", what: "Entities found in both graphs are ringed in green.", why: "Researchers have the data, but no single place to see how it connects." },
                { t: "Differences by entity", what: "The table counts relations on each side, and opens the difference.", why: "Teams need to see how sources differ." },
                { t: "What it doesn't say", what: "A note on the screen: differences show what each graph contains, not which is clinically better.", why: "No invented confidence scores." },
            ],
        },
    ],
    pip: [
        {
            title: "Annotated scene",
            text: "One thought, picked out of the orbit in the headset.",
            caption: "A parked thought open in front of Pip on Meta Quest.",
            screens: [{ src: still("pip-ring"), alt: "A parked thought card above a glowing orb, with Pip beside it in a starfield", ratio: 16 / 9, marks: [m(30, 33.5), m(30, 49), m(30, 58), m(42, 71), m(76, 46)] }],
            notes: [
                { t: "The title comes first", what: "The card opens with the gist of the thought.", why: "Gist survives while times and details fade." },
                { t: "What you were doing, and what's next", what: "The context and the smallest next step sit under the title.", why: "Both interviews pointed to keeping the stopping point." },
                { t: "Two choices", what: "Focus on it, or mark it done.", why: "“A long list gives me anxiety. Reduce it.”" },
                { t: "One orb per thought", what: "A thought is something in view, not a line in a list.", why: "38 of 46 say seeing something related brings it back." },
                { t: "Pip, close by", what: "A character checks in where an alarm would ring.", why: "33 of 46 named a person as the cue, and 8 an alarm, though only 17 use alarms or reminders." },
            ],
        },
    ],
}

// further screens, each a plate of its own
const PLATES = {
    encora: [
        {
            title: "Projects, insights and sharing",
            text: "What happens to a finding after it is saved.",
            caption: "Projects, creating a project, saved insights and sharing by role.",
            shots: [
                { src: site("kg/d1-projects.jpg"), label: "Projects" },
                { src: site("kg/d2-create.jpg"), label: "Create a project" },
                { src: site("kg/d3-insights.jpg"), label: "Project insights" },
                { src: site("kg/d5-share.jpg"), label: "Share by role" },
            ],
        },
    ],
    pip: [
        {
            title: "The flow in seven screens",
            text: "The phone version, from choosing a Pip to parking a new thought.",
            caption: "Hi-fi screens for the phone, in order of use.",
            shots: [{ src: site("pip/hifi-flow.jpg"), label: "Choose your Pip, open its orbit, bring it into your space, check in, move through the orbs, open a thought and park a new one" }],
        },
    ],
}

// boards shown under "Structure and flows", where the ones in briefs.mjs need changing
const BOARDS = {
    // the seven themes and the journey are drawn live in Findings
    pip: [
        { label: "Three ways of losing a thought (hypotheses)", image: site("pip/archetypes.jpg") },
        { label: "Experience architecture and user flow", image: site("pip/architecture.jpg") },
    ],
}

// full-width boards that work better as a thumbnail under "Structure and flows"
const TO_BOARDS = { encora: ["System mapping", [4]] }

const file = (src) => src.split("/").pop().split("?")[0]

// one entry per chapter, so block numbers are only ever read once
const merge = (list) => {
    const by = new Map()
    for (const [t, idx] of list) by.set(t, [...(by.get(t) || []), ...idx])
    return [...by]
}

export function paper(slug, props) {
    const chapters = props.research.folders.map((c) => ({ ...c, blocks: [...c.blocks] }))
    const by = (t) => chapters.find((c) => c.title === t)
    // take the moved blocks out by number first, so the numbers stay true
    const ideas = IDEAS[slug].flatMap(([t, idx]) => idx.map((i) => by(t).blocks[i]))
    const boards = TO_BOARDS[slug] ? [TO_BOARDS[slug]] : []
    for (const [t, idx] of merge([...IDEAS[slug], ...boards])) by(t).blocks = by(t).blocks.filter((_, i) => !idx.includes(i))
    // the introduction already opens with this sentence
    const plain = (s = "") => s.replace(/==/g, "")
    by("Key insights").blocks = by("Key insights").blocks.filter((b) => plain(b.quote) !== props.understanding.quote)
    const shown = new Set([...chapters.flatMap((c) => c.blocks), ...ideas].filter((b) => b.image).map((b) => file(b.image.src)))
    const did = slug === "3tflow" ? props.did.slice(2) : props.did // its first two screens are the annotated ones
    return {
        ...props,
        role: roles[slug],
        did,
        related: by("Competitive analysis"),
        findings: chapters.filter((c) => !["Competitive analysis", "Car and wheel ergonomics"].includes(c.title)),
        constraints: by("Car and wheel ergonomics"),
        ideas,
        research: { statement: props.research.statement },
        process: (BOARDS[slug] || props.process).filter((s) => !shown.has(file(s.image))), // a board appears once per page
        build: (props.build || []).map((s) => ({ ...s, caption: CAPTIONS[slug]?.[s.tag] })),
        annotated: ANNOTATED[slug],
        flows: flows[slug],
        plates: PLATES[slug] || [],
    }
}
