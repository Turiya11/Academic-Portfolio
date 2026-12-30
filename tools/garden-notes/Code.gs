// Receives notes from the garden forms of both portfolios and adds each one as a row in this Google Sheet.
// The academic portfolio's notes go to the "Academic" tab; everything else goes to "Work".
// Paste this into the sheet's Extensions > Apps Script. Setup steps are in the site's README.
// Anyone can send a note, but only people you share the sheet with can read them.

const MAX_NOTE = 200
const MAX_NAME = 40
const MAX_PER_HOUR = 60 // the web address is public, so this stops a bot from flooding the sheet

function doPost(e) {
    const p = (e && e.parameter) || {}
    if (p.website) return reply(true) // the hidden field only bots fill in: pretend it worked

    const note = clean(p.note, MAX_NOTE)
    if (!note) return reply(false)

    const cache = CacheService.getScriptCache()
    const sent = Number(cache.get("sent")) || 0
    if (sent >= MAX_PER_HOUR) return reply(false)
    cache.put("sent", String(sent + 1), 3600)

    tab(p.site === "academic" ? "Academic" : "Work").appendRow([new Date(), plainText(note), plainText(clean(p.name, MAX_NAME))])
    return reply(true)
}

// Run this once from the editor to make both tabs now. The notes already in the sheet stay where they are, in "Work".
function setUpTabs() {
    tab("Work")
    tab("Academic")
}

function tab(name) {
    const book = SpreadsheetApp.getActiveSpreadsheet()
    let sheet = book.getSheetByName(name)
    if (!sheet) {
        // the first time, the tab that has held every note so far becomes "Work"
        const first = book.getSheets().find((s) => s.getName() !== "Academic")
        sheet = name === "Work" && first ? first.setName("Work") : book.insertSheet(name, book.getSheets().length)
    }
    if (sheet.getLastRow() === 0) {
        sheet.appendRow(["Date", "Note", "Name or company"])
        sheet.setFrozenRows(1)
    }
    return sheet
}

const clean = (value, max) => String(value || "").trim().slice(0, max)

// Sheets runs anything starting with these characters as a formula, and a visitor's note must never run.
const plainText = (text) => (/^[=+\-@\t\r]/.test(text) ? `'${text}` : text)

const reply = (ok) => ContentService.createTextOutput(JSON.stringify({ ok })).setMimeType(ContentService.MimeType.JSON)
