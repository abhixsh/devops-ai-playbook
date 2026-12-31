// Adds a clickable preview banner under every YouTube link.
export function withPreviews(html: string): string {
  if (!html.includes("youtu")) return html
  const box = document.createElement("template")
  box.innerHTML = html
  const rows = new Map<Element | DocumentFragment, HTMLElement>()

  box.content.querySelectorAll<HTMLAnchorElement>('a[href*="youtube.com"], a[href*="youtu.be"]').forEach((link) => {
    const url = new URL(link.href)
    const video = url.hostname === "youtu.be" ? url.pathname.slice(1) : url.searchParams.get("v")
    if (!video && !url.searchParams.get("list")) return

    const host = link.closest("li, td, p") ?? box.content
    let row = rows.get(host)
    if (!row) {
      row = document.createElement("span")
      row.className = "yt-row"
      host.append(row)
      rows.set(host, row)
    }

    const card = document.createElement("a")
    card.className = "yt"
    card.href = link.href
    card.target = "_blank"
    card.rel = "noopener"
    card.setAttribute("aria-label", `Watch on YouTube: ${link.textContent}`)
    if (video) {
      const img = document.createElement("img")
      img.src = `https://i.ytimg.com/vi/${encodeURIComponent(video)}/mqdefault.jpg`
      img.loading = "lazy"
      img.alt = ""
      card.append(img)
    }
    const play = document.createElement("span")
    play.className = "yt-play"
    play.textContent = "▶"
    const title = document.createElement("span")
    title.className = "yt-title"
    title.textContent = video ? link.textContent : `Playlist: ${link.textContent}`
    card.append(play, title)
    row.append(card)
  })
  return box.innerHTML
}
