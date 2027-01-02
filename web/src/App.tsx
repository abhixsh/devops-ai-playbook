import { Award, BookOpen, FileText, GraduationCap, LayoutDashboard, Map, Menu, Moon, PlayCircle, Search, Sun, X, Zap } from "lucide-react"
import { useEffect, useRef, useState } from "react"
import { articleHtml, navGroups, searchIndex, steps } from "@/content"
import { Dashboard } from "@/pages/Dashboard"
import { Doc } from "@/pages/Doc"
import { LearningPath } from "@/pages/LearningPath"
import { Study } from "@/pages/Study"
import { focusStep, day, DAY, today } from "@/plan"
import { signIn, signOut, supabase, useStore, useTicks } from "@/store"
import { cn } from "@/lib/utils"

// Same "#page--section" links as index.html, which also work on GitHub Pages.
function useRoute() {
  const [hash, setHash] = useState(location.hash)
  useEffect(() => {
    const onChange = () => setHash(location.hash)
    addEventListener("hashchange", onChange)
    return () => removeEventListener("hashchange", onChange)
  }, [])
  const [page, ...rest] = hash.slice(1).split("--")
  return { page: page === "study" || articleHtml(page) ? page : "home", anchor: rest.join("--") }
}

const MAIN = [
  { id: "home", label: "Dashboard", icon: LayoutDashboard },
  { id: "study", label: "Study", icon: PlayCircle },
  { id: "learning-path", label: "Learning path", icon: Map },
  { id: "certifications", label: "Certifications", icon: Award },
  { id: "progress", label: "Progress", icon: GraduationCap },
]

export default function App() {
  const { page, anchor } = useRoute()
  const [menu, setMenu] = useState(false)
  const [query, setQuery] = useState("")
  const search = useRef<HTMLInputElement>(null)
  const [dark, setDark] = useState(() => matchMedia("(prefers-color-scheme: dark)").matches)
  const ticks = useTicks()

  useEffect(() => void document.documentElement.classList.toggle("dark", dark), [dark])
  useEffect(() => (setMenu(false), setQuery("")), [page, anchor])
  useEffect(() => { if (page === "study" || page === "home") window.scrollTo(0, 0) }, [page, anchor])
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") (e.preventDefault(), search.current?.focus())
      if (e.key === "Escape") setQuery("")
    }
    addEventListener("keydown", onKey)
    return () => removeEventListener("keydown", onKey)
  }, [])

  const q = query.trim().toLowerCase()
  const results = q.length > 1 ? searchIndex.filter((p) => (p.label + p.body).toLowerCase().includes(q)).slice(0, 12) : null
  const step = focusStep(ticks)
  const left = Math.max(0, Math.ceil((+day(step.end) - +today()) / DAY))
  const item = (id: string) => cn("flex items-center gap-3 rounded-2xl px-3 py-2.5 text-muted hover:bg-border/60", id === page && "bg-ink! font-semibold text-on-ink")

  return (
    <div className="lg:grid lg:grid-cols-[16rem_minmax(0,1fr)]">
      {menu && <button aria-label="Close menu" className="fixed inset-0 z-40 bg-black/40 lg:hidden" onClick={() => setMenu(false)} />}
      <aside className={cn("fixed inset-y-0 left-0 z-50 flex w-64 -translate-x-full flex-col gap-1 overflow-y-auto bg-background p-4 text-sm transition-transform lg:sticky lg:top-0 lg:h-screen lg:translate-x-0", menu ? "translate-x-0 shadow-2xl" : "max-lg:invisible")}>
        <div className="mb-4 flex items-center justify-between">
          <a href="#home" className="flex items-center gap-2 text-base font-bold"><span className="grid size-9 place-items-center rounded-xl bg-accent text-white"><Zap size={18} /></span> Playbook</a>
          <button className="lg:hidden" onClick={() => setMenu(false)} aria-label="Close menu"><X size={18} /></button>
        </div>
        {MAIN.map((m) => (
          <a key={m.id} href={`#${m.id}`} className={item(m.id)} aria-current={m.id === page ? "page" : undefined}><m.icon size={17} /> {m.label}</a>
        ))}
        {navGroups.filter((g) => g.title).map((g) => (
          <details key={g.title} open={g.links.some((l) => l.id === page) || undefined}>
            <summary className="flex cursor-pointer items-center gap-3 rounded-2xl px-3 py-2.5 text-muted hover:bg-border/60">
              {g.title === "Roadmap" ? <BookOpen size={17} /> : <FileText size={17} />} {g.title}
            </summary>
            <div className="ml-4 border-l border-border pl-2">{g.links.map((l) => <a key={l.id} href={`#${l.id}`} className={item(l.id)}>{l.label}</a>)}</div>
          </details>
        ))}
        <div className="mt-auto rounded-3xl bg-gradient-to-br from-[#140a07] to-[#d9480f] p-4 text-white">
          <p className="text-lg font-bold leading-tight">{left} days left.<br /><span className="text-orange-300">Step {step.number} of {steps.length}</span></p>
          <p className="mt-1 mb-3 text-xs text-white/75">{step.title}</p>
          <a href={`#study--${step.id}`} className="inline-block rounded-full bg-white px-4 py-1.5 text-xs font-semibold text-black">Study now →</a>
        </div>
      </aside>

      <div className="min-w-0">
        <div className="sticky top-0 z-30 flex items-center gap-2 bg-background/85 px-4 py-3 backdrop-blur sm:px-6">
          <button className="grid size-10 place-items-center rounded-full border border-border bg-card lg:hidden" onClick={() => setMenu(true)} aria-label="Menu"><Menu size={18} /></button>
          <div className="relative min-w-0 flex-1 sm:max-w-md">
            <Search size={16} className="absolute top-3 left-4 text-muted" />
            <input ref={search} type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search anything…  Ctrl K" aria-label="Search all pages"
              className="w-full rounded-full border border-border bg-card py-2 pr-4 pl-10 text-sm" />
            {results && (
              <div className="absolute inset-x-0 top-12 max-h-96 overflow-y-auto rounded-2xl border border-border bg-card p-2 text-sm shadow-xl">
                {results.length ? results.map((r) => <a key={r.id} href={`#${r.id}`} onClick={() => setQuery("")} className="block rounded-xl px-3 py-2 hover:bg-border/60">{r.label}</a>) : <p className="p-3 text-muted">No matches</p>}
              </div>
            )}
          </div>
          <div className="ml-auto flex items-center gap-2">
            <Account />
            <button className="grid size-10 place-items-center rounded-full border border-border bg-card" onClick={() => setDark(!dark)} aria-label={dark ? "Light mode" : "Dark mode"}>{dark ? <Sun size={17} /> : <Moon size={17} />}</button>
          </div>
        </div>
        <main className="mx-auto w-full max-w-7xl min-w-0 px-4 pb-10 sm:px-6">
          {page === "home" ? <Dashboard /> : page === "study" ? <Study anchor={anchor} /> : page === "learning-path" ? <LearningPath anchor={anchor} /> : (
            <div className="rounded-3xl border border-border bg-card p-5 sm:p-8"><Doc id={page} anchor={anchor} dark={dark} /></div>
          )}
        </main>
      </div>
    </div>
  )
}

