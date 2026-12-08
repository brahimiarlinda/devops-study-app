// SM-2 style spaced repetition scheduling.

export type Grade = 'again' | 'hard' | 'good' | 'easy'

export interface CardState {
  ease: number
  /** interval in days */
  interval: number
  reps: number
  /** due timestamp (ms) */
  due: number
}

export const DAY = 24 * 60 * 60 * 1000
const MIN_EASE = 1.3

export function newState(now: number): CardState {
  return { ease: 2.5, interval: 0, reps: 0, due: now }
}

export function review(prev: CardState | undefined, grade: Grade, now: number): CardState {
  const s = prev ?? newState(now)
  let { ease, interval, reps } = s

  switch (grade) {
    case 'again':
      return { ease: Math.max(MIN_EASE, ease - 0.2), interval: 0, reps: 0, due: now }
    case 'hard':
      interval = Math.max(1, Math.round(interval * 1.2))
      ease = Math.max(MIN_EASE, ease - 0.15)
      break
    case 'good':
      interval = goodInterval(reps, interval, ease)
      break
    case 'easy':
      // Always at least one day longer than "good" (new card: 2d instead of 1d).
      interval = Math.max(goodInterval(reps, interval, ease) + 1, Math.round(goodInterval(reps, interval, ease) * 1.3))
      ease = ease + 0.15
      break
  }
  reps += 1
  return { ease, interval, reps, due: now + interval * DAY }
}

function goodInterval(reps: number, interval: number, ease: number): number {
  if (reps === 0) return 1
  if (reps === 1) return 3
  return Math.max(1, Math.round(interval * ease))
}

/** A card with no state yet (new) counts as due. */
export function isDue(state: CardState | undefined, now: number): boolean {
  return !state || state.due <= now
}

export function isNew(state: CardState | undefined): boolean {
  return !state || state.reps === 0
}

export const MASTERED_DAYS = 7

/** Share (0..1) of cards whose interval is at least 7 days. */
export function mastery(ids: string[], states: Record<string, CardState>): number {
  if (ids.length === 0) return 0
  const mastered = ids.filter((id) => (states[id]?.interval ?? 0) >= MASTERED_DAYS).length
  return mastered / ids.length
}

export function formatInterval(days: number): string {
  if (days <= 0) return 'now'
  if (days < 30) return `${days}d`
  if (days < 365) return `${Math.round(days / 30)}mo`
  return `${(days / 365).toFixed(1)}y`
}
