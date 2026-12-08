import { useState } from 'react'
import { modules } from '../content'
import { useStore } from '../storage'

interface Doc {
  id: string
  badge: string
  title: string
  text: string
}

function snippets(text: string, query: string, max = 3): string[] {
  const q = query.toLowerCase()
  return text
    .split('\n')
    .map((l) => l.replace(/^[#>*\-\d.\s]+/, '').replace(/\*\*/g, '').trim())
    .filter((l) => l && l.toLowerCase().includes(q))
    .slice(0, max)
}

function Highlight({ text, query }: { text: string; query: string }) {
  const i = text.toLowerCase().indexOf(query.toLowerCase())
  if (i < 0) return <>{text}</>
  return (
    <>
      {text.slice(0, i)}
      <mark>{text.slice(i, i + query.length)}</mark>
      {text.slice(i + query.length)}
    </>
  )
}

export default function NotesList() {
  const store = useStore()
  const [query, setQuery] = useState('')
  const docs: Doc[] = [
    ...modules.map((m) => ({ id: m.slug, badge: m.number, title: m.title, text: m.markdown })),
    ...store.notes.map((n) => ({ id: `mine-${n.id}`, badge: '✎', title: n.title, text: n.text })),
  ]
  const q = query.trim()
  const results = q
    ? docs
        .map((d) => ({ ...d, hits: snippets(d.text, q) }))
        .filter((d) => d.hits.length || d.title.toLowerCase().includes(q.toLowerCase()))
    : docs.map((d) => ({ ...d, hits: [] as string[] }))

  return (
    <>
      <header className="page-header">
        <h1>Notes</h1>
      </header>
      <input
        className="search"
        type="search"
        placeholder="Search notes…"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <ul className="list">
        {results.map((d) => (
          <li key={d.id}>
            <a href={`#/notes/${d.id}${q ? `?q=${encodeURIComponent(q)}` : ''}`} className="module-row">
              <span className="badge">{d.badge}</span>
              <span className="grow">
                <span className="row-title">{d.title}</span>
                {d.hits.map((h, i) => (
                  <span key={i} className="row-sub snippet">
                    <Highlight text={h} query={q} />
                  </span>
                ))}
              </span>
            </a>
          </li>
        ))}
        {results.length === 0 && <p className="hint center">No matches for “{q}”.</p>}
      </ul>
    </>
  )
}
