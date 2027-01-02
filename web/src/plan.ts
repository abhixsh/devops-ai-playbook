import { steps, type Step } from "@/content"

export const DAY = 864e5
export const day = (s: string) => new Date(s + "T00:00:00")
export const short = (s: string) => day(s).toLocaleDateString("en-GB", { day: "numeric", month: "short" })
export const today = () => new Date(new Date().setHours(0, 0, 0, 0))

export const coreKeys = (s: Step) =>
  s.tabs
    .flatMap((t) => t.groups.flatMap((g) => g.items.map((i) => i.key)))
    .filter((k) => /^[st]/.test(k) && !/^t(google-cloud|openshift):/.test(k))

export function summary(s: Step, ticks: Record<string, boolean>) {
  const keys = coreKeys(s)
  const done = keys.filter((k) => ticks[k]).length
  const percent = keys.length ? Math.round((done * 100) / keys.length) : 0
  const now = today()
  const status =
    percent === 100 ? "Done" : now > day(s.end) ? "Overdue" : now >= day(s.start) ? `${Math.round((+day(s.end) - +now) / DAY)} days left` : "Upcoming"
  return { done, total: keys.length, percent, status }
}

export const focusStep = (ticks: Record<string, boolean>) =>
  steps.find((s) => summary(s, ticks).percent < 100 && day(s.end) >= today()) ?? steps.find((s) => summary(s, ticks).percent < 100) ?? steps[steps.length - 1]

const strip = (html: string) => {
  const el = document.createElement("div")
  el.innerHTML = html
  return el
}
export const videoId = (href: string) => /(?:[?&]v=|youtu\.be\/)([\w-]{11})/.exec(href)?.[1]

export function lessons(step: Step) {
  return (step.tabs[0]?.groups ?? []).flatMap((g) =>
    g.items.map((item) => {
      const el = strip(item.html)
      const links = [...el.querySelectorAll("a")]
      const video = links.map((a) => videoId(a.href)).find(Boolean)
      return { ...item, group: g.title, text: el.textContent!.trim(), video, link: links.find((a) => a.href.startsWith("http"))?.href }
    }),
  )
}

/** Videos from anywhere in the plan whose text mentions a word from the step title. */
export function relatedVideos(step: Step) {
  const words = step.title.toLowerCase().match(/terraform|kubernetes|azure|aws|linux|network|database|security|observability|python|infrastructure/g) ?? []
  const seen = new Set<string>()
  return steps
    .flatMap(lessons)
    .filter((l) => l.video && words.some((w) => l.text.toLowerCase().includes(w)) && !seen.has(l.video) && seen.add(l.video))
    .slice(0, 4)
}
