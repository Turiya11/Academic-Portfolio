// What I read in each research chapter: the paragraphs that open "Findings" on every case study (src/ResearchChapters.tsx).
// Nothing here is new evidence. Every number, quote and claim is already recorded in the project's own files (briefs.mjs, content.mjs,
// methods.mjs, reflections.mjs, research-*.mjs, pip-layer.mjs) or in the resume. These paragraphs only join them up and say how far they go.
export const read = {
    pip: {
        data: [
            "I wanted two views of the same problem: how common it is, and what it feels like from the inside. A survey of 46 students gave me the first. Eighteen interviews gave me the second, though only the two I recorded and coded count as evidence here. A small recall pilot then showed what people write down after looking at a busy screen.",
            "The cue question changed the direction of the project. Seeing something related was named by 38 of 46 and a person mentioning it by 33, while only 8 named an alarm. That comparison needs care, because only 17 of the 46 used reminders or alarms at all, and an alarm can't bring anything back for someone who doesn't set one.",
            "The published studies point the same way, with a caution. Gilbert (2015) found that setting external reminders did improve performance on delayed intentions. So reminders aren't useless. What I took from the two together is that the kind of cue, and its timing, matter more than having one at all.",
        ],
        alternatives: [
            "Students already combine eight overlapping approaches, including memory, WhatsApp messages to themselves, notes apps, lists, alarms and other people. I compared those before comparing any product, because that is what Pip would really be replacing.",
            "Each one is good at saving and weak at returning. The exception is a person, who brings the thought back at a useful moment but can't always be there. That contrast shaped the six directions below, where I scored each on the right moment, a low reminder load and how easy it would be to test.",
        ],
        "pain-points": [
            "Grouping the notes gave seven provisional themes. Read in order, they follow a thought from arriving to being acted on: too many at once (A), scattered across places (B), saved but not returned (C), and brought back by context instead of by effort (D).",
            "The last three are about how it feels. Reminders tire people out (E), the fear of forgetting makes them do things too early (F), and they trust only a few places enough to look there (G). That is why I treated capture and return as two separate problems.",
        ],
        personas: [
            "Three patterns kept showing up in how students cope: building a system, juggling deadlines, and avoiding lists altogether. The personas are composites of those patterns, and their quotes come from the research.",
            "They disagree in a useful way. Anaya wants everything captured, while Kabir feels anxious just looking at a long list. One screen had to work for both, which is where showing one thought at a time came from.",
        ],
        system: [
            "The map follows one thought through seven steps, with the student, the people who check in on them, their devices and the space around them.",
            "The causal loops explain why adding reminders can backfire. A badly timed reminder gets swiped away, the thought is forgotten, and the response is to set more reminders. Pip tries to enter that loop at the timing, not the volume.",
        ],
        insights: [
            "In the experiment, colour became a task-level anchor for 3 of 4 participants, and the task survived when times and details did not. With four people this is a hint and not a result, but it fits fuzzy-trace theory (Reyna & Brainerd, 1995), which separates the gist of a memory from its exact detail.",
            "Put beside the survey, it gave me a rule for the design: bring back the gist first, through something you can see, and keep the detail one step away.",
        ],
    },
    lumi: {
        data: [
            "I spoke with mothers, fathers and caregivers, and separately with doctors and psychiatrists, because each group sees a different part of the same weeks. I then read papers on screening, partners and social support to see which of those patterns were already documented.",
            "The two kinds of evidence met on one point. Low perceived support is strongly linked to postpartum depression in the literature, and the interviews showed what low support looks like in a home that believes it is being supportive.",
        ],
        alternatives: [
            "I didn't compare apps. I compared what a family falls back on today, because that is what Lumi would really sit beside: a screening form, a search engine, a relative's advice.",
            "The Edinburgh scale (EPDS) is the main screening tool, and the papers raise problems with it: false alarms from ordinary guilt, missed signs such as numbness and work stress, no role for the family and no follow-up. That last pair is the space Lumi works in.",
        ],
        "pain-points": [
            "Sorted by role, the three lists barely overlap. The mother is afraid of being judged, the partner is afraid of making it worse, and the in-laws feel shut out. Each is reacting to the others without knowing it.",
            "Sorted by time, the pattern is delay. Early signals get called baby blues, disagreement follows, and help arrives after things have become serious. The earliest stage is also where a small change would cost the least.",
        ],
        personas: [
            "Neha, Rohan, and Sarita and Mohan are research syntheses, and their quotes are mindsets, not things a participant said. I wrote them with the same headings so they could be read against each other.",
            "The in-laws aren't the obstacle in this story. They mean well, and “this is normal” is advice from their own experience. They need a better way to be useful, not a correction.",
        ],
        system: [
            "Mapping everyone around a new mother moved the problem away from her. The breaks are in the links: she shares little for fear of judgement, her partner doesn't know how to ask, and the clinic sees her only now and then.",
            "The silence spiral shows why it doesn't fix itself. Stigma leads to silence, silence keeps the family unaware, and an unaware family keeps the stigma in place. Lumi steps in where a pattern can be noticed before anyone has to make a confession.",
        ],
        insights: [
            "Card sorting left four clusters: emotional symptoms, screening, system failures and family impact. The sentence that held them together was that support isn't absent. Emotional understanding is.",
            "This changed what I was designing. Lumi doesn't diagnose, and it hasn't been clinically validated. What it can work on is the time between noticing and responding, which is a design problem.",
        ],
    },
    dentigo: {
        data: [
            "We talked to both sides of an order, dentists and lab technicians, and set their answers beside surveys and desk research. Empathy maps kept what people said apart from what they did.",
            "Both sides described the same event differently. For the dentist, a remake is lost chair time. For the technician, it started with an order that arrived incomplete.",
        ],
        alternatives: [
            "Dentigo's competition is a phone call. I compared the ways clinics order today, including what each does well, because people keep using them for a reason.",
            "Calls and WhatsApp are fast and personal, and any replacement has to be nearly as quick. Where they fail is memory: nothing is tied to the case, so the details live in whichever chat or person last handled it.",
        ],
        "pain-points": [
            "Three problems stood out: nobody can see the status of a case, everything depends on one contact, and a trusted lab is hard to find. The table below looks at the same problems as handovers, which is where they actually happen.",
            "Each handover loses something small, such as a shade, a photo or a date. On its own it is minor, but together they become a remake.",
        ],
        personas: [
            "Dr. Pooja and Ravi are composites of the two sides we interviewed. Read next to each other, their frustrations are the same problem seen from opposite ends.",
            "She says a shade is slightly off and asks for a clearer photo. He says he can make a perfect crown if the instructions and photos are clear. Neither is careless. They have no shared place to be clear in.",
        ],
        system: [
            "One crown passes through a dentist, an assistant, a receptionist, a technician and a courier. Drawing that out showed the problem is coordination, and that a better order form alone would have moved the trouble one step along.",
            "Two of the loops keep it going. Rushed orders cause remakes, which take up the time that would have gone into the next order. And every call to ask about a case interrupts the lab, which slows the case being asked about.",
        ],
        insights: [
            "Everything came back to one insight: small miscommunications turn into remakes and delays. It pointed to structure at the start of a case and visibility throughout it.",
            "MoSCoW set the size of the first version. Patient records, appointments and a patient-facing portal stayed out, which kept the focus on the case moving between clinic and lab.",
        ],
    },
    encora: {
        data: [
            "I came to biomedical research as an outsider, so I started by learning how the field works: academic papers, online sources and ten platforms compared side by side.",
            "The trends below shaped the design directly. Regulators ask for documented provenance and human oversight, so showing where a relation comes from became a requirement and not a detail. It is also why the interface never shows a confidence score we couldn't back up.",
        ],
        alternatives: [
            "I compared ten platforms on search, graphs, curation, collaboration and export. The aim was to separate what researchers would simply expect from what nobody was doing well.",
            "Six of the ten already lead on semantic search and live graphs, so those are the baseline. The general graph tools miss what biomedical teams need, and several others miss basics such as uploads, exports and notifications. A capable tool can still go unused for reasons that ordinary.",
        ],
        "pain-points": [
            "I consolidated the pain points from two journey maps, one for each role. In the pre-clinical phase the trouble is making sense of large datasets. In the clinical phase it is keeping data continuous while decisions are waiting.",
            "The phases differ, but one complaint runs through all of them: data that doesn't connect slows down a decision somebody has to make.",
        ],
        personas: [
            "These two personas stand for the stakeholders whose goals guided the design. One starts at a target and ends at a go/no-go call. The other starts from a clinical question and builds a program around it.",
            "They need the same graph at different moments. The researcher needs to explore it, and the scientist needs to summarise and defend it. Saved insights that keep their sources serve both.",
        ],
        system: [
            "The map separates the people, the data and the rules around one investigation. The loop in the middle is short: question, explore, compare, capture.",
            "The first causal loop describes the cost of leaving things as they are. Separate tools mean stitching data by hand, and each workaround adds another copy to reconcile later.",
        ],
        insights: [
            "The insight fits in a sentence: researchers have the data, but no single place to see how it connects.",
            "Candidate features then went to a dot vote with interns, a UX designer, a PM and a domain expert. Query, comparing graphs and collaborating came first. The five visualisation concepts were tested with 6 users, where interpretation was about 30% faster with about 20% fewer misreads. Six people is a small group, so I read those as a direction and not a benchmark.",
        ],
    },
    copilot: {
        data: [
            "This is a study of published evidence. I put crash figures, safety rules and human factors research beside 13 public posts by drivers, so that the numbers and the experience could be checked against each other.",
            "They tell one story from two sides. A tired driver is involved in 21% of fatal crashes, and yet in 3 of 6 cars tested the warnings were likely to be switched off. Detection is only half of the problem. The other half is whether the driver lets the car speak.",
        ],
        alternatives: [
            "I compared what Tesla, GM and Ford describe publicly with what Euro NCAP will ask for in 2026. The table separates sensing from warning, because a car can be good at one and poor at the other.",
            "Current systems mostly watch attention: whether the eyes are on the road. In public descriptions none of them read stress, and most warn with beeps or messages. A calm warning based on the driver's state was the empty space on the map.",
        ],
        "pain-points": [
            "I read the driver posts for what they say about tiredness, alerts and trust, then paired each problem with the figure or post behind it.",
            "The order matters. Warnings come late, so drivers cope alone. Then they come often, so drivers turn them off. By the time an alert is truly needed, the relationship is already damaged.",
        ],
        personas: [
            "Nadia is a persona, built to hold the evidence together in one drive. She isn't a participant.",
            "Her long highway run after a full working day brings the findings together: tiredness that builds slowly, driver assistance switched on, and nobody else in the car to notice.",
        ],
        system: [
            "The co-pilot only works as part of a larger system: the driver, the car, the road, the data and the rules.",
            "The loops all pass through tiredness. A tired driver misjudges how tired they are and keeps going, and an annoying alert removes the one thing that could interrupt that. An early, quiet cue is the lever the diagram points to.",
        ],
        insights: [
            "Five problems led to five design moves, and each is written below with the reason behind it and what it costs. Asking two sensors to agree, for example, means fewer false alarms but a slightly later first cue.",
            "Every choice here gives something up, and in a car a hidden trade-off can become a safety issue.",
        ],
        ergonomics: [
            "A driver's body sets limits that a screen designer doesn't usually meet. I turned the published figures into a budget: how long the eyes may leave the road, where the thumbs reach on a gripped wheel, and how large text must be at about 70 cm.",
            "I then set my own limits tighter than the guidance, at 1.5 seconds for a look and 8 seconds for a task, where US guidance allows 2 and 12. Whether the cues stay inside those limits on a real drive is still untested.",
        ],
    },
    doodleverse: {
        data: [
            "This was a one-week project with secondary research only. The published work covers what I couldn't observe: how children draw, how they use AR and VR, and what is safe for them.",
            "The table pairs every finding with the design decision it led to, so it's possible to check whether the design really follows from it.",
        ],
        alternatives: [
            "I compared where a child's drawing usually lives. On a screen it stays flat, and in VR painting apps it becomes strokes in space.",
            "In both cases the drawing is finished when the child stops drawing. Doodleverse is about what happens after that.",
        ],
        "pain-points": [
            "Three pains came out of the reading: input that has to be learned, drawings that give nothing back, and the fear of getting it wrong.",
            "The third is the deepest. Lowenfeld and Brittain describe children around 11 to 14 judging drawings by how realistic they look, and many deciding they can't draw. A better drawing tool wouldn't help with that. Removing the judgement might.",
        ],
        personas: [
            "Aarav is a composite of the target player and the published research, and not a real participant. The card stays practical: what he does with his hands, what he skips, and what makes him stop.",
        ],
        system: [
            "The map includes the parent, the room and the headset's rules, because a child of 12 isn't the only person in this experience. A parent sets the time limit, and the real room stays visible.",
            "The loops are about confidence. Fear leads to fewer attempts, and fewer attempts leave the fear where it was. If every drawing comes alive, each attempt pays off whatever it looks like.",
        ],
        insights: [
            "Self-determination theory (Ryan & Deci, 2000) says motivation lasts when people feel autonomy, competence and relatedness. I used it as a check: free drawing for the first, an instant result for the second, and a character to play with for the third.",
            "The decisions below are the small ones that make it work in a headset, such as a ring that shrinks as the finger nears the board, because a virtual surface can't be felt.",
        ],
    },
    "3tflow": {
        data: [
            "IT service management has its own language, so I learned it before designing any screens. ITIL guides and product documentation gave me the vocabulary, and sessions with the product owner, developers, support admins and clients showed me how the rules are applied.",
            "The market figures come from vendor surveys, so I treat them as background. The workflow itself is stronger evidence: mapping it by role showed agents spending 20–40 seconds on each ticket only to gather its context.",
        ],
        alternatives: [
            "I rated nine capabilities across six tools using public product information. The ratings are my own reading, and a feature existing on a page doesn't say how well it works.",
            "Routing, duplicate merging and reports are everywhere, so they are the entry ticket. The weaker area is the contract: where the terms are agreed, how they set the SLA, and whether both sides can see them.",
        ],
        "pain-points": [
            "I sorted 17 pain points under the four roles who feel them. Reading across the roles showed the same ticket going wrong four times: hard to raise, sent to the wrong team, short on context, and closed without being fixed.",
            "It also showed cause and effect. When a user picks the wrong category, the agent sees a mixed queue and the admin sees a reassignment. Fixing intake helps people who never see the form.",
        ],
        personas: [
            "Priya, Aarav and Rohan are syntheses of the end user, agent and admin roles, and not individual people.",
            "Each lacks a different kind of visibility. Priya can't see progress, Aarav can't see what matters most, and Rohan can't see what a change will do. One shared record answers all three.",
        ],
        system: [
            "Client organisations raise tickets and support partners resolve them, so almost every rule depends on which side of the contract you are on. The map shows who sees what, and which rules each role works under.",
            "The chasing spiral is the clearest of the loops. People who can't see status ask for it, each question interrupts an agent, and the interruption delays the next answer.",
        ],
        insights: [
            "The problem statement ties the four roles together: the experience is fragmented, opaque and unguided, so people contact support again and stop trusting it. From there I wrote 70+ How Might We questions and took six ideas forward.",
            "One principle stayed with me: suggest, don't decide. The system can rank, group and warn, and the agent keeps the final call.",
        ],
    },
}
