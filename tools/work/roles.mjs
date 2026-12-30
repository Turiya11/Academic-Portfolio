// "My role", the first section of every case study, and the role and team size under each title.
// Everything here is already recorded on the page itself or in the resume. On team projects nothing says who did what beyond that,
// so shared work is written as shared: add personal ownership only when Turiya confirms it. Teammates are never named.
export const roles = {
    pip: {
        title: "Researcher, designer and prototyper",
        team: "Individual",
        statement: "I ran this project alone, from the research question to a prototype working in the headset.",
        did: [
            { t: "Research", d: "Surveyed 46 students, interviewed 18 and ran a recall pilot with 4, then coded the two recorded interviews and grouped everything into seven themes." },
            { t: "Direction", d: "Scored six directions on the right moment, reminder load and how easy they are to test, and took Pip forward." },
            { t: "Design and prototype", d: "Designed the interaction and behaviour, directed AI coding assistants to build it, and tested the builds in the headset myself." },
            { t: "What comes next", d: "Planned a study with 36 students that compares Pip with a notes list and a flat view of one thought." },
        ],
        decisions: [
            { d: "Bring back one thought, not a list", why: "Students can save a thought, but struggle to get it back. For some, a long list brings anxiety." },
            { d: "Check in instead of ringing", why: "33 of 46 named a person as what brings a thought back, and 8 an alarm. Only 17 use alarms or reminders, so I treat this as a direction." },
            { d: "Keep a version without AR as the baseline", why: "The study can then show whether the headset adds anything a flat screen doesn't." },
        ],
    },
    lumi: {
        title: "UX researcher and designer",
        team: "Individual",
        statement: "I led Lumi on my own, and moved its focus from the mother to the whole household.",
        did: [
            { t: "Research", d: "Spoke with mothers, fathers and caregivers, and separately with doctors and psychiatrists, then checked it against published papers." },
            { t: "Synthesis", d: "Sorted the findings by role and by stage until four clusters held, and wrote them up as one problem." },
            { t: "Design", d: "Designed connected views for the mother, her partner and the family, from low-fidelity screens to a hi-fi prototype." },
        ],
        decisions: [
            { d: "Design for the household, not only the mother", why: "Support wasn't absent. Emotional understanding was, and that sits with the people around her." },
            { d: "Point to people, never to a condition", why: "Lumi isn't clinically validated, so a pattern in her check-ins leads to someone who can help and not to a diagnosis." },
            { d: "Give the in-laws a guide, not a correction", why: "They mean well, and “this is normal” comes from their own experience. They need a better way to be useful." },
        ],
    },
    copilot: {
        title: "Researcher and interaction designer",
        team: "Individual",
        statement: "I made every call on this concept, including the limits it has to stay inside.",
        did: [
            { t: "Research", d: "Set crash data, safety rules and human factors studies beside 13 public posts by drivers, and compared three driver-monitoring systems." },
            { t: "Constraints", d: "Turned published figures on glances, reach and text size into a budget for every cue in the car." },
            { t: "Design", d: "Designed the cues across the windscreen, wheel, cluster and centre screen, from sketches to prototype walkthroughs." },
        ],
        decisions: [
            { d: "Set tighter limits than the guidance", why: "1.5 seconds for a look and 8 for a task, where US guidance allows 2 and 12." },
            { d: "Wait until two sensors agree", why: "False alarms add stress and get alerts switched off. The cost is a first cue that can come a little later." },
            { d: "Show when sensing is limited", why: "Owners doubt the camera with sunglasses or a smudge, so the car says what it can't see, even if that feels weaker." },
        ],
    },
    // what Turiya led and decided here is from their own answers (31 December 2026)
    dentigo: {
        title: "UX researcher and UI/UX designer",
        team: "3 members",
        own: true,
        didTitle: "What I led",
        statement: "In a team of three, I led the interviews, the comparison, the user flows and the UI.",
        did: [
            { t: "Interviews", d: "Spoke to dentists and lab technicians, and kept what they said apart from what they did." },
            { t: "Comparison", d: "Compared the ways clinics order today, including what calls and WhatsApp do well." },
            { t: "User flows", d: "Designed five flows that follow a case from order to delivery." },
            { t: "UI screens", d: "Designed the nine hi-fi screens and set how they look." },
            { t: "Organising the team", d: "Organised the team's work over the eight weeks, and guided a teammate." },
            { t: "Presenting", d: "Presented the finished project." },
        ],
        decisions: [
            { d: "Fix the coordination, not only the form", why: "A better order form alone would have moved the trouble one step along." },
            { d: "Track a case like a parcel", why: "Status was chased by phone, and every call interrupted the lab doing the work." },
        ],
        shared: "With the team, I also helped decide to keep the first version small. Patient records, appointments and a patient portal stayed out, so the case between clinic and lab came first.",
    },
    doodleverse: {
        title: "Spatial UX designer and prototyper",
        team: "Individual",
        statement: "I took this from reading to a playable headset experience in one week, on my own.",
        did: [
            { t: "Research", d: "Read published work on how children draw, how they use VR and what is safe for them, and paired each finding with a design decision." },
            { t: "Design", d: "Designed the whole loop: enter, create, awaken, play and reset." },
            { t: "Prototype", d: "Made it work on Meta Quest 3 and tested the full loop in the headset." },
        ],
        decisions: [
            { d: "Take away the fail state", why: "Around 11 to 14, many children decide they can't draw. So any doodle comes alive, however it looks." },
            { d: "Bare hands only", why: "Controllers are one more thing to learn before the fun starts." },
            { d: "Shrink a ring as the finger nears the board", why: "A virtual surface can't be felt, so the hand needs another way to know it's close." },
        ],
    },
    // what Turiya led and decided here is from their own answers (31 December 2026)
    "3tflow": {
        title: "Product Design Intern",
        team: "2 members",
        own: true,
        didTitle: "What I led",
        statement: "In a team of two designers, I led the research, the ticket flows, the Reports module and the design system.",
        did: [
            { t: "Research", d: "Compared six competing tools, audited the old task form and mapped 17 pain points by role." },
            { t: "Ticket flows", d: "Designed ticket routing, agent allocation and onboarding end to end, for five user roles." },
            { t: "Reports module", d: "Structured it around ticket aging, SLA compliance, time logs and workload, so managers can check status themselves." },
            { t: "Design system", d: "Set it up and decided how its components work, so tickets, tasks and timesheets stay consistent." },
            { t: "Design reviews", d: "Ran the reviews with product managers, developers and QA, and presented the designs, across 20 sprints." },
            { t: "Handoff and guidance", d: "Walked developers through the designs, answered their questions, and guided a teammate's work." },
        ],
        decisions: [
            { d: "Cut assigning a ticket from six steps to three", why: "Unassigned tickets are now flagged in the queue, with Assign beside each one." },
            { d: "Suggest, don't decide", why: "Priority isn't the same as impact. The system can rank, group and warn, and the support agent keeps the final call." },
        ],
        shared: "With the other designer, I also helped decide to fix the ticket form first, because a wrong category causes trouble for everyone after it, and to put the context and the SLA clock on every ticket.",
    },
    // what Turiya led and decided here is from their own answers (31 December 2026)
    encora: {
        title: "UX Design Intern",
        team: "2 members",
        own: true,
        didTitle: "What I led",
        statement: "In a team of two designers, I led the research, the journey maps and the visualisation concepts.",
        did: [
            { t: "Research", d: "Learned how the field works from papers and online sources, then compared ten platforms." },
            { t: "Journey maps", d: "Mapped how two research roles work, and where their data stops connecting." },
            { t: "Visualisation concepts", d: "Designed five knowledge-graph concepts across four data types." },
            { t: "Test sessions", d: "Ran sessions in the team's usability test with 6 users." },
            { t: "Presenting", d: "Presented the results to more than ten stakeholders." },
            { t: "Guidance", d: "Guided a teammate's work during the internship." },
        ],
        decisions: [
            { d: "Show the source on every relation", why: "Regulators ask for documented provenance, and researchers need to know why to believe a link." },
            { d: "Compare two graphs side by side", why: "Teams need to see how sources differ. The team then voted it one of the three features to build first." },
        ],
        shared: "With the team, I also helped choose the first three features by dot voting, and helped decide to leave out confidence scores, so the interface never shows a number we couldn't back up.",
    },
}
