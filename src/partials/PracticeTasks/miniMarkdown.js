// Tiny markdown renderer for task descriptions (written by course staff).
// Supports paragraphs, bullet lists, `code`, **bold** and _italic_.

const escapeHtml = (s) =>
  s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")

const inline = (s) => {
  const parts = escapeHtml(s).split(/(`[^`]+`)/g)
  return parts
    .map((part) => {
      if (part.startsWith("`") && part.endsWith("`") && part.length > 1) {
        return `<code class="language-text">${part.slice(1, -1)}</code>`
      }
      return part
        .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
        .replace(/(^|[\s(])_([^_]+)_(?=[\s.,;:!?)]|$)/g, "$1<em>$2</em>")
    })
    .join("")
}

export function renderMarkdown(text) {
  const blocks = text.trim().split(/\n\s*\n/)
  return blocks
    .map((block) => {
      const lines = block.split("\n")
      if (lines.every((l) => /^\s*[-*] /.test(l))) {
        return `<ul>${lines
          .map((l) => `<li>${inline(l.replace(/^\s*[-*] /, ""))}</li>`)
          .join("")}</ul>`
      }
      return `<p>${inline(lines.join(" "))}</p>`
    })
    .join("")
}

// Renders an example terminal session. Text the user types is written
// between double asterisks, e.g. "What is your name? **Paul**".
export function renderTranscript(text) {
  return escapeHtml(text.replace(/^\n+|\n+$/g, "")).replace(
    /\*\*([^*]*)\*\*/g,
    '<strong class="typed">$1</strong>',
  )
}
