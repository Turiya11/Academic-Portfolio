// Every word on the site lives here. After a change, run: node site/build.mjs
// Facts and numbers come from the main portfolio and the CV. Nothing here claims a result that was not measured.

export const person = {
    name: "Turiya Joshi",
    email: "itsturiyajoshi11@gmail.com",
    linkedin: "https://www.linkedin.com/in/turiya-joshi-2a2a82274/",
    github: "https://github.com/Turiya11",
    cv: "assets/Turiya_Joshi_Resume.pdf",
}

export const home = {
    title: "I research how people remember, notice and ask for help, then design tools around what I find.",
    intro: [
        "I'm Turiya Joshi, a final-year Bachelor of Design student in User Experience Design at MIT World Peace University in Pune, India.",
        "This site collects six projects. Each one starts with a question and shows the evidence I gathered, what I designed, and what I still don't know.",
    ],
    facts: [
        ["Degree", "B.Des, User Experience Design, 2023 to 2027"],
        ["CGPA", "8.69"],
        ["Current research", "Memory for future tasks, in mixed reality. Manuscript in preparation."],
        ["Current role", "Product Design Intern, SSK Technologies"],
    ],
    next: {
        title: "What I want to study next",
        text: [
            "I got into design to make beautiful things. Somewhere along the way, I became far more interested in why people do the things they do.",
            "My research on Pip left me with a wider question: how much should we let technology remember, and decide, for us? I want to understand when it should step in, when it should step back, and how much control people are happy to give away.",
        ],
    },
}

export const experience = [
    {
        role: "Product Design Intern",
        place: "SSK Technologies, Pune",
        when: "March 2026 to present",
        text: "I design 3TFlow, software that companies use to manage IT support requests.",
        points: [
            "Designed complete flows for 5 user roles, cutting ticket assignment from 6 steps to 3.",
            "Built report charts that let managers read status themselves. Ad-hoc report requests fell by about 30%.",
            "Set up a shared design system, shortening the handoff from design to development by about 25%.",
            "Ran 8 usability sessions with product managers, developers and testers, leading to more than 10 refinements before release.",
        ],
    },
    {
        role: "Freelance Graphic Designer",
        place: "IACS Youth Leadership Program, remote",
        when: "June to October 2025",
        text: "Graphic design for the youth program of Indian American Community Services.",
    },
    {
        role: "UX Design Intern",
        place: "Encora Inc., Pune",
        when: "February to May 2025",
        text: "Designed visualisations of biomedical data for clinical researchers, under a Principal Product Designer.",
        link: ["Read the Encora project", "work/encora/"],
    },
    {
        role: "Visual Design Intern",
        place: "Texol Engineering, Pune",
        when: "June 2023",
        text: "Designed a poster series for the company canteen, seen by employees and visitors every day.",
    },
]

export const education = [
    { what: "B.Des, User Experience Design", where: "MIT World Peace University, Pune", when: "2023 to 2027", text: "CGPA 8.69. Coursework in interaction design, systems thinking, UI design, prototyping and human-computer interaction." },
    { what: "National Academic Immersion Program", where: "School of Design, IIT Hyderabad", when: "February 2025", text: "Intensive daily sessions with faculty, with UX and industrial design side by side." },
    { what: "Human Computer Interaction", where: "IDC School of Design, HCIPAI", when: "Certificate" },
    { what: "Critical Thinking and Problem Solving", where: "Rochester Institute of Technology", when: "Certificate" },
    { what: "Social Emotional Learning", where: "University of California, Riverside", when: "Certificate" },
]

export const skills = [
    ["Research", "Interviews, surveys, recall experiments, usability testing, affinity mapping, competitive analysis"],
    ["Design", "Interaction design, design systems, data visualisation, prototyping"],
    ["Mixed reality", "WebXR, Three.js, hand tracking on Meta Quest"],
    ["Tools", "Figma, FigJam, Miro, Adobe XD, HTML, CSS, JavaScript, AI tools including Claude and Figma Make"],
]

const V = (id) => `assets/video/work/${id}`
const I = (p) => `assets/images/${p}`

