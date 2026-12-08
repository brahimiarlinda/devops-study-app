import { useSyncExternalStore } from 'react'
import type { CardState } from './srs'
import type { PastedNote } from './types'

export interface QuizStats {
  best: number
  last: number
  total: number
  attempts: number
}

export interface StoreData {
  version: 1
  cards: Record<string, CardState>
  quizzes: Record<string, QuizStats>
  notes: PastedNote[]
  streak: { count: number; lastDay: string }
}

const KEY = 'devops-study-v1'

const empty = (): StoreData => ({
  version: 1,
  cards: {},
  quizzes: {},
  notes: [],
  streak: { count: 0, lastDay: '' },
})

function load(): StoreData {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return empty()
    return { ...empty(), ...(JSON.parse(raw) as Partial<StoreData>) } as StoreData
  } catch {
    return empty()
  }
}

let data: StoreData = load()
const listeners = new Set<() => void>()

function commit(next: StoreData) {
  data = next
  localStorage.setItem(KEY, JSON.stringify(data))
  listeners.forEach((l) => l())
}

export function useStore(): StoreData {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb)
      return () => listeners.delete(cb)
    },
    () => data,
  )
}

export function dayKey(d: Date): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

function nextStreak(streak: StoreData['streak'], now: Date): StoreData['streak'] {
  const today = dayKey(now)
  if (streak.lastDay === today) return streak
  const yesterday = dayKey(new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1))
  return { count: streak.lastDay === yesterday ? streak.count + 1 : 1, lastDay: today }
}

/** Streak to display: resets to 0 if the last study day was before yesterday. */
export function currentStreak(streak: StoreData['streak'], now = new Date()): number {
  const yesterday = dayKey(new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1))
  return streak.lastDay === dayKey(now) || streak.lastDay === yesterday ? streak.count : 0
}

export function saveCardState(id: string, state: CardState) {
  commit({ ...data, cards: { ...data.cards, [id]: state }, streak: nextStreak(data.streak, new Date()) })
}

export function saveQuizResult(moduleSlug: string, score: number, total: number) {
  const prev = data.quizzes[moduleSlug]
  const pct = total ? score / total : 0
  const stats: QuizStats = {
    best: Math.max(prev?.best ?? 0, pct),
    last: pct,
    total,
    attempts: (prev?.attempts ?? 0) + 1,
  }
  commit({
    ...data,
    quizzes: { ...data.quizzes, [moduleSlug]: stats },
    streak: nextStreak(data.streak, new Date()),
  })
}

export function addNote(title: string, text: string): PastedNote {
  const note: PastedNote = {
    id: Date.now().toString(36),
    title: title.trim() || 'Untitled note',
    text,
    createdAt: Date.now(),
  }
  commit({ ...data, notes: [note, ...data.notes] })
  return note
}

export function updateNote(id: string, title: string, text: string) {
  commit({
    ...data,
    notes: data.notes.map((n) => (n.id === id ? { ...n, title: title.trim() || 'Untitled note', text } : n)),
  })
}

export function deleteNote(id: string) {
  commit({ ...data, notes: data.notes.filter((n) => n.id !== id) })
}

export function exportBackup(): string {
  return JSON.stringify(data, null, 2)
}

export function importBackup(json: string) {
  const parsed = JSON.parse(json) as Partial<StoreData>
  if (parsed.version !== 1 || typeof parsed.cards !== 'object') {
    throw new Error('This is not a DevOps Study backup file.')
  }
  commit({ ...empty(), ...parsed } as StoreData)
}

export function resetProgress() {
  commit({ ...empty(), notes: data.notes })
}
