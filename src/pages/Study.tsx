import { MY_NOTES, modules, myNoteCards } from '../content'
import { isDue } from '../srs'
import { useStore } from '../storage'

export default function Study() {
  const store = useStore()
  const now = Date.now()
  const mine = myNoteCards(store.notes)

  return (
    <>
      <header className="page-header">
        <h1>Study</h1>
      </header>
      <a className="btn primary block" href="#/study/cards/all">
        Flashcards: all modules
      </a>

      {modules.map((m) => {
        const due = m.cards.filter((c) => isDue(store.cards[c.id], now)).length
        const quiz = store.quizzes[m.slug]
        return (
          <section key={m.slug} className="card-box">
            <div className="row-title">
              <span className="badge">{m.number}</span> {m.title}
            </div>
            <div className="actions">
              <a className="btn" href={`#/study/cards/${m.slug}`}>
                Flashcards <small>{due} due</small>
              </a>
              <a className="btn" href={`#/study/quiz/${m.slug}`}>
                Quiz{' '}
                <small>{quiz ? `best ${Math.round(quiz.best * 100)}%` : `${m.quiz.length} Qs`}</small>
              </a>
            </div>
          </section>
        )
      })}

      <section className="card-box">
        <div className="row-title">
          <span className="badge">✎</span> My notes
        </div>
        {mine.length ? (
          <div className="actions">
            <a className="btn" href={`#/study/cards/${MY_NOTES}`}>
              Flashcards <small>{mine.filter((c) => isDue(store.cards[c.id], now)).length} due</small>
            </a>
          </div>
        ) : (
          <p className="hint">
            Add <code>Q:</code> / <code>A:</code> lines to your pasted notes to turn them into flashcards.
          </p>
        )}
      </section>
    </>
  )
}
