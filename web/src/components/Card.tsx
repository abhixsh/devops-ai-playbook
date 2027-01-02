import type { LucideIcon } from "lucide-react"
import type { ReactNode } from "react"
import { cn } from "@/lib/utils"

export function Card({ icon: Icon, title, sub, action, className, children }: { icon?: LucideIcon; title?: string; sub?: string; action?: ReactNode; className?: string; children: ReactNode }) {
  return (
    <section className={cn("rounded-3xl border border-border bg-card p-5 shadow-[0_2px_20px_rgb(0_0_0/0.04)]", className)}>
      {title && (
        <header className="mb-4 flex items-center gap-3">
          {Icon && <span className="grid size-10 place-items-center rounded-xl bg-ink text-on-ink"><Icon size={18} /></span>}
          <div className="min-w-0 flex-1">
            <h2 className="font-semibold leading-tight">{title}</h2>
            {sub && <p className="truncate text-xs text-muted">{sub}</p>}
          </div>
          {action}
        </header>
      )}
      {children}
    </section>
  )
}
