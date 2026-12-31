import { BlurFade } from "@/components/ui/blur-fade"
import { BorderBeam } from "@/components/ui/border-beam"
import { DotPattern } from "@/components/ui/dot-pattern"
import { MagicCard } from "@/components/ui/magic-card"
import { NumberTicker } from "@/components/ui/number-ticker"
import { articleHtml, pages, steps } from "@/content"

const home = new DOMParser().parseFromString(articleHtml("home")!, "text/html")
const layers = [...home.querySelectorAll("a.layer")].reverse().map((a) => ({
  href: a.getAttribute("href")!,
  number: a.querySelector("i")!.textContent,
  title: a.textContent!.replace(/^\d+/, ""),
}))
home.querySelector("h1")?.remove()
home.querySelector(".lead")?.remove()
home.querySelector(".stack")?.remove()

const stats = [
  { label: "Plan steps", value: steps.length },
  { label: "Exams", value: steps.filter((s) => s.exam).length },
  { label: "Checklist items", value: steps.flatMap((s) => s.tabs.flatMap((t) => t.groups.flatMap((g) => g.items))).length },
  { label: "Pages", value: pages.length },
]

export function Home() {
  return (
    <div className="space-y-10">
      <header className="relative overflow-hidden rounded-3xl border border-border px-6 py-14 text-center">
        <DotPattern className="[mask-image:radial-gradient(420px_circle_at_center,white,transparent)]" />
        <div className="relative">
          <h1 className="mx-auto max-w-2xl text-4xl font-extrabold tracking-tight sm:text-5xl">DevOps and AI Infrastructure Playbook</h1>
          <p className="mx-auto mt-4 max-w-xl text-muted">Nine layers, from how a process runs to how a GPU cluster serves a model.</p>
          <a href="#learning-path" className="mt-7 inline-block rounded-full bg-accent px-6 py-3 font-semibold text-white">Start the learning path →</a>
        </div>
        <BorderBeam size={120} duration={9} borderWidth={2} />
      </header>

      <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="rounded-2xl border border-border p-4 text-center">
            <dd className="text-3xl font-bold"><NumberTicker value={s.value} className="text-foreground dark:text-foreground" /></dd>
            <dt className="text-xs text-muted">{s.label}</dt>
          </div>
        ))}
      </dl>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {layers.map((l, i) => (
          <BlurFade key={l.href} delay={i * 0.05} inView>
            <a href={l.href}>
              <MagicCard className="h-full rounded-2xl" gradientColor="var(--line)">
                <div className="p-5">
                  <p className="text-sm font-bold text-accent">Layer {l.number}</p>
                  <p className="mt-1 font-semibold">{l.title}</p>
                </div>
              </MagicCard>
            </a>
          </BlurFade>
        ))}
      </div>

      <div className="doc" dangerouslySetInnerHTML={{ __html: home.body.innerHTML }} />
    </div>
  )
}
