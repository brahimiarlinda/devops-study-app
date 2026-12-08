import { useMemo, useState } from 'react'
import { modules } from '../content'
import { saveQuizResult } from '../storage'

const QUIZ_SIZE = 10

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

export default function Quiz({ slug }: { slug: string }) {
  const mod = modules.find((m) => m.slug === slug)
  const [round, setRound] = useState(0)
  const questions = useMemo(
    () =>
      shuffle(mod?.quiz ?? [])
        .slice(0, QUIZ_SIZE)
        .map((q) => {
          const order = shuffle(q.options.map((_, i) => i))
          return { ...q, options: order.map((i) => q.options[i]), answer: order.indexOf(q.answer) }
        }),
    [mod, round],
  )
  const [index, setIndex] = useState(0)
  const [picked, setPicked] = useState<number | null>(null)
  const [score, setScore] = useState(0)

  if (!mod) return <p>Module not found.</p>

  const restart = () => {
    setRound((r) => r + 1)
    setIndex(0)
    setPicked(null)
    setScore(0)
  }

  if (index >= questions.length) {
    const pct = Math.round((score / questions.length) * 100)
    return (
      <div className="center-page">
        <h1>
          {score} / {questions.length}
        </h1>
        <p className="hint">{pct >= 80 ? 'Great job! 🎉' : pct >= 50 ? 'Good progress, keep going.' : 'Review the notes and try again.'}</p>
        <button className="btn primary block" onClick={restart}>
          Try again
        </button>
        <a className="btn block" href={`#/notes/${mod.slug}`}>
          Read the notes
        </a>
        <a className="btn block" href="#/study">
          Back to Study
        </a>
      </div>
    )
  }

  const q = questions[index]
  const choose = (i: number) => {
    if (picked !== null) return
    setPicked(i)
    if (i === q.answer) setScore((s) => s + 1)
  }
  const next = () => {
    if (index + 1 >= questions.length) {
      saveQuizResult(mod.slug, score, questions.length)
    }
    setPicked(null)
    setIndex((i) => i + 1)
  }

  return (
    <div className="quiz-page">
      <div className="flash-top">
        <a href="#/study" className="link">
          ‹ Study
        </a>
        <span className="hint">
          {mod.title} · {index + 1}/{questions.length}
        </span>
      </div>
      <div className="progress">
        <span style={{ width: `${(index / questions.length) * 100}%` }} />
      </div>
      <h2 className="quiz-q">{q.question}</h2>
      <div className="options">
        {q.options.map((opt, i) => {
          const cls =
            picked === null ? '' : i === q.answer ? 'correct' : i === picked ? 'wrong' : 'dim'
          return (
            <button key={i} className={`option ${cls}`} onClick={() => choose(i)}>
              {opt}
            </button>
          )
        })}
      </div>
      {picked !== null && (
        <>
          <p className={`explain ${picked === q.answer ? 'ok' : 'bad'}`}>
            <strong>{picked === q.answer ? 'Correct.' : 'Not quite.'}</strong> {q.explanation}
          </p>
          <button className="btn primary block" onClick={next}>
            {index + 1 >= questions.length ? 'See result' : 'Next'}
          </button>
        </>
      )}
    </div>
  )
}
