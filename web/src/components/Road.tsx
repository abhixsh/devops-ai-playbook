import { useEffect, useRef, useState } from "react"
import { BorderBeam } from "@/components/ui/border-beam"
import { cn } from "@/lib/utils"

export type Stop = { id: string; number: number; title: string; dates: string; exam: string; status: string; percent: number }

const COLORS = ["#2b7fb8", "#d97706", "#4b5563", "#8b2a12", "#0f766e", "#65861b", "#7c3aed", "#be185d", "#0369a1", "#b45309", "#15803d"]
const ROW = 250 // height of one road row on wide screens
const TALL = 165 // height of one stop on phones

export function Road({ stops, selected, onSelect }: { stops: Stop[]; selected: string; onSelect: (id: string) => void }) {
  const ref = useRef<HTMLDivElement>(null)
  const [width, setWidth] = useState(0)
  useEffect(() => {
    const observer = new ResizeObserver(([e]) => setWidth(e.contentRect.width))
    observer.observe(ref.current!)
    return () => observer.disconnect()
  }, [])

  const cols = width >= 820 ? 3 : width >= 560 ? 2 : 1
  const rows = Math.ceil(stops.length / cols)
  const cell = width / cols
  const points = stops.map((_, i) => {
    if (cols === 1) return { x: i % 2 ? 46 : 26, y: i * TALL + 90 }
    const row = Math.floor(i / cols)
    const col = row % 2 ? cols - 1 - (i % cols) : i % cols // every second row runs backwards
    return { x: col * cell + cell / 2, y: row * ROW + 200 + (i % 2 ? 12 : -12) }
  })
  const height = cols === 1 ? stops.length * TALL + 60 : rows * ROW + 20

  let d = ""
  points.forEach((p, i) => {
    if (i === 0) d = cols === 1 ? `M${p.x},10 L${p.x},${p.y}` : `M6,${p.y + 30} C${p.x / 2},${p.y + 30} ${p.x / 2},${p.y} ${p.x},${p.y}`
    else {
      const a = points[i - 1]
      if (cols === 1) d += ` C${a.x},${a.y + TALL / 2} ${p.x},${p.y - TALL / 2} ${p.x},${p.y}`
      else if (Math.floor(i / cols) === Math.floor((i - 1) / cols)) d += ` C${(a.x + p.x) / 2},${a.y} ${(a.x + p.x) / 2},${p.y} ${p.x},${p.y}`
      else {
        const edge = (Math.floor(i / cols) % 2 ? 1 : -1) * cell * 0.68 // U-turn at the end of a row
        d += ` C${a.x + edge},${a.y} ${p.x + edge},${p.y} ${p.x},${p.y}`
      }
    }
  })
  const last = points[points.length - 1]
  const dir = cols === 1 || Math.floor((stops.length - 1) / cols) % 2 === 0 ? 1 : -1
  const end = cols === 1 ? { x: last.x, y: height - 26, turn: 90 } : { x: last.x + dir * cell * 0.36, y: last.y, turn: dir === 1 ? 0 : 180 }
  d += ` L${end.x},${end.y}`

  return (
    <div ref={ref} className="relative w-full" style={{ height }}>
      {width > 0 && (
        <>
          <svg width={width} height={height} className="absolute inset-0 overflow-visible" aria-hidden="true">
            <path d={d} fill="none" stroke="#7b7f87" strokeWidth={cols === 1 ? 20 : 34} strokeLinecap="round" />
            <path d={d} fill="none" stroke="#fff" strokeWidth="2.5" strokeDasharray="11 11" />
            <path d="M-6,-30 L34,0 L-6,30 Z" fill="#7b7f87" transform={`translate(${end.x} ${end.y}) rotate(${end.turn})`} />
          </svg>
          <ol>
            {stops.map((s, i) => {
              const p = points[i]
              const color = COLORS[i % COLORS.length]
              const box = cols === 1 ? { left: 76, top: p.y - 70, width: width - 76, height: 140 } : { left: p.x - Math.min(cell - 24, 240) / 2, top: p.y - 188, width: Math.min(cell - 24, 240), height: 140 }
              return (
                <li key={s.id}>
                  {/* pole and pin joining the flag to the road */}
                  <span aria-hidden="true" className="absolute" style={cols === 1 ? { left: p.x, top: p.y - 1, width: 76 - p.x, height: 2, background: color } : { left: p.x - 1, top: p.y - 50, width: 2, height: 50, background: color }} />
                  <span aria-hidden="true" className="absolute size-3.5 -translate-1/2 rounded-full border-2 border-white" style={{ left: p.x, top: p.y, background: color }} />
                  <a href={`#learning-path--${s.id}`} onClick={() => onSelect(s.id)} aria-current={s.id === selected ? "step" : undefined}
                    className={cn("absolute flex flex-col overflow-hidden rounded-xl border border-border bg-background shadow-sm transition hover:-translate-y-1 hover:shadow-lg", s.id === selected && "ring-2 ring-accent")}
                    style={box}>
                    <span className="flex items-center justify-between px-3 py-1 text-xs font-bold text-white [clip-path:polygon(0_0,100%_0,calc(100%-10px)_50%,100%_100%,0_100%)]" style={{ background: color }}>
                      <span>⚑ Step {s.number}</span>
                      <span className="pr-3 font-medium">{s.status}</span>
                    </span>
                    <span className="flex-1 px-3 py-1.5">
                      <span className="line-clamp-2 text-sm font-semibold leading-snug">{s.title}</span>
                      <span className="block text-xs text-muted">{s.dates}</span>
                      {s.exam && <span className="block truncate text-xs font-semibold text-accent">{s.exam}</span>}
                    </span>
                    <span className="h-1.5 bg-border"><span className="block h-full transition-all" style={{ width: `${s.percent}%`, background: color }} /></span>
                    {s.id === selected && <BorderBeam size={60} borderWidth={2} />}
                  </a>
                </li>
              )
            })}
          </ol>
        </>
      )}
    </div>
  )
}
