import { Children, isValidElement, type ReactNode } from 'react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { modules } from '../content'
import { useStore } from '../storage'

function highlight(node: ReactNode, q: string): ReactNode {
  if (!q) return node
  return Children.map(node, (child) => {
    if (typeof child !== 'string') return isValidElement(child) ? child : child
    const parts = child.split(new RegExp(`(${q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi'))
    return parts.map((p, i) => (p.toLowerCase() === q.toLowerCase() ? <mark key={i}>{p}</mark> : p))
  })
}

export default function NotesReader({ id }: { id: string }) {
  const store = useStore()
  const [rawId, qs] = id.split('?')
  const q = new URLSearchParams(qs ?? '').get('q') ?? ''

  const mod = modules.find((m) => m.slug === rawId)
  const note = rawId.startsWith('mine-') ? store.notes.find((n) => `mine-${n.id}` === rawId) : undefined
  if (!mod && !note) return <p>Note not found.</p>

  const wrap =
    (Tag: 'p' | 'li' | 'h2' | 'h3') =>
    ({ children }: { children?: ReactNode }) => <Tag>{highlight(children, q)}</Tag>

  return (
    <article className="reader">
      <div className="flash-top">
        <a href="#/notes" className="link">
          ‹ Notes
        </a>
        {mod && (
          <a href={`#/study/quiz/${mod.slug}`} className="link">
            Take quiz ›
          </a>
        )}
        {note && (
          <a href={`#/add/${note.id}`} className="link">
            Edit ›
          </a>
        )}
      </div>
      {mod ? (
        <ReactMarkdown remarkPlugins={[remarkGfm]} components={{ p: wrap('p'), li: wrap('li'), h2: wrap('h2'), h3: wrap('h3') }}>
          {mod.markdown}
        </ReactMarkdown>
      ) : (
        <>
          <h1>{note!.title}</h1>
          <div className="plain">{highlight(note!.text, q)}</div>
        </>
      )}
    </article>
  )
}
