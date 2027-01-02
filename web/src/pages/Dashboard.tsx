import { ArrowRight, CalendarDays, ChartNoAxesColumn, Clock, Flame, Gauge, Grid3x3, Pause, Play, Square } from "lucide-react"
import { useEffect, useState } from "react"
import { Card } from "@/components/Card"
import { BorderBeam } from "@/components/ui/border-beam"
import { DotPattern } from "@/components/ui/dot-pattern"
import { steps } from "@/content"
import { DAY, day, focusStep, lessons, short, summary, today } from "@/plan"
import { addFocus, setTick, useStore, useTicks } from "@/store"
import { cn } from "@/lib/utils"

const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
const dateKey = (d: Date | number) => new Date(d).toDateString()
const addDays = (d: Date, n: number) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n)
const hm = (m: number) => `${Math.floor(m / 60)}h ${Math.round(m % 60)}m`

function useFocusMinutes() {
  const { rows } = useStore()
  const byDay = new Map<string, number>()
  for (const [k, r] of Object.entries(rows))
    if (k.startsWith("focus:")) {
      const s = r.v as { at: number; minutes: number }
      byDay.set(dateKey(s.at), (byDay.get(dateKey(s.at)) ?? 0) + s.minutes)
    }
  return (d: Date) => byDay.get(dateKey(d)) ?? 0
}

const TIMER = "playbook-timer"
function Timer() {
  // Stored as a start time, so it keeps counting if you leave the page.
  const [timer, setTimer] = useState<{ since: number | null; held: number }>(() => {
    try {
      return JSON.parse(localStorage.getItem(TIMER)!) ?? { since: null, held: 0 }
    } catch {
      return { since: null, held: 0 }
    }
  })
  const [, tick] = useState(0)
  const save = (t: typeof timer) => {
    setTimer(t)
    try {
      localStorage.setItem(TIMER, JSON.stringify(t))
    } catch {
      /* ignore */
    }
  }
  useEffect(() => {
    if (!timer.since) return
    const id = setInterval(() => tick((n) => n + 1), 1000)
    return () => clearInterval(id)
  }, [timer.since])
  const ms = timer.held + (timer.since ? Date.now() - timer.since : 0)
  const clock = [ms / 36e5, (ms / 6e4) % 60, (ms / 1000) % 60].map((n) => String(Math.floor(n)).padStart(2, "0")).join(":")
  const button = "inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold"
  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="mr-1 font-mono text-lg tabular-nums">{clock}</span>
      <button className={cn(button, "bg-white text-black")} onClick={() => save(timer.since ? { since: null, held: ms } : { since: Date.now(), held: timer.held })}>
        {timer.since ? <Pause size={14} /> : <Play size={14} />} {timer.since ? "Pause" : ms ? "Resume" : "Start focus"}
      </button>
      {ms > 0 && (
        <button className={cn(button, "bg-white/15 text-white")} onClick={() => { if (ms >= 6e4) addFocus(Math.round(ms / 6e4)); save({ since: null, held: 0 }) }}>
          <Square size={13} /> {ms >= 6e4 ? "Save session" : "Discard"}
        </button>
      )}
    </div>
  )
}

function Ring({ value, label, color }: { value: number; label: string; color: string }) {
  return (
    <div className="relative grid aspect-square place-items-center text-center">
      <svg viewBox="0 0 36 36" className="absolute inset-0 -rotate-90">
        <circle cx="18" cy="18" r="16" fill="none" stroke="var(--line)" strokeWidth="2.4" />
        <circle cx="18" cy="18" r="16" fill="none" stroke={color} strokeWidth="2.4" strokeLinecap="round" pathLength="100" strokeDasharray={`${value} 100`} />
      </svg>
      <p className="text-xl font-semibold leading-tight">{value}%<span className="block text-[10px] font-normal text-muted">{label}</span></p>
    </div>
  )
}