export const projects = [
    {
        slug: "pip",
        name: "Pip",
        kind: "Academic research, 2026",
        question: "Where does a saved intention get lost, and what brings it back?",
        summary: "A study of how students remember things they mean to do later, and a mixed reality companion designed from the findings.",
        methods: "Survey of 46, 18 interviews, recall experiment",
        thumb: I("pip/ring.jpg"),
        thumbAlt: "Pip, a small astronaut character, beside a glowing orb in a deep-space scene",
        facts: [["Type", "Individual academic research"], ["Time", "14 weeks, August to November 2026"], ["Methods", "Literature review, survey, interviews, recall experiment"], ["Status", "Two working prototypes. Research manuscript in preparation."]],
        hero: { video: V("pip-mr"), alt: "Pip on Meta Quest", caption: "Pip running on a Meta Quest headset. A saved thought appears as an orb. Dropping it into the ring brings it into focus." },
        short: [
            ["Problem", "Students hold many intentions at once, and things still slip even when they write them down. More reminders can add to the overload."],
            ["Method", "I surveyed 46 students, interviewed 18 design students, and ran a small recall experiment with 4 participants."],
            ["Finding", "The gap seems to be getting a thought back, more than storing it."],
            ["Result", "Pip, a companion that brings back one thought at a time. There are two working prototypes, not yet tested with users."],
        ],
        sections: [
            {
                h: "What brings an intention back",
                p: ["Psychologists call this prospective memory: remembering to act at the right moment. I asked students which cues bring an intention back. Seeing something related and hearing it from a person came far ahead of alarms and notifications."],
                bars: {
                    caption: "Number of students who chose each cue. Survey of 46, with several answers allowed.",
                    total: 46,
                    rows: [["Seeing something related", 38], ["Suddenly remembering", 35], ["Someone mentioning it", 33], ["Looking at notes or a to-do list", 16], ["Seeing a notification", 14], ["Checking their phone", 11], ["Going to a particular place", 8], ["An alarm or reminder", 8], ["Audio or sound", 6]],
                },
            },
            {
                h: "How I analysed it",
                p: ["Two interviews were recorded and transcribed. I coded them line by line into 13 codes, then used the same codebook on the experiment, the survey's open answers and 16 secondary sources. Grouping that evidence gave seven provisional themes."],
                table: { caption: "One code, followed from evidence to design", head: ["Step", "Example"], rows: [["Evidence", "Both transcribed interviewees named a person as a dependable cue. 33 of 46 survey respondents chose someone mentioning it."], ["Code", "A person is the cue"], ["Theme", "Context can prompt recall"], ["Design decision", "A check-in instead of an alarm"]] },
            },
            {
                h: "What I designed",
                p: ["Pip is a character who keeps your thoughts in the space around you. You park a thought in one line and move on. Later you pick one, and everything else dims."],
                figs: [
                    { video: V("pip-capture"), alt: "Parking a thought in the web prototype", caption: "Parking a thought takes one line, because students said capture has to be quick." },
                    { video: V("pip-ring"), alt: "Dropping an orb into the ring", caption: "Dropping one orb into the ring dims the rest, because long lists caused anxiety." },
                    { video: V("pip-sticky"), alt: "Adding a sticky note to the glass board", caption: "A thinking board helps find the first step." },
                    { img: I("pip/vr-sketches.jpg"), alt: "Eight hand-drawn sketches of Pip in mixed reality", caption: "Early sketches of how thoughts could live around Pip." },
                ],
            },
            {
                h: "How strong the evidence is",
                p: ["These links between evidence and design are my interpretations. None has been tested."],
                table: { head: ["Design decision", "Evidence", "Confidence"], rows: [["Treat the return of a thought as its own step", "43 of 46 say things slip at least sometimes, and both transcribed interviews agree", "Moderate"], ["Prefer a check-in to an alarm", "33 of 46 chose a person as a cue, 8 chose an alarm", "Moderate"], ["Show the gist first, details on request", "Experiment notes, and Reyna and Brainerd (1995)", "Low to moderate"], ["Bring one thought forward, push the rest back", "Experiment notes and survey comments, with mixed results in published studies", "Low to moderate"], ["Make choosing visible and keep the stopping point", "Both transcribed interviews, Altmann and Trafton (2004), Masicampo and Baumeister (2011)", "Low"]] },
            },
            {
                h: "What this research can't show",
                list: ["The survey was small, self-selected and self-reported.", "Only two of the 18 interviews were transcribed and coded. The rest informed the project, but I don't count them as coded evidence.", "The experiment had four people and always ran from the busiest screen to the simplest, so it can't show that clutter weakens memory.", "I collected and coded everything myself, and I also designed Pip. There was no second coder."],
            },
            {
                h: "What I'd do next",
                p: ["I have planned a usability test with 3 to 5 design students, then a comparative study. In it, 36 students would each use a notes list, a flat one-thought view and Pip in the headset, in a balanced order. The main measure is how many of six intentions people carry out when the matching cue appears.", "Nobody is recruited until the university ethics committee approves it. If the flat view does just as well, the headset may not be needed, and that would still be a useful result."],
            },
            { h: "How it was built", p: ["I designed the interaction and behaviour, and tested the builds in the headset myself. AI coding assistants, including Claude, generated prototype code."] },
        ],
        references: [
            ["Altmann, E. M., & Trafton, J. G. (2004). Task interruption: Resumption lag and the role of cues. Proceedings of the Annual Meeting of the Cognitive Science Society, 26.", "https://escholarship.org/uc/item/18b4r661"],
            ["Masicampo, E. J., & Baumeister, R. F. (2011). Consider it done! Plan making can eliminate the cognitive effects of unfulfilled goals. Journal of Personality and Social Psychology, 101(4), 667–683.", "https://doi.org/10.1037/a0024192"],
            ["Reyna, V. F., & Brainerd, C. J. (1995). Fuzzy-trace theory: An interim synthesis. Learning and Individual Differences, 7(1), 1–75.", "https://doi.org/10.1016/1041-6080(95)90031-4"],
        ],
    },
    {
        slug: "encora",
        name: "KG Hub",
        kind: "Internship at Encora, 2025",
        question: "How can clinical researchers see the way their data connects?",
        summary: "A visual tool that links patient, genetic and trial data, so researchers can follow one investigation from question to decision.",
        methods: "Ten-platform analysis, journey maps, usability testing with 6 users",
        thumb: I("kg/a2-results.jpg"),
        thumbAlt: "A knowledge graph linking genes, drugs and diseases",
        facts: [["Type", "UX design internship at Encora Inc."], ["Team", "Turiya Joshi and Prajakta Vispute"], ["Time", "February to May 2025"], ["Methods", "Literature review, competitive analysis, journey maps, dot voting, usability testing"]],
        note: "This work is covered by a non-disclosure agreement. The product is presented as KG Hub, proprietary names are changed, and the screens are redesigned with sample data.",
        hero: { video: V("kg-journey"), alt: "One investigation in KG Hub", caption: "One investigation, from a research question to a shared project. Prototype with sample data." },
        short: [
            ["Problem", "Patient, genetic and trial data live in separate tools. Their value appears only when they are connected."],
            ["Method", "We compared ten platforms, mapped the journeys of two kinds of researcher, and voted on features with the team."],
            ["Finding", "Researchers have the data, but no single place to see how it connects."],
            ["Result", "Five concepts across four data types. In tests with 6 users, people interpreted data about 30% faster, with about 20% fewer misreads."],
        ],
        sections: [
            {
                h: "What the research showed",
                p: ["A knowledge graph draws information as a network: each dot is a gene, drug or disease, and each line is a known relationship. Existing tools handled parts of this well, but left gaps that mattered to biomedical teams."],
                table: { head: ["What we found", "What we designed for it"], rows: [["Leading platforms already offer semantic search and live graphs", "A search-first home, with graph creation one step away"], ["General graph tools lack curation, collaboration and support for several biological data types", "Pathways, entities and comparisons built for biomedicine"], ["Several tools lack uploads, exports and notifications", "Uploads, exports, comments and notifications from the start"]] },
            },
            {
                h: "What we designed",
                figs: [
                    { video: V("kg-query"), alt: "Building a query", caption: "Researchers start with a question in plain language, then narrow it." },
                    { video: V("kg-graph"), alt: "Exploring query results as a graph", caption: "The answer opens as a graph, with sources behind every relation." },
                    { video: V("kg-paths"), alt: "Tracing the path between two entities", caption: "Tracing how two entities connect, step by step, with evidence." },
                    { video: V("kg-compare"), alt: "Comparing two knowledge graphs", caption: "Comparing two graphs shows what they share and where they differ." },
                ],
            },
            {
                h: "How it developed",
                figs: [
                    { img: I("kg/build/lo-graph.jpg"), alt: "Greyscale wireframe of the knowledge graph screen", caption: "The first version put the graph ahead of the question." },
                    { img: I("kg/flow.jpg"), alt: "Flow map from query to collaboration", caption: "The core journey: query, compare, save an insight, share it." },
                ],
            },
            { h: "What I learned", list: ["Evidence belongs at the point of investigation, so every relation links back to its sources.", "A comparison should show what each graph contains, not claim which is clinically better. We used no invented confidence scores.", "The speed and accuracy figures come from 6 users on internship prototypes, so they are early signals, not proof."] },
        ],
    },
    {
        slug: "lumi",
        name: "Lumi",
        kind: "Academic project, 2026",
        question: "How can the people around a new mother notice her distress sooner?",
        summary: "One app for a new mother, her partner and her family, designed to make postpartum distress easier to say and easier to see.",
        methods: "Interviews with parents, caregivers and clinicians, card sorting",
        thumb: I("lumi/home.jpg"),
        phone: true,
        thumbs: [I("lumi/home.jpg"), I("lumi/partner.jpg"), I("lumi/family.jpg")],
        thumbAlt: "Three Lumi phone screens, for the mother, her partner and her family",
        facts: [["Type", "Individual academic project"], ["Area", "Postpartum mental health"], ["Methods", "Interviews, literature review, card sorting"], ["Status", "Design concept with a detailed prototype. Not clinically validated."]],
        link: ["Open the prototype in Figma", "https://www.figma.com/proto/ej8YddthuaGL8rEengyDms/UX-Studio-Sem6?node-id=56-4650&viewport=-53%2C-1621%2C0.29&t=1dSYAobHJgRg7rOF-1&scaling=contain&content-scaling=fixed&starting-point-node-id=56%3A4650&page-id=45%3A16"],
        phones: [{ img: I("lumi/home.jpg"), alt: "The mother's home screen", caption: "The mother checks in with how she feels in a few taps." }, { img: I("lumi/partner.jpg"), alt: "The partner's screen", caption: "Her partner sees clear actions and words that help." }, { img: I("lumi/family.jpg"), alt: "The family's screen", caption: "The family gets a shared, non-clinical picture." }],
        short: [
            ["Problem", "Postpartum depression is treatable, but stigma and low awareness delay care. Mothers stay quiet and families miss the signs."],
            ["Method", "I interviewed mothers, fathers and caregivers, spoke with doctors and psychiatrists, and reviewed published research."],
            ["Finding", "The problem isn't absence of support. It's absence of emotional understanding."],
            ["Result", "One app with three connected views, designed so support doesn't depend only on the mother asking for it."],
        ],
        sections: [
            {
                h: "From evidence to design",
                table: { head: ["What the research showed", "Design decision", "Still to find out"], rows: [["Mothers may recognise their symptoms and still not seek help, for fear of being judged", "A check-in of a few taps, beside a private journal", "Whether mothers would keep checking in"], ["Support often comes too late, and screening leaves the family out", "A pattern notice that points to people, not a condition", "Whether it feels supportive, not alarming"], ["Partners want to help but don't know how to talk about it", "A partner view: what can I do, what do I say", "Whether it changes how partners respond"], ["Mental-health literacy is low in families, and suffering is treated as normal", "A family guide to modern postpartum care", "Whether older relatives would read and trust it"]] },
            },
            {
                h: "Making sense of the interviews",
                figs: [{ img: I("lumi/research/card-sort.png"), alt: "Rows of yellow notes grouped by theme", caption: "Interview and literature notes, grouped by card sorting." }, { img: I("lumi/research/lofi.png"), alt: "Greyscale phone wireframes", caption: "First wireframes, before any visual design." }],
            },
            { h: "What this project can't show", list: ["The findings are patterns from interviews, not measurements.", "I compared existing habits and tools, not other postpartum apps.", "Effects on wellbeing have not been measured, and the guidance text is illustrative."] },
            { h: "What I'd do next", p: ["Clinicians would first review the guidance and the pattern notice. After ethics approval, mothers would try the check-ins. Lumi does not diagnose, treat or replace professional care."] },
        ],
    },
    {
        slug: "dentigo",
        name: "Dentigo",
        kind: "Academic project, 2025",
        question: "How does a dental case move between clinic and lab, and where does it stall?",
        summary: "A shared platform where dentists and dental labs order, track and check a case together.",
        methods: "Interviews with dentists and technicians, surveys, journey mapping",
        thumb: V("dg-viewer") + ".jpg",
        thumbAlt: "Dentigo's viewer, showing a 3D scan of teeth with case details",
        facts: [["Type", "Academic project"], ["Team", "Turiya Joshi, Sriza Majumdar and M Akshith"], ["Methods", "Interviews, surveys, desk research, competitive analysis"], ["Status", "Platform concept with 9 detailed screens"]],
        hero: { video: V("dentigo-explainer"), alt: "Dentigo explainer", caption: "A short explainer, with sound." },
        short: [
            ["Problem", "In India, a crown or bridge is often ordered through calls, paper slips and WhatsApp. Instructions arrive incomplete and nobody can see where a case is."],
            ["Method", "We interviewed dentists and lab technicians, ran surveys, and mapped one restoration across six stages."],
            ["Finding", "The problem is coordination across people, not any one screen."],
            ["Result", "A platform concept covering the whole case, from choosing a lab to approving the final scan."],
        ],
        sections: [
            {
                h: "Where it breaks between people",
                table: { head: ["Handover", "What goes wrong", "What we designed"], rows: [["Dentist to lab", "Instructions arrive incomplete, so technicians call back and work is remade", "A guided order form"], ["Lab to clinic", "No shared status, so clinics chase updates and reschedule patients", "Tracking a case like a parcel"], ["Any question about a case", "Everything depends on one contact, and the case stalls when they are away", "One chat thread per case"], ["Checking the design", "Shade and fit are hard to describe by text or phone", "Notes placed directly on the 3D scan"]] },
            },
            {
                h: "What we designed",
                figs: [
                    { video: V("dg-order"), alt: "Filling in a lab order", caption: "A guided form collects what the lab needs the first time." },
                    { video: V("dg-compare"), alt: "Comparing three labs", caption: "Quotes compared on price, delivery, materials and warranty." },
                    { video: V("dg-track"), alt: "Tracking active orders", caption: "Status and expected delivery for every active case." },
                    { video: V("dg-viewer"), alt: "Reviewing a 3D scan", caption: "Checking measurements on the scan before approval." },
                ],
            },
            { h: "The wider system", figs: [{ img: I("dentigo/system-map.svg"), wide: true, alt: "System map of Dentigo: clinic, lab, patient, and the loop of order, produce, track and review", caption: "The people, tools and rules around a single case." }] },
            { h: "What this project can't show", list: ["Fewer remakes and delays is the aim, not a measured result.", "The findings are patterns from interviews and surveys, not measurements.", "Labs, ratings, prices and orders on the screens are sample data."] },
            { h: "What we'd do next", p: ["Dentists would place, track and review a real order while technicians read the same order and say what is missing. Then we would compare both with how they work today."] },
        ],
    },
    {
        slug: "copilot",
        name: "Adaptive Emotional AI Co-Pilot",
        kind: "Independent concept, 2026",
        question: "How can a car notice a tired driver early, and help without nagging?",
        summary: "A driver-monitoring concept that uses light, touch and short prompts, designed around where a driver's eyes and hands already are.",
        methods: "Crash data, safety rules, human factors studies, driver posts",
        thumb: V("cp-cockpit") + ".jpg",
        thumbAlt: "A driver at the wheel of a car, with a state display in the instrument cluster",
        facts: [["Type", "Individual concept, shown at MIT-WPU Design XPO '26"], ["Time", "2 weeks"], ["Methods", "Secondary research, human factors review, competitive analysis"], ["Status", "Prototype walkthroughs. Not tested with drivers."]],
        hero: { video: V("cp-cockpit"), alt: "Cockpit mockup of the co-pilot", caption: "A realistic mockup of the rim light, grip zones, instrument display and thumb keys." },
        short: [
            ["Problem", "Tired drivers misjudge how tired they are. Today's warnings often come late and repeat, so drivers switch them off."],
            ["Method", "I reviewed crash data, safety rules, human factors studies, 13 public posts by drivers, and current systems from Tesla, GM and Ford."],
            ["Finding", "Fatigue is spotted late, and alerts that nag get switched off."],
            ["Result", "A co-pilot that starts with a quiet glow and steps up only if tiredness continues, ending with an offer to stop and rest."],
        ],
        sections: [
            {
                h: "Four steps, from quiet to clear",
                table: { head: ["Level", "What the driver experiences"], rows: [["Watch", "Always on and mostly invisible: a soft colour and a small badge"], ["Nudge", "A slow colour change at the edge of vision, and the badge names the state"], ["Suggest", "One question with two equal answers, asked once"], ["Assist", "Stays until answered, and guides the driver to a safe stop"]] },
            },
            {
                h: "Limits set by the body",
                p: ["Eyes belong on the road and hands on the wheel, so I set limits before drawing screens. US guidance allows a single glance of 2 seconds and 12 seconds for a whole task. I designed to 1.5 and 8."],
                figs: [{ video: V("cp-ergonomics"), alt: "Glance zones and thumb keys on the cockpit", caption: "Where the eyes can go, what the thumbs can reach and what the wheel can sense." }, { video: V("cp-nudge-drowsy"), alt: "A rest-stop suggestion", caption: "The prompt offers a rest stop, with the reason one line away." }],
            },
            { h: "Why quiet cues matter", figs: [{ img: I("copilot/loop.png"), wide: true, alt: "Causal loop diagram of driver fatigue, early cues and alerts being switched off", caption: "How tiredness spirals, and where an early cue can break the loop." }] },
            { h: "What this project can't show", list: ["I did not interview drivers. Thirteen public posts can't speak for all drivers.", "The numbers come from published studies and safety rules, not my own measurements.", "How drivers would respond is still an open question."] },
            { h: "What I'd do next", p: ["A night-drive simulator study with 8 to 12 drivers, testing two hypotheses: that gradual cues are dismissed less often than one loud alert, and that a rest-stop offer is accepted more often than a plain warning."] },
        ],
    },
    {
        slug: "doodleverse",
        name: "Doodleverse",
        kind: "Academic project, 2026",
        question: "What changes when a child can play with their own drawing?",
        summary: "A virtual reality game for ages 12 and up. Children draw with a fingertip, wave a wand, and play fetch with what they drew.",
        methods: "Secondary research on child development, VR safety and handheld AR",
        thumb: V("dv-hero") + ".jpg",
        thumbAlt: "A drawing of an apple with a smiling face on a board in virtual reality",
        facts: [["Type", "Individual academic project"], ["Time", "1 week"], ["Methods", "Secondary research, prototyping in WebXR for Meta Quest 3"], ["Status", "Working prototype. Not tested with children."]],
        hero: { video: V("dv-hero"), alt: "A drawing waking up in Doodleverse", caption: "Recorded in the headset. A wave of the wand wakes the drawing and the room becomes a meadow." },
        short: [
            ["Problem", "Around twelve, children start judging drawings by how real they look, and fear of getting it wrong stops many from trying."],
            ["Method", "I reviewed research on how children draw, how they use augmented and virtual reality, and safety guidance for headsets."],
            ["Finding", "A flat drawing gives little back for the effort, and controllers and long instructions get in the way."],
            ["Result", "A working loop of five steps that uses bare hands only: enter, draw, wake it up, play, start again."],
        ],
        sections: [
            {
                h: "What I designed, and why",
                figs: [
                    { video: V("dv-draw"), alt: "Drawing with a fingertip", caption: "Drawing with a fingertip replaces controllers that children have to learn." },
                    { video: V("dv-awaken"), alt: "Waving a wand to wake the drawing", caption: "Every drawing wakes up, whatever it looks like." },
                    { video: V("dv-play"), alt: "Playing fetch in a meadow", caption: "Throwing and catching with bare hands." },
                    { video: V("dv-reset"), alt: "Erasing and starting again", caption: "Erasing and starting over carries no penalty." },
                ],
            },
            { h: "What this project can't show", list: ["I tested the full loop in the headset myself. No children have tried it yet.", "The research was secondary. I did not run interviews.", "There are no long-term studies on virtual reality and children's vision, so session length matters."] },
            { h: "What I'd do next", p: ["I'd watch five or more children aged 12 and up play, with a parent present, and note where they hesitate. I'd also measure session length and arm fatigue, and add a one-handed way to play."] },
        ],
    },
]
