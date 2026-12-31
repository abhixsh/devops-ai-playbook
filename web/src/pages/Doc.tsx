import { useEffect, useRef } from "react"
import { articleHtml, pages } from "@/content"
import { withPreviews } from "@/lib/youtube"
import { setTick, useTicks } from "@/progress"

export function Doc({ id, anchor, dark }: { id: string; anchor: string; dark: boolean }) {
  const ref = useRef<HTMLDivElement>(null)
  const ticks = useTicks()

  // Set the HTML once per page and theme, so ticking a box does not redraw diagrams.
  useEffect(() => {
    const el = ref.current!
    el.innerHTML = withPreviews(articleHtml(id)!)
    el.querySelectorAll<HTMLInputElement>('input[type="checkbox"]').forEach((box, i) => {
      box.disabled = false
      box.dataset.tick = `page:${id}:${i}`
    })
    el.querySelectorAll("pre:not(.mermaid)").forEach((pre) => {
      const button = document.createElement("button")
      button.textContent = "Copy"
      button.className = "absolute top-2 right-2 rounded-md bg-white/10 px-2 py-0.5 text-xs text-white"
      const code = pre.textContent ?? ""
      button.onclick = () => navigator.clipboard?.writeText(code).then(() => (button.textContent = "Copied"))
      pre.append(button)
    })
    const diagrams = [...el.querySelectorAll<HTMLElement>("pre.mermaid")]
    if (diagrams.length)
      import("mermaid").then(({ default: mermaid }) => {
        mermaid.initialize({ startOnLoad: false, theme: dark ? "dark" : "default" })
        mermaid.run({ nodes: diagrams }).catch(console.error)
      })
  }, [id, dark])

  useEffect(() => {
    ref.current!.querySelectorAll<HTMLInputElement>("input[data-tick]").forEach((b) => (b.checked = !!ticks[b.dataset.tick!]))
  }, [ticks, id, dark])

  useEffect(() => {
    const target = anchor && document.getElementById(`${id}--${anchor}`)
    if (target) target.scrollIntoView()
    else window.scrollTo(0, 0)
  }, [id, anchor])

  const n = pages.findIndex((p) => p.id === id)
  return (
    <>
      <div ref={ref} className="doc" onChange={(e) => {
        const box = e.target as HTMLInputElement
        if (box.dataset.tick) setTick(box.dataset.tick, box.checked)
      }} />
      <nav className="mt-10 flex justify-between gap-3 text-sm">
        {[pages[n - 1], pages[n + 1]].map((p, i) =>
          p ? <a key={p.id} href={`#${p.id}`} className="max-w-[48%] rounded-xl border border-border px-4 py-3">{i ? "Next: " : "Previous: "}{p.label}</a> : <span key={i} />,
        )}
      </nav>
    </>
  )
}
