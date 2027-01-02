import { Check, ExternalLink, FlaskConical, NotebookPen, PlayCircle, Wrench } from "lucide-react"
import { useEffect, useState } from "react"
import { Card } from "@/components/Card"
import { steps } from "@/content"
import { focusStep, lessons, relatedVideos } from "@/plan"
import { setNote, setTick, useStore, useTicks } from "@/store"
import { cn } from "@/lib/utils"

const thumb = (v: string) => `https://i.ytimg.com/vi/${v}/mqdefault.jpg`

export function Study({ anchor }: { anchor: string }) {
  const ticks = useTicks()
  const { rows } = useStore()
  const [stepId, lessonNo] = anchor.split("--")
  const step = steps.find((s) => s.id === stepId) ?? focusStep(ticks)
  const list = lessons(step)
  const firstOpen = Math.max(0, list.findIndex((l) => !ticks[l.key]))
  const index = lessonNo === undefined ? firstOpen : Math.min(Number(lessonNo) || 0, list.length - 1)
  const lesson = list[index]
  const [tab, setTab] = useState("Overview")
  const [playing, setPlaying] = useState("")
  useEffect(() => setPlaying(""), [lesson?.key])

  if (!lesson) return <p>No lessons in this step yet. <a href="#learning-path">Back to the learning path</a></p>

  const done = list.filter((l) => ticks[l.key]).length
  const percent = Math.round((done * 100) / list.length)
  const noteKey = `note:${lesson.key}`
  const note = (rows[noteKey]?.v as string) ?? ""
  const video = playing || lesson.video
  const tasks = [
    { id: "study", icon: PlayCircle, title: lesson.video ? "Watch the video" : "Read the material", sub: "Understand the idea" },
    { id: "practise", icon: Wrench, title: "Practise it", sub: "Run it yourself once" },
    { id: "review", icon: NotebookPen, title: "Write a note", sub: "In your own words" },
  ]

  return (
    <div className="space-y-4">
      <div className="flex gap-2 overflow-x-auto pb-1">
        {steps.map((s) => (
          <a key={s.id} href={`#study--${s.id}`} className={cn("shrink-0 rounded-full border border-border bg-card px-4 py-1.5 text-sm", s.id === step.id && "border-ink bg-ink! text-on-ink")}>
            {s.number}. {s.title}
          </a>
        ))}
      </div>

      <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_20rem]">
        <div className="min-w-0 space-y-4">
          <div className="relative aspect-video overflow-hidden rounded-3xl bg-[#121212] text-white">
            {video && playing ? (
              <iframe className="size-full" src={`https://www.youtube-nocookie.com/embed/${video}?autoplay=1`} title={lesson.text} allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowFullScreen />
            ) : video ? (
              <button className="group size-full" onClick={() => setPlaying(video)} aria-label="Play video">
                <img src={thumb(video)} alt="" className="size-full object-cover opacity-90" />
                <span className="absolute top-1/2 left-1/2 grid size-16 -translate-1/2 place-items-center rounded-full bg-accent transition group-hover:scale-110">▶</span>
              </button>
            ) : (
              <div className="grid size-full place-content-center justify-items-center gap-4 bg-gradient-to-br from-[#140a07] to-[#a83408] p-6 text-center">
                <p className="max-w-md text-lg font-semibold">{lesson.text.length > 120 ? lesson.text.slice(0, 120).replace(/\s+\S*$/, "") + "…" : lesson.text}</p>
                {lesson.link && <a href={lesson.link} target="_blank" rel="noopener" className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-black">Open the official docs <ExternalLink size={14} /></a>}
              </div>
            )}
          </div>

          <Card>
            <p className="text-xs text-muted">Step {step.number} · {step.title}{lesson.group && ` · ${lesson.group}`}</p>
            <div className="mt-3 flex gap-2">
              {["Overview", "Notes"].map((t) => (
                <button key={t} onClick={() => setTab(t)} aria-pressed={tab === t} className={cn("rounded-full border border-border px-4 py-1.5 text-sm", tab === t && "border-accent bg-accent text-white")}>
                  {t}
                </button>
              ))}
            </div>
            {tab === "Overview" ? (
              <div className="rich mt-4" dangerouslySetInnerHTML={{ __html: lesson.html }} />
            ) : (
              <textarea value={note} onChange={(e) => setNote(lesson.key, e.target.value)} placeholder="What did you learn? What is still unclear?" aria-label="Lesson notes"
                className="mt-4 h-40 w-full rounded-2xl border border-border bg-background p-3 text-sm" />
            )}
          </Card>
        </div>

        <aside className="min-w-0 space-y-4">
          <Card>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[11px] uppercase text-muted">Step progress</p>
                <p className="text-sm font-semibold">{done} of {list.length} lessons done</p>
              </div>
              <span className="grid size-12 place-items-center rounded-full text-xs font-bold" style={{ background: `conic-gradient(var(--acc) ${percent}%, var(--line) 0)` }}>
                <span className="grid size-9 place-items-center rounded-full bg-card">{percent}</span>
              </span>
            </div>
          </Card>

          <Card title="Lesson tasks">
            <ul className="space-y-3">
              {tasks.map((t) => {
                const key = `task-${t.id}:${lesson.key}`
                const on = !!ticks[key]
                return (
                  <li key={t.id}>
                    <button className="flex w-full items-center gap-3 text-left" aria-pressed={on} onClick={() => setTick(key, !on)}>
                      <span className={cn("grid size-9 place-items-center rounded-full border border-border", on && "border-accent bg-accent text-white")}>{on ? <Check size={16} /> : <t.icon size={16} />}</span>
                      <span><span className="block text-sm font-medium">{t.title}</span><span className="text-xs text-muted">{t.sub}</span></span>
                    </button>
                  </li>
                )
              })}
            </ul>
            <button onClick={() => setTick(lesson.key, !ticks[lesson.key])} className={cn("mt-4 w-full rounded-full py-2.5 text-sm font-semibold", ticks[lesson.key] ? "bg-emerald-600 text-white" : "bg-ink text-on-ink")}>
              {ticks[lesson.key] ? "✓ Lesson done" : "Mark lesson done"}
            </button>
          </Card>

          <Card icon={FlaskConical} title="All lessons" sub={`${list.length} in this step`}>
            <ol className="max-h-80 space-y-1 overflow-y-auto">
              {list.map((l, i) => (
                <li key={l.key}>
                  <a href={`#study--${step.id}--${i}`} className={cn("flex gap-2 rounded-xl px-2 py-1.5 text-xs", i === index && "bg-accent/12 font-semibold text-accent")}>
                    <span>{ticks[l.key] ? "✓" : "○"}</span><span className="line-clamp-2">{l.text}</span>
                  </a>
                </li>
              ))}
            </ol>
          </Card>

          {relatedVideos(step).length > 0 && (
            <Card title="Related videos">
              <ul className="space-y-3">
                {relatedVideos(step).map((v) => (
                  <li key={v.video}>
                    <button className="flex gap-3 text-left" onClick={() => setPlaying(v.video!)}>
                      <img src={thumb(v.video!)} alt="" loading="lazy" className="h-14 w-24 shrink-0 rounded-xl object-cover" />
                      <span className="line-clamp-3 text-xs">{v.text}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </Card>
          )}
        </aside>
      </div>
    </div>
  )
}
