// The key flows of a project, each with one annotated screen and the screens around it. Only 3TFlow has them.
// Screens: Turiya's Figma file "Ticket creation design" (l0bIaZB0F5Iub1lccjD2Qs), sample data only. What a flow's status says comes from
// the Figma page it sits on: "Ready for dev", "Problem Ticket Flow (Playground)" (a clickable prototype) or "Parked Flows".
const f = (n) => `../../assets/images/3tflow/flows/${n}.webp`
const m = (x, y) => ({ x, y })
const s = (n, label) => ({ src: f(n), label })

export const flows = {
    "3tflow": {
        lead: "Five flows carry a ticket from the first report to the fix, and a sixth reports on all of it.",
        items: [
            {
                title: "Creating a ticket, simplified",
                text: "The old form asked for 14 things at once, including dates, hours and who should do the work. The new one asks the person only for what they know, and looks for a fix before a ticket is created.",
                status: "Latest iteration. The possible-fix step is a concept.",
                caption: "The simplified ticket form, with sample data.",
                screens: [{ src: f("create-form"), alt: "Create New Ticket form: type, title, client, project, description, category, sub-category, urgency, impact and attachment", ratio: 1512 / 1130, marks: [m(18.5, 17.4), m(18.5, 47.8), m(18.5, 61.8), m(18.5, 70.1)] }],
                notes: [
                    { t: "Three ticket types", what: "Incident, service or change, as tabs of one form.", why: "Users couldn't tell an incident from a request." },
                    { t: "Say what happened", what: "The description comes before any classification.", why: "People know the problem before they know its category." },
                    { t: "Category and sub-category", what: "Two linked choices that decide where the ticket goes.", why: "A wrong category sends a ticket to the wrong team." },
                    { t: "Urgency and impact", what: "Two plain questions. The client's contract turns them into a priority.", why: "When people set priority themselves, everything becomes urgent." },
                ],
                more: {
                    caption: "From the old form to a ticket that may not be needed.",
                    shots: [s("create-old", "Before: the old “Create Task” form"), s("create-fix", "After Next, a possible fix is offered first"), s("create-solved", "If it works, no ticket is created"), s("create-review", "If it doesn't, one review and the ticket is raised")],
                },
            },
            {
                title: "Creating an SLA contract",
                text: "Each client's contract sets how fast a ticket must be answered. A support admin builds it in four steps, and the client approves it or asks for a change in the same place.",
                status: "Marked ready for development.",
                caption: "Step 3: how urgency and impact become a priority.",
                screens: [{ src: f("sla-matrix"), alt: "SLA Matrix step: urgency against impact, with a priority from P1 to P4 in each cell", ratio: 1512 / 990, marks: [m(17.2, 25.2), m(50.5, 48.5), m(93, 63), m(17.2, 89)] }],
                notes: [
                    { t: "Four steps", what: "Parties and hours, tiers, matrix, escalation. A draft can be saved at any point.", why: "Settings used to be changed organisation by organisation." },
                    { t: "Urgency × impact", what: "Each combination maps to one priority, P1 to P4.", why: "Priority isn't the same as impact." },
                    { t: "Pick a tier, fill the grid", what: "The admin can change any cell, or return to the default.", why: "Clients differ, so the rules have to be theirs." },
                    { t: "Read-only once active", what: "The contract must be suspended to change it, and every change is logged.", why: "Changes used to go live instantly." },
                ],
                more: {
                    caption: "The steps around the matrix, and the client's side.",
                    shots: [s("sla-parties", "Step 1: who it covers, and the support hours"), s("sla-tiers", "Step 2: response and resolution time for each priority"), s("sla-escalation", "Step 4: who is told, and when"), s("sla-change", "The client's view: a declined request, with the reason")],
                },
            },
            {
                title: "Routing a ticket from the queue",
                text: "New tickets wait in a project's queue. The admin opens one, sends it to the right team or picks an agent, and stays on the same screen.",
                status: "Marked ready for development.",
                caption: "A ticket opened from the queue, just after it was assigned.",
                screens: [{ src: f("queue-assign"), alt: "A P1 ticket in the queue, with its SLA clocks, details, queue routing and agent allocation in the right column", ratio: 1512 / 1390, marks: [m(79, 25.5), m(79, 80.7), m(79, 94.3), m(72.5, 6.6)] }],
                notes: [
                    { t: "Two clocks", what: "Time to respond and time to resolve, each against its target.", why: "SLA breaches were noticed too late." },
                    { t: "Route to a queue", what: "Send the ticket to another team's queue.", why: "Tickets landed with the wrong team and were reassigned again and again." },
                    { t: "Allocate an agent", what: "Choose someone, or take the ticket yourself.", why: "Assigning a ticket went from 6 steps to 3." },
                    { t: "Confirmation with a way in", what: "The message names the agent and links to the ticket.", why: "Status was chased by hand." },
                ],
                more: { caption: "Before and during allocation.", shots: [s("queue-list", "The project's queue, with priority and category"), s("queue-agents", "Each agent is listed with their skills")] },
            },
            {
                title: "Playground: from many tickets to one cause",
                text: "When several tickets share a cause, agents used to solve the same problem again and again. In Playground an agent links them on a canvas, raises one problem ticket, and saves the fix to the known error database (KEDB), so the next person gets it straight away.",
                status: "Clickable prototype of a new direction for Playground.",
                caption: "Three linked incidents, and the likely cause behind them.",
                screens: [{ src: f("play-linked"), alt: "Playground canvas: three incidents linked to one draft problem ticket, with an AI summary on the right", ratio: 1512 / 833, marks: [m(26, 49.2), m(73.8, 30), m(76.4, 50.5), m(76.4, 66), m(98, 81.5)] }],
                notes: [
                    { t: "One problem, many incidents", what: "The tickets point at a single draft problem.", why: "No tool gave agents a view of the root cause." },
                    { t: "Every link says why", what: "Same server, same customer, or raised within two hours.", why: "An agent should be able to check a relation, not just trust it." },
                    { t: "A likely cause, with confidence", what: "The AI reads only the tickets on the canvas.", why: "The confidence comes with its reason: 3 of 3 mention login errors." },
                    { t: "Evidence", what: "Each ticket is listed with the detail that supports the cause.", why: "No claim without a source." },
                    { t: "The agent decides", what: "Nothing is created until they accept, and every field can be edited.", why: "Suggest, don't decide." },
                ],
                more: {
                    caption: "The whole flow, from the first match to the next ticket.",
                    shots: [s("play-match", "1. No known error matches, but three open tickets look related"), s("play-suggest", "2. The agent picks which ones to add"), s("play-select", "3. They share a server and a customer, so the agent links them"), s("play-problem", "4. The problem ticket is filled in from the canvas"), s("play-known", "5. The cause and workaround are published to the KEDB"), s("play-next", "6. The next similar ticket is matched to the fix")],
                },
            },
            {
                title: "Flo, the AI chat",
                text: "Flo is an assistant that sits on the screen an agent or manager is already using. It speaks up when it finds a match, explains why, and offers the next step as a button.",
                status: "Concept, parked for now.",
                caption: "Flo suggests who should take a group of matching tickets.",
                screens: [{ src: f("flo-agent"), alt: "The Flo chat panel over the ticket queue, suggesting two agents with an Assign button beside each", ratio: 1512 / 840, marks: [m(73.4, 44.5), m(73.4, 53.3), m(96, 63.2), m(73.4, 81.4)] }],
                notes: [
                    { t: "A suggestion with its reason", what: "This agent has resolved the same error most often.", why: "A bare recommendation is hard to trust." },
                    { t: "Workload in view", what: "Each agent shows past fixes and open tickets.", why: "The best person may already be overloaded." },
                    { t: "More than one option", what: "A second agent is offered with the same button.", why: "The manager keeps the final call." },
                    { t: "Replies as buttons", what: "The likely answers are one tap, and typing is still possible.", why: "The SLA clock is running." },
                ],
                more: {
                    caption: "Flo with a manager, and with an agent.",
                    shots: [s("flo-found", "Manager: six tickets match one known error"), s("flo-update", "Manager: one client update, checked before it is sent"), s("flo-fix", "Agent: a workaround that has worked before"), s("flo-new", "Agent: a new known error, drafted from their notes")],
                },
            },
            {
                title: "Building a report",
                text: "Managers can build their own report: choose the data, add columns and see the result before downloading it.",
                status: "One of several iterations.",
                caption: "The custom report builder, with sample data.",
                screens: [{ src: f("report"), alt: "Custom report builder: data choices on the left and a live preview of tickets on the right", ratio: 1512 / 940, marks: [m(7.4, 30), m(7.4, 59.8), m(75, 27.5), m(25.6, 64.8)] }],
                notes: [
                    { t: "My data or all data", what: "The scope is the first choice.", why: "Each role should see only what it needs." },
                    { t: "Start from a preset", what: "The usual columns are already ticked.", why: "Admins had lots of data and no direction." },
                    { t: "Custom columns stand out", what: "Added columns are tinted and labelled.", why: "It stays clear what was changed." },
                    { t: "The size of the result", what: "How many rows match, before downloading.", why: "No surprises in the exported file." },
                ],
            },
        ],
    },
}
