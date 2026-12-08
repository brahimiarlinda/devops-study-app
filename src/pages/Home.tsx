import { cardsFor, modules, myNoteCards } from '../content'
import { isDue, mastery } from '../srs'
import { currentStreak, useStore } from '../storage'

export default function Home() {
  const store = useStore()
  const now = Date.now()
  const all = cardsFor('all', store.notes)
  const due = all.filter((c) => isDue(store.cards[c.id], now))
  const dueReviews = due.filter((c) => store.cards[c.id]).length
  const newCount = due.length - dueReviews
  const total = mastery(all.map((c) => c.id), store.cards)
  const streak = currentStreak(store.streak)
  const mine = myNoteCards(store.notes)

  return (
    <>
      <header className="page-header">
        <p className="eyebrow">DevOps Bootcamp</p>
        <h1>Study</h1>
      </header>

      <section className="stats">
        <div className="stat">
          <span className="stat-value">{streak}</span>
          <span className="stat-label">day streak</span>
        </div>
        <div className="stat">
          <span className="stat-value">{due.length}</span>
          <span className="stat-label">cards due</span>
        </div>
        <div className="stat">
          <span className="stat-value">{Math.round(total * 100)}%</span>
          <span className="stat-label">mastered</span>
        </div>
      </section>

      <a className="btn primary block" href="#/study/cards/all">
        {due.length ? `Review ${due.length} cards` : 'All caught up, practice anyway'}
      </a>
      {due.length > 0 && (
        <p className="hint center">
          {dueReviews} review{dueReviews === 1 ? '' : 's'} · {newCount} new
        </p>
      )}

      <h2>Modules</h2>
      <ul className="list">
        {modules.map((m) => {
          const ids = m.cards.map((c) => c.id)
          const pct = mastery(ids, store.cards)
          const mDue = m.cards.filter((c) => isDue(store.cards[c.id], now)).length
          const quiz = store.quizzes[m.slug]
          return (
            <li key={m.slug}>
              <a href={`#/study`} className="module-row">
                <span className="badge">{m.number}</span>
                <span className="grow">
                  <span className="row-title">{m.title}</span>
                  <span className="progress">
                    <span style={{ width: `${pct * 100}%` }} />
                  </span>
                  <span className="row-sub">
                    {Math.round(pct * 100)}% mastered · {mDue} due
                    {quiz ? ` · quiz best ${Math.round(quiz.best * 100)}%` : ''}
                  </span>
                </span>
              </a>
            </li>
          )
        })}
        {mine.length > 0 && (
          <li>
            <a href="#/study" className="module-row">
              <span className="badge">✎</span>
              <span className="grow">
                <span className="row-title">My notes</span>
                <span className="progress">
                  <span style={{ width: `${mastery(mine.map((c) => c.id), store.cards) * 100}%` }} />
                </span>
                <span className="row-sub">{mine.length} cards from pasted notes</span>
              </span>
            </a>
          </li>
        )}
      </ul>
    </>
  )
}
