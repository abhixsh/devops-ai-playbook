import { useEffect, useState } from "react"
import { articleHtml, navGroups, searchIndex } from "@/content"
import { Doc } from "@/pages/Doc"
import { Home } from "@/pages/Home"
import { LearningPath } from "@/pages/LearningPath"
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
  return { page: articleHtml(page) ? page : "home", anchor: rest.join("--") }
}

export default function App() {
  const { page, anchor } = useRoute()
  const [menu, setMenu] = useState(false)
  const [query, setQuery] = useState("")
  const [dark, setDark] = useState(() => matchMedia("(prefers-color-scheme: dark)").matches)

  useEffect(() => void document.documentElement.classList.toggle("dark", dark), [dark])
  useEffect(() => (setMenu(false), setQuery("")), [page])

  const q = query.trim().toLowerCase()
  const results = q.length > 1 ? searchIndex.filter((p) => (p.label + p.body).toLowerCase().includes(q)) : null
  const link = (id: string, label: string) => (
    <a key={id} href={`#${id}`} onClick={() => setMenu(false)} aria-current={id === page ? "page" : undefined}
      className={cn("block rounded-lg px-3 py-1.5 text-muted hover:bg-border/60", id === page && "bg-accent! font-semibold text-white")}>
      {label}
    </a>
  )

  return (
    <div className="lg:grid lg:grid-cols-[18rem_minmax(0,1fr)]">
      <div className="sticky top-0 z-50 flex items-center justify-between border-b border-border bg-background/90 px-4 py-3 backdrop-blur lg:hidden">
        <button onClick={() => setMenu(!menu)} className="rounded-lg border border-border px-3 py-1 text-sm">{menu ? "Close" : "Menu"}</button>
        <a href="#learning-path" className="text-sm font-semibold">Learning path</a>
      </div>
      <aside className={cn("border-r border-border p-4 text-sm lg:sticky lg:top-0 lg:block lg:h-screen lg:overflow-y-auto", !menu && "hidden")}>
        <a href="#home" className="mb-3 block px-2 text-base font-bold leading-snug">DevOps and AI Infrastructure Playbook</a>
        <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search all pages" aria-label="Search all pages"
          className="w-full rounded-lg border border-border bg-background px-3 py-2" />
        <button onClick={() => setDark(!dark)} className="my-2 rounded-lg border border-border px-3 py-1">{dark ? "Light mode" : "Dark mode"}</button>
        {results ? (
          <div>{results.length ? results.map((r) => link(r.id, r.label)) : <p className="px-3 text-muted">No matches</p>}</div>
        ) : (
          navGroups.map((g) =>
            g.title ? (
              <details key={g.title} open={g.links.some((l) => l.id === page) || undefined}>
                <summary className="cursor-pointer px-2 pt-3 pb-1 font-bold">{g.title}</summary>
                {g.links.map((l) => link(l.id, l.label))}
              </details>
            ) : (
              <div key="top">{g.links.map((l) => link(l.id, l.label))}</div>
            ),
          )
        )}
      </aside>
      <main className="mx-auto w-full max-w-5xl min-w-0 px-4 py-6 sm:px-8">
        {page === "home" ? <Home /> : page === "learning-path" ? <LearningPath anchor={anchor} /> : <Doc id={page} anchor={anchor} dark={dark} />}
      </main>
    </div>
  )
}