export function Dashboard() {
  const ticks = useTicks()
  const minutes = useFocusMinutes()
  const now = today()
  const monday = addDays(now, -((now.getDay() + 6) % 7))
  const week = WEEKDAYS.map((_, i) => minutes(addDays(monday, i)))
  const total = week.reduce((a, b) => a + b, 0)
  const max = Math.max(90, ...week)
  const points = week.map((m, i) => `${(i * 100) / 6},${38 - (m / max) * 34}`).join(" ")

  let streak = 0
  for (let i = minutes(now) ? 0 : 1; minutes(addDays(now, -i)); i++) streak++

  const step = focusStep(ticks)
  const info = summary(step, ticks)
  const next = lessons(step).find((l) => !ticks[l.key])
  const core = steps.map((s) => summary(s, ticks))
  const all = core.reduce((a, c) => a + c.total, 0)
  const done = core.reduce((a, c) => a + c.done, 0)
  const exams = steps.filter((s) => s.exam)
  const passed = Math.round((exams.filter((s) => ticks[`exam-passed:${s.id}`]).length * 100) / exams.length)
  const greeting = new Date().getHours() < 12 ? "Good morning" : new Date().getHours() < 17 ? "Good afternoon" : "Good evening"

  return (
    <div className="grid gap-4 lg:grid-cols-12">
      <header className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#140a07] via-[#6b1d05] to-[#ff6a1a] p-6 text-white sm:p-8 lg:col-span-8">
        <DotPattern className="fill-white/20 [mask-image:radial-gradient(360px_circle_at_85%_30%,white,transparent)]" />
        <div className="relative space-y-4">
          <p className="text-xs uppercase tracking-widest text-white/70">{greeting}</p>
          <h1 className="text-3xl font-bold leading-tight sm:text-4xl">Make today count</h1>
          <p className="max-w-md text-sm text-white/80">
            Now: <b>{step.title}</b>, {info.status.toLowerCase()}.{next && <> Next up: {next.text.slice(0, 90)}</>}
          </p>
          <div className="flex flex-wrap gap-3">
            <a href={`#study--${step.id}`} className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-black">Keep learning <ArrowRight size={15} /></a>
          </div>
          <Timer />
        </div>
        <BorderBeam size={140} duration={10} borderWidth={2} colorFrom="#ffb27a" colorTo="#ff6a1a" />
      </header>

      <section className="rounded-3xl bg-[#121212] p-5 text-white lg:col-span-4">
        <h2 className="mb-3 flex items-center gap-2 text-sm font-semibold"><CalendarDays size={16} /> {now.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" })}</h2>
        <ul className="space-y-2">
          {exams.map((s, i) => (
            <li key={s.id} className={cn("flex items-center gap-3 rounded-2xl px-3 py-2", i === 0 ? "bg-accent" : "bg-white/10")}>
              <a href={`#learning-path--${s.id}`} className="min-w-0 flex-1">
                <span className="block truncate text-sm font-semibold">{s.exam}</span>
                <span className="text-xs text-white/70">by {short(s.end)} · {Math.max(0, Math.ceil((+day(s.end) - +now) / DAY))} days</span>
              </a>
              <ExamPassed id={s.id} />
            </li>
          ))}
        </ul>
      </section>

      <Card icon={Clock} title="Focus time" sub="Sessions you saved this week" className="lg:col-span-4">
        <p className="text-3xl font-semibold">{hm(total)}</p>
        <svg viewBox="0 0 100 40" preserveAspectRatio="none" className="mt-3 h-24 w-full">
          <polygon points={`0,40 ${points} 100,40`} className="fill-accent/15" />
          <polyline points={points} fill="none" stroke="var(--acc)" strokeWidth="2" vectorEffect="non-scaling-stroke" />
        </svg>
      </Card>

      <Card icon={ChartNoAxesColumn} title="Study rhythm" sub="Minutes per day, goal 6 to 7 hours a week" className="lg:col-span-8">
        <div className="flex h-36 items-end gap-3">
          {week.map((m, i) => (
            <div key={i} className="flex h-full flex-1 flex-col items-center justify-end gap-1 text-[11px] text-muted">
              {m > 0 && <span>{m}</span>}
              <div className={cn("w-full max-w-10 rounded-lg", m ? "bg-gradient-to-t from-accent/30 to-accent" : "bg-border")} style={{ height: `${Math.max(4, (m / max) * 100)}%` }} />
              {WEEKDAYS[i]}
            </div>
          ))}
        </div>
      </Card>

      <Card icon={Grid3x3} title="Focus map" sub="Last 20 weeks" className="lg:col-span-8">
        <div className="grid grid-flow-col grid-rows-7 gap-1 overflow-x-auto">
          {Array.from({ length: 140 }, (_, i) => {
            const d = addDays(monday, i - 133)
            const m = minutes(d)
            return <span key={i} title={`${d.toDateString()}: ${m} min`} className={cn("size-3 rounded-full", d > now ? "bg-transparent" : !m ? "bg-border" : m < 30 ? "bg-accent/35" : m < 75 ? "bg-accent/65" : "bg-accent")} />
          })}
        </div>
      </Card>

      <Card icon={Gauge} title="Performance" sub="Your progress" className="lg:col-span-4">
        <div className="grid grid-cols-3 gap-3">
          <Ring value={info.percent} label="This step" color="#22a06b" />
          <Ring value={all ? Math.round((done * 100) / all) : 0} label="Whole plan" color="var(--acc)" />
          <Ring value={passed} label="Exams" color="#6b7280" />
        </div>
      </Card>

      <Card className="lg:col-span-12">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="font-semibold">{streak ? `You are on a ${streak}-day study streak` : "Save a focus session to start a streak"}</p>
            <p className="text-xs text-muted">A little most days beats one long night.</p>
          </div>
          <ol className="flex gap-2">
            {week.map((m, i) => (
              <li key={i} className="text-center text-[11px] text-muted">
                <span className={cn("grid size-9 place-items-center rounded-full", m ? "bg-accent/15 text-accent" : "bg-border")}><Flame size={16} /></span>
                {WEEKDAYS[i]}
              </li>
            ))}
          </ol>
          <a href={`#study--${step.id}`} className="rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-on-ink">Keep learning →</a>
        </div>
      </Card>
    </div>
  )
}

function ExamPassed({ id }: { id: string }) {
  const ticks = useTicks()
  const key = `exam-passed:${id}`
  return (
    <label className="flex shrink-0 items-center text-[11px] text-white/80">
      <input type="checkbox" className="mr-1 size-4 accent-emerald-500" checked={!!ticks[key]} onChange={(e) => setTick(key, e.target.checked)} /> Passed
    </label>
  )
}
