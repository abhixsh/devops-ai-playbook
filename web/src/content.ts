// All content comes from the repository's index.html, so there is one place to edit.
import raw from "../../index.html?raw"

const doc = new DOMParser().parseFromString(raw, "text/html")
const text = (el: Element | null | undefined) => el?.textContent?.trim() ?? ""

export const navGroups = (() => {
  const groups: { title: string; links: { id: string; label: string }[] }[] = [{ title: "", links: [] }]
  for (const el of doc.querySelector("nav")!.children) {
    if (el.tagName === "A") groups[0].links.push({ id: el.getAttribute("href")!.slice(1), label: text(el) })
    if (el.tagName === "DETAILS")
      groups.push({
        title: text(el.querySelector("summary")),
        links: [...el.querySelectorAll("a")].map((a) => ({ id: a.getAttribute("href")!.slice(1), label: text(a) })),
      })
  }
  return groups
})()

export const pages = navGroups.flatMap((g) => g.links)

const articles = new Map([...doc.querySelectorAll("article")].map((a) => [a.id, a]))
export const articleHtml = (id: string) => articles.get(id)?.innerHTML
export const searchIndex = pages.map((p) => ({ ...p, body: articles.get(p.id)?.textContent ?? "" }))

export type Item = { key: string; html: string }
export type Tab = { title: string; groups: { title: string; items: Item[] }[]; html: string }
export type Step = {
  id: string
  number: number
  title: string
  start: string
  end: string
  exam: string
  doneWhen: string
  interview: string
  tabs: Tab[]
}

const path = articles.get("learning-path")!
const clean = (s: string) => s.replace(/^[A-Z]\.\s*/, "").replace(/\s*\(.*?sessions?\)|\s*\(\d+\)$/g, "")

export const steps: Step[] = [...path.querySelectorAll(".tl a")].map((card, i) => {
  const key = card.getAttribute("data-n")
  const section = path.querySelector(`section.sp[data-n="${key}"]`) as HTMLElement
  const h2 = section.querySelector("h2")!
  const paragraphs = [...section.querySelectorAll(":scope > p")]
  const starting = (label: string) =>
    paragraphs.find((p) => text(p).startsWith(label))?.innerHTML.replace(/<strong>.*?<\/strong>/, "") ?? ""

  const tabs = [...section.querySelectorAll(":scope > details")].map((d): Tab => {
    const groups = [...d.querySelectorAll("ul.lp")].map((ul) => {
      const heading = ul.previousElementSibling?.tagName === "H3" ? text(ul.previousElementSibling) : ""
      return {
        title: heading,
        items: [...ul.querySelectorAll("label")].map((label) => {
          const input = label.querySelector("input")!
          const k = input.getAttribute("data-k")!
          input.remove()
          return { key: k, html: (label.parentElement as HTMLElement).innerHTML.replace(/<\/?label>/g, "") }
        }),
      }
    })
    const body = d.cloneNode(true) as Element
    body.querySelector("summary")?.remove()
    return { title: clean(text(d.querySelector("summary"))), groups, html: groups.length ? "" : body.innerHTML }
  })

  return {
    id: h2.id.replace("learning-path--", ""),
    number: i + 1,
    title: text(h2).replace(/^Step \d+:\s*/, ""),
    start: section.dataset.start!,
    end: section.dataset.end!,
    exam: text(card.querySelector(".cert")).replace(/ by .*/, ""),
    doneWhen: starting("Done when"),
    interview: starting("Interview practice"),
    tabs,
  }
})

export const breaks = [...path.querySelectorAll(".tl li")].reduce<{ after: number; label: string }[]>(
  (acc, li, i) => (li.classList.contains("rest") ? [...acc, { after: i - acc.length, label: text(li) }] : acc),
  [],
)

export const referenceHtml = path.querySelector("#learning-path--reference")?.nextElementSibling?.outerHTML ?? ""