function Account() {
  const { user, status } = useStore()
  const [open, setOpen] = useState(false)
  const [email, setEmail] = useState("")
  const [message, setMessage] = useState("")
  return (
    <div className="relative text-sm">
      <button onClick={() => setOpen(!open)} className="flex h-10 items-center gap-2 rounded-full border border-border bg-card px-3">
        <span className={cn("size-2 rounded-full", status === "Synced" ? "bg-emerald-500" : user ? "bg-amber-500" : "bg-slate-400")} />
        <span className="max-w-32 truncate">{user ?? (supabase ? "Sign in" : "Saved here")}</span>
      </button>
      {open && (
        <div className="absolute top-12 right-0 w-72 rounded-2xl border border-border bg-card p-4 shadow-xl">
          {!supabase ? (
            <p>Progress is saved in this browser only. Add your Supabase keys to sync across devices (see <code>web/README.md</code>).</p>
          ) : user ? (
            <>
              <p className="mb-3">{status}</p>
              <button onClick={signOut} className="rounded-full border border-border px-4 py-1.5">Sign out</button>
            </>
          ) : (
            <form onSubmit={async (e) => { e.preventDefault(); setMessage("Sending…"); setMessage(await signIn(email)) }} className="space-y-2">
              <label className="block">Email a sign-in link
                <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="mt-1 w-full rounded-xl border border-border bg-background px-3 py-2" />
              </label>
              <button className="w-full rounded-full bg-ink py-2 font-semibold text-on-ink">Send link</button>
              <p className="text-xs text-muted">{message}</p>
            </form>
          )}
        </div>
      )}
    </div>
  )
}
