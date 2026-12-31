import { useSyncExternalStore } from "react"

// Same storage key as index.html.
const KEY = "learning-path"
const listeners = new Set<() => void>()
let state: Record<string, boolean> = {}
try {
  state = JSON.parse(localStorage.getItem(KEY) ?? "{}")
} catch {
  /* storage blocked: ticks last for this visit only */
}

export function setTick(key: string, value: boolean) {
  state = { ...state, [key]: value }
  try {
    localStorage.setItem(KEY, JSON.stringify(state))
  } catch {
    /* ignore */
  }
  listeners.forEach((l) => l())
}

export const useTicks = () =>
  useSyncExternalStore(
    (l) => (listeners.add(l), () => void listeners.delete(l)),
    () => state,
  )
