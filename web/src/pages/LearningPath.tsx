import { useEffect, useState } from "react"
import { AnimatedCircularProgressBar } from "@/components/ui/animated-circular-progress-bar"
import { BorderBeam } from "@/components/ui/border-beam"
import { DotPattern } from "@/components/ui/dot-pattern"
import { Road } from "@/components/Road"
import { breaks, referenceHtml, steps, type Step } from "@/content"
import { setTick, useTicks } from "@/store"
import { cn } from "@/lib/utils"
import { withPreviews } from "@/lib/youtube"

const day = (s: string) => new Date(s + "T00:00:00")
const short = (s: string) => day(s).toLocaleDateString("en-GB", { day: "numeric", month: "short" })
const DAY = 864e5

const coreKeys = (s: Step) =>
  s.tabs
    .flatMap((t) => t.groups.flatMap((g) => g.items.map((i) => i.key)))
    .filter((k) => /^[st]/.test(k) && !/^t(google-cloud|openshift):/.test(k))

function summary(s: Step, ticks: Record<string, boolean>, today: Date) {
  const keys = coreKeys(s)
  const done = keys.filter((k) => ticks[k]).length
  const percent = keys.length ? Math.round((done * 100) / keys.length) : 0
  const status =
    percent === 100 ? "Done" : today > day(s.end) ? "Overdue" : today >= day(s.start) ? `${Math.round((+day(s.end) - +today) / DAY)} days left` : "Upcoming"
  return { done, total: keys.length, percent, status }
}

export function LearningPath({ anchor }: { anchor: string }) {
  const ticks = useTicks()
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const info = steps.map((s) => summary(s, ticks, today))
  const focus =
    steps.find((s, i) => info[i].percent < 100 && day(s.end) >= today) ?? steps.find((_, i) => info[i].percent < 100) ?? steps[steps.length - 1]
  const [openId, setOpenId] = useState(() => steps.find((s) => s.id === anchor)?.id ?? focus.id)

  useEffect(() => {
    if (steps.some((s) => s.id === anchor)) setOpenId(anchor)
    const target = anchor === "reference" ? "reference" : steps.some((s) => s.id === anchor) ? "step-panel" : ""
    if (target) requestAnimationFrame(() => document.getElementById(target)?.scrollIntoView({ behavior: "smooth" }))
  }, [anchor])

  const all = info.reduce((n, i) => n + i.total, 0)
  const done = info.reduce((n, i) => n + i.done, 0)
  const nextExam = steps.find((s) => s.exam && day(s.end) >= today)
  const open = steps.find((s) => s.id === openId)!

  return (
    <div className="space-y-8">
      <header className="relative overflow-hidden rounded-3xl border border-border p-6 sm:p-8">
        <DotPattern className="[mask-image:radial-gradient(500px_circle_at_top_right,white,transparent)]" />
        <div className="relative flex flex-wrap items-center justify-between gap-6">
          <div className="max-w-md">
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Your 2027 learning path</h1>
            <p className="mt-2 text-muted">Terraform only until 16 January, then the A to Z plan. <a className="underline" href="#certifications">Exam content and prices</a></p>
            <p className="mt-4 text-sm">
              Focus now: <b>Step {focus.number}, {focus.title}</b>
              <br />
              Deadline: <b>{short(focus.end)} 2027</b>
            </p>
          </div>
          <div className="text-center">
            <AnimatedCircularProgressBar value={all ? Math.round((done * 100) / all) : 0} gaugePrimaryColor="var(--acc)" gaugeSecondaryColor="var(--line)" className="size-32" />
            <p className="mt-1 text-xs text-muted">% of core items done</p>
          </div>
        </div>
      </header>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {steps.filter((s) => s.exam).map((s) => (
          <a key={s.id} href={`#learning-path--${s.id}`} className="relative overflow-hidden rounded-2xl border border-border p-4">
            <p className="text-sm font-semibold">{s.exam.replace(" exam", "")}</p>
            <p className="text-2xl font-bold text-accent">{s.number === 1 ? short(s.end) : day(s.end).toLocaleDateString("en-GB", { month: "short" })}</p>
            <p className="text-xs text-muted">{Math.max(0, Math.ceil((+day(s.end) - +today) / DAY))} days to go</p>
            {s === nextExam && <BorderBeam size={70} borderWidth={2} />}
          </a>
        ))}
      </div>

      <Road
        selected={openId}
        onSelect={setOpenId}
        stops={steps.map((s, i) => ({ id: s.id, number: s.number, title: s.title, dates: `${short(s.start)} – ${short(s.end)}`, exam: s.exam, status: info[i].status, percent: info[i].percent }))}
      />
      <p className="text-center text-xs text-muted">{breaks.map((b) => b.label).join(" · ")}</p>

      <StepPanel key={open.id} step={open} ticks={ticks} />

      <section id="reference" className="rich">
        <h2 className="mb-2 text-xl font-semibold">Reference and trackers</h2>
        <div dangerouslySetInnerHTML={{ __html: referenceHtml }} />
      </section>
    </div>
  )
}

