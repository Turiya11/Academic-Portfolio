// Sends a visitor's note to the private Google Sheet (tools/garden-notes/Code.gs). The garden form and the brainboard's
// stickies both use it, and the sheet's address lives on the garden form: data-notes-url in index.html.
// data-notes-site says which portfolio this is, so the note lands in the right tab of the sheet.
// It answers false only when the note didn't get there.
export const notesUrl = () => document.querySelector(".gf-form")?.dataset.notesUrl || ""

export async function sendNote(note, name = "", website = "") {
    const url = notesUrl()
    if (!url) return true
    const site = document.querySelector(".gf-form")?.dataset.notesSite || ""
    try {
        const res = await fetch(url, { method: "POST", body: new URLSearchParams({ note, name, website, site }) })
        return (await res.json()).ok === true
    } catch {
        return false
    }
}
