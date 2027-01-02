// Ticks, notes and focus sessions. Saved in this browser; synced to Supabase when configured and signed in.
import { createClient, type Session } from "@supabase/supabase-js"
import { useSyncExternalStore } from "react"

type Row = { v: unknown; t: number }
export type State = { rows: Record<string, Row>; user: string | null; status: string }

const url = import.meta.env.VITE_SUPABASE_URL
const key = import.meta.env.VITE_SUPABASE_ANON_KEY
// PKCE returns "?code=" instead of using the "#" part, which this app needs for page links.
export const supabase = url && key ? createClient(url, key, { auth: { flowType: "pkce" } }) : null

const KEY = "playbook-state"
const OLD = "learning-path" // also used by index.html
const read = (k: string) => {
  try {
    return JSON.parse(localStorage.getItem(k) ?? "{}")
  } catch {
    return {}
  }
}

const rows: Record<string, Row> = read(KEY)
for (const [k, v] of Object.entries(read(OLD))) rows[`tick:${k}`] ??= { v, t: 1 }

let state: State = { rows, user: null, status: "" }
const listeners = new Set<() => void>()
function emit(patch: Partial<State>) {
  state = { ...state, ...patch }
  try {
    localStorage.setItem(KEY, JSON.stringify(state.rows))
    localStorage.setItem(OLD, JSON.stringify(ticksOf(state.rows)))
  } catch {
    /* storage blocked: kept for this visit only */
  }
  listeners.forEach((l) => l())
}

const ticksOf = (r: Record<string, Row>) =>
  Object.fromEntries(Object.entries(r).filter(([k]) => k.startsWith("tick:")).map(([k, x]) => [k.slice(5), !!x.v]))

export const useStore = () =>
  useSyncExternalStore(
    (l) => (listeners.add(l), () => void listeners.delete(l)),
    () => state,
  )

let cached: [Record<string, Row>, Record<string, boolean>] | null = null
export function useTicks() {
  const { rows } = useStore()
  if (cached?.[0] !== rows) cached = [rows, ticksOf(rows)]
  return cached[1]
}

const pending = new Set<string>()
let timer: number | undefined
function put(k: string, v: unknown) {
  emit({ rows: { ...state.rows, [k]: { v, t: Date.now() } } })
  pending.add(k)
  clearTimeout(timer)
  timer = window.setTimeout(push, 800)
}

export const setTick = (k: string, v: boolean) => put(`tick:${k}`, v)
export const setNote = (k: string, v: string) => put(`note:${k}`, v)
export const addFocus = (minutes: number) => put(`focus:${crypto.randomUUID()}`, { at: Date.now(), minutes })

async function push() {
  if (!supabase || !state.user || !pending.size) return
  const keys = [...pending]
  pending.clear()
  const { error } = await supabase
    .from("items")
    .upsert(keys.map((k) => ({ user_id: userId, key: k, value: state.rows[k].v, updated_at: state.rows[k].t })))
  if (error) {
    keys.forEach((k) => pending.add(k)) // retried with the next change or when back online
    emit({ status: `Not synced: ${error.message}` })
  } else emit({ status: "Synced" })
}

let userId = ""
async function pull() {
  if (!supabase) return
  const merged = { ...state.rows }
  const remote = new Map<string, number>()
  for (let from = 0; ; from += 1000) {
    const { data, error } = await supabase.from("items").select("key,value,updated_at").order("key").range(from, from + 999)
    if (error) return emit({ status: `Not synced: ${error.message}` })
    for (const r of data) {
      remote.set(r.key, Number(r.updated_at))
      if (!merged[r.key] || merged[r.key].t < Number(r.updated_at)) merged[r.key] = { v: r.value, t: Number(r.updated_at) }
    }
    if (data.length < 1000) break
  }
  // The newest change wins; anything newer here is sent up.
  for (const [k, row] of Object.entries(merged)) if ((remote.get(k) ?? 0) < row.t) pending.add(k)
  emit({ rows: merged, status: "Synced" })
  await push()
}

function onSession(session: Session | null) {
  userId = session?.user.id ?? ""
  emit({ user: session?.user.email ?? null, status: session ? "Syncing…" : "" })
  if (session) setTimeout(pull) // not inside the auth callback, which would deadlock
}
supabase?.auth.onAuthStateChange((event, session) => {
  if (event !== "TOKEN_REFRESHED") onSession(session)
})
addEventListener("online", () => void pull())
addEventListener("focus", () => state.user && void pull())

export const signIn = async (email: string) => {
  const { error } = await supabase!.auth.signInWithOtp({ email, options: { emailRedirectTo: location.origin + location.pathname } })
  return error ? error.message : "Check your email and open the link in this browser."
}
export const signOut = () => supabase?.auth.signOut()
