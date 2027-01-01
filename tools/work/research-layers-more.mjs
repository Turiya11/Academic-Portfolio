// The research layer for KG Hub, Doodleverse and 3TFlow, in the same shape as research-layers.mjs.
// Rows are taken from each project's gaps, insights and methods. "Still to find out" says what the evidence doesn't settle.
// Only Doodleverse has a recorded next study, so only it has `planned`.
const HEAD = ["Design decision", "Evidence", "Still to find out"]

export const kgLayer = {
    glance: [
        { t: "Question", d: "How can researchers see how their data connects, and why to believe it?" },
        { t: "Approach", d: "Literature review, online data mining, a ten-platform competitive analysis, team dot voting and usability testing with 6 users." },
        { t: "Main finding", d: "Researchers have the data, but no single place to see how it connects.", key: true },
        { t: "Status", d: "Internship prototypes, tested and presented to 10+ stakeholders. Shown here redesigned, under an NDA." },
    ],
    analysis: { statement: "From an unfamiliar field to three core features.", path: true },
    evidence: {
        statement: "These are my interpretations of the reading, the platform comparison and the tests.",
        head: HEAD,
        rows: [
            { decision: "Start from a search-first home", evidence: "Six of ten platforms already lead on semantic search and live graphs, so researchers expect them.", open: "Whether plain language or clauses suits experts better" },
            { decision: "Put sources on every relation", evidence: "Regulators ask for documented provenance. Biomarker data can be conflicting or inconclusive.", open: "How much evidence people check before they trust a link" },
            { decision: "Compare two graphs side by side", evidence: "One of the three features the team voted for. Teams need to see how sources differ.", open: "How large a graph can get before comparison breaks down" },
            { decision: "Save an insight with its graph and sources", evidence: "Researchers want to save searches and sessions and come back to them.", open: "Whether teams reuse each other's insights" },
        ],
    },
    limits: {
        title: "What this research can't show",
        points: [
            "Testing was with 6 users, so ~30% and ~20% show a direction, not a benchmark.",
            "Those tests were on the internship prototypes. The screens on this page were redesigned later with sample data, under the NDA.",
            "The personas represent stakeholders, and their journeys were built largely from secondary research.",
            "Dot voting shows what the team thought came first, not what researchers would choose.",
        ],
    },
}

export const doodleverseLayer = {
    glance: [
        { t: "Question", d: "How might drawing become something a child can create, meet and play with?" },
        { t: "Approach", d: "Secondary research on child development, children in XR and VR safety, then a working WebXR build." },
        { t: "Main finding", d: "Around twelve, many children decide they can't draw. The fear of a wrong drawing stops them before the tool does.", key: true },
        { t: "Status", d: "A working prototype on Meta Quest 3. I tested it in the headset, and children haven't tried it yet." },
    ],
    analysis: { statement: "From published studies to a loop with no fail state.", path: true },
    evidence: {
        statement: "These are my interpretations of published research.",
        head: HEAD,
        rows: [
            { decision: "Bare hands instead of controllers", evidence: "Radu (2016): children's selection skills in AR change with age, as do speed and posture.", open: "Where children hesitate at the first touch" },
            { decision: "No fail state: any doodle comes alive", evidence: "Lowenfeld & Brittain: around 11 to 14, children grow self-critical and many decide they can't draw.", open: "Whether it makes them want to draw again" },
            { decision: "Free drawing, an instant result, a character", evidence: "Ryan & Deci (2000): autonomy, competence and relatedness keep motivation going.", open: "Whether interest lasts beyond the first surprise" },
            { decision: "A loop of about 2.5 minutes, in passthrough", evidence: "Meta suggests a break at least every 30 minutes. Common Sense Media and Stanford suggest time limits and a safe space.", open: "How arms feel after several loops" },
        ],
    },
    limits: {
        title: "What this research can't show",
        points: [
            "No child took part. The research is secondary, and Aarav is a composite.",
            "The testing was my own, in the headset. It shows the loop runs, not that children enjoy or understand it.",
            "There are no long-term studies on VR and children's developing vision, so the safety choices are cautious, not proven.",
            "The VR painting column is a general comparison, not a feature audit.",
        ],
    },
    planned: {
        tag: "Not run yet",
        statement: "Next, I'd watch real children play.",
        intro: "Five or more children aged 12 and up, with a parent present.",
        steps: [
            { t: "Watch", d: "Where they hesitate: the first touch, the wand circle, the two-hand pickup and the exit." },
            { t: "Measure", d: "Session length and arm fatigue." },
            { t: "Adapt", d: "A gentle break reminder, a one-handed way to carry and catch, and a visual cue for every sound." },
        ],
    },
}

export const threetflowLayer = {
    glance: [
        { t: "Question", d: "What does a support ticket need so that nobody has to chase it?" },
        { t: "Approach", d: "ITIL desk research, an audit of six tools, stakeholder sessions, an audit of the old form, and design reviews with PMs, developers and QA across 20 sprints." },
        { t: "Main finding", d: "Scattered context and reactive prioritisation overload the agent before the real work starts.", key: true },
        { t: "Status", d: "Live at 3tflow.com. The new Playground flow is a prototype, and the AI chat is a concept." },
    ],
    analysis: { statement: "From a new vocabulary to rules a product could run on.", path: true },
    evidence: {
        statement: "These are my interpretations of the workflows, the audit and the sessions.",
        head: HEAD,
        rows: [
            { decision: "Ask “Broken? Need something? Question?” before the form", evidence: "Users can't tell an incident from a request, and the wrong category sends a ticket to the wrong team.", open: "How far it cuts reassignment" },
            { decision: "One queue, with SLA time left on every ticket", evidence: "Agents lose 20–40 s per ticket gathering context, and everything feels urgent.", open: "Whether agents read urgency from the clock or still from tags" },
            { decision: "Let the client's contract set the SLA", evidence: "In most of the tools compared, SLA tiers per contract are partial and negotiation happens over email.", open: "Whether clients use it to negotiate" },
            { decision: "Suggest, don't decide", evidence: "Priority isn't the same as impact, and agents need to stay in control.", open: "How often agents override a suggestion" },
        ],
    },
    limits: {
        title: "What this research can't show",
        points: [
            "The design reviews were with PMs, developers and QA, not support agents, so they say more about clarity than about a busy support desk.",
            "The competitor ratings are my reading of public product information in 2026.",
            "Several market figures come from vendor surveys, so I use them as background.",
            "Personas are syntheses of roles. Priya's and Rohan's feelings are read from their frustrations, not recorded.",
            "Client data is left out, so not everything behind a decision can be shown here.",
            "The new Playground flow and the AI chat are designs, so this page makes no claim about how well they work in use.",
        ],
    },
}
