import { useMemo, useState } from 'react'
import { MY_NOTES, cardsFor, modules } from '../content'
import { formatInterval, isDue, isNew, review, type Grade } from '../srs'
import { saveCardState, useStore } from '../storage'
import type { Card } from '../types'

const SESSION_SIZE = 20
const grades: { grade: Grade; label: string }[] = [
  { grade: 'again', label: 'Again' },
  { grade: 'hard', label: 'Hard' },
  { grade: 'good', label: 'Good' },
  { grade: 'easy', label: 'Easy' },
]

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

export default function Flashcards({ target }: { target: string }) {
  const store = useStore()
  const title =
    target === 'all' ? 'All modules' : target === MY_NOTES ? 'My notes' : modules.find((m) => m.slug === target)?.title

  // Build the queue once per session: due reviews first (oldest due first), then new cards.
  const [practice, setPractice] = useState(false)
  const [session, setSession] = useState(0)
  const initial = useMemo(() => {
    const now = Date.now()
    const all = cardsFor(target, store.notes)
    if (practice) return shuffle(all).slice(0, SESSION_SIZE)
    const due = all.filter((c) => isDue(store.cards[c.id], now))
    const reviews = due.filter((c) => !isNew(store.cards[c.id])).sort((a, b) => store.cards[a.id].due - store.cards[b.id].due)
    const fresh = due.filter((c) => isNew(store.cards[c.id]))
    return [...reviews, ...fresh].slice(0, SESSION_SIZE)
  }, [target, practice, session]) // store.notes/cards intentionally read once per session

  const [queue, setQueue] = useState<Card[]>(initial)
  const [prevInitial, setPrevInitial] = useState(initial)
  if (prevInitial !== initial) {
    setPrevInitial(initial)
    setQueue(initial)
  }
  const [flipped, setFlipped] = useState(false)
  const [done, setDone] = useState(0)

  const card = queue[0]

  const grade = (g: Grade) => {
    const next = review(store.cards[card.id], g, Date.now())
    saveCardState(card.id, next)
    setFlipped(false)
    setQueue((q) => (g === 'again' ? [...q.slice(1), q[0]] : q.slice(1)))
    if (g !== 'again') setDone((d) => d + 1)
  }

  if (!card) {
    return (
      <div className="center-page">
        <h1>{done ? '🎉 Session done' : 'Nothing due'}</h1>
        <p className="hint">
          {done ? `You reviewed ${done} cards.` : 'No cards are due here right now. Come back later or practice anyway.'}
        </p>
        <button className="btn primary block" onClick={() => {
            setDone(0)
            setPractice(true)
            setSession((s) => s + 1)
          }}>
          Practice {SESSION_SIZE} random cards
        </button>
        <a className="btn block" href="#/study">
          Back to Study
        </a>
      </div>
    )
  }

  const state = store.cards[card.id]
  return (
    <div className="flash-page">
      <div className="flash-top">
        <a href="#/study" className="link">
          ‹ Study
        </a>
        <span className="hint">
          {title} · {queue.length} left
        </span>
      </div>

      <button className={`flashcard ${flipped ? 'flipped' : ''}`} onClick={() => setFlipped(true)}>
        {isNew(state) && <span className="tag">new</span>}
        <div className="flash-q">{card.q}</div>
        {flipped ? <div className="flash-a">{card.a}</div> : <div className="hint">Tap to show answer</div>}
      </button>

      {flipped && (
        <div className="grades">
          {grades.map(({ grade: g, label }) => (
            <button key={g} className={`btn grade-${g}`} onClick={() => grade(g)}>
              {label}
              <small>{formatInterval(review(state, g, 0).interval)}</small>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