function StepPanel({ step, ticks }: { step: Step; ticks: Record<string, boolean> }) {
  const [tab, setTab] = useState(0)
  const current = step.tabs[tab]
  const next = steps[step.number]
  return (
    <section id="step-panel" className="scroll-mt-20 rounded-3xl border border-border bg-card p-4 sm:p-6">
      <h2 className="text-2xl font-bold">Step {step.number}: {step.title}</h2>
      <p className="mt-1 text-sm text-muted">{short(step.start)} – deadline {short(step.end)} 2027{step.exam && ` · ${step.exam}`}</p>
      <p className="rich mt-3"><b>Done when:</b> <span dangerouslySetInnerHTML={{ __html: step.doneWhen }} /></p>

      <div role="tablist" className="mt-5 flex gap-2 overflow-x-auto pb-1">
        {step.tabs.map((t, i) => (
          <button key={t.title} role="tab" aria-selected={i === tab} onClick={() => setTab(i)}
            className={cn("shrink-0 rounded-full border border-border px-4 py-1.5 text-sm", i === tab && "border-accent bg-accent text-white")}>
            {t.title}
          </button>
        ))}
      </div>

      <div className="rich mt-4">
        {current.html && <div dangerouslySetInnerHTML={{ __html: withPreviews(current.html) }} />}
        {current.groups.map((g) => (
          <div key={g.title} className="mb-5">
            {g.title && (
              <h3 className="mb-2 font-semibold">{g.title} <span className="text-sm font-normal text-muted">{g.items.filter((i) => ticks[i.key]).length}/{g.items.length}</span></h3>
            )}
            <ul className="grid gap-2 lg:grid-cols-2">
              {g.items.map((item) => (
                <li key={item.key} className={cn("flex gap-2 rounded-xl border border-border p-3 text-sm", ticks[item.key] && "opacity-50")}>
                  <input type="checkbox" className="check mt-1 shrink-0" aria-label="Done" checked={!!ticks[item.key]} onChange={(e) => setTick(item.key, e.target.checked)} />
                  <div className="min-w-0 break-words" dangerouslySetInnerHTML={{ __html: withPreviews(item.html) }} />
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {step.interview && <p className="rich mt-4 text-sm"><b>Interview practice:</b> <span dangerouslySetInnerHTML={{ __html: step.interview }} /></p>}
      <a className="mt-4 mr-3 inline-block rounded-full bg-ink px-5 py-2 text-sm font-semibold text-on-ink" href={`#study--${step.id}`}>▶ Study this step</a>
      {next && <a className="mt-4 inline-block rounded-full bg-accent px-5 py-2 text-sm font-semibold text-white" href={`#learning-path--${next.id}`}>Next: Step {next.number} →</a>}
    </section>
  )
}
