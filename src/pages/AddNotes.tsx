import { useRef, useState } from 'react'
import { parseCards } from '../parseCards'
import { addNote, deleteNote, exportBackup, importBackup, resetProgress, updateNote, useStore } from '../storage'

export default function AddNotes({ editId }: { editId?: string }) {
  const store = useStore()
  const editing = editId ? store.notes.find((n) => n.id === editId) : undefined
  const [title, setTitle] = useState(editing?.title ?? '')
  const [text, setText] = useState(editing?.text ?? '')
  const [msg, setMsg] = useState('')
  const fileRef = useRef<HTMLInputElement>(null)

  const [prevEdit, setPrevEdit] = useState(editId)
  if (prevEdit !== editId) {
    setPrevEdit(editId)
    setTitle(editing?.title ?? '')
    setText(editing?.text ?? '')
  }

  const preview = parseCards(text, 'preview')

  const save = () => {
    if (!text.trim()) return
    if (editing) updateNote(editing.id, title, text)
    else addNote(title, text)
    setTitle('')
    setText('')
    setMsg('Saved ✓')
    location.hash = '#/add'
  }

  const copy = async (value: string) => {
    try {
      await navigator.clipboard.writeText(value)
      setMsg('Copied to clipboard ✓')
    } catch {
      setMsg('Could not copy. Select the text manually.')
    }
  }

  const backup = () => {
    const blob = new Blob([exportBackup()], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `devops-study-backup-${new Date().toISOString().slice(0, 10)}.json`
    a.click()
    URL.revokeObjectURL(url)
  }

  const restore = async (file: File) => {
    try {
      importBackup(await file.text())
      setMsg('Backup restored ✓')
    } catch (e) {
      setMsg((e as Error).message)
    }
  }

  return (
    <>
      <header className="page-header">
        <h1>{editing ? 'Edit note' : 'Add notes'}</h1>
      </header>

      <input className="search" placeholder="Title (e.g. 5 - Command line)" value={title} onChange={(e) => setTitle(e.target.value)} />
      <textarea
        className="paste"
        placeholder={'Paste your notes here.\n\nTip: lines like\nQ: What is /etc?\nA: System settings files\nbecome flashcards.'}
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <p className="hint">
        {preview.length} flashcard{preview.length === 1 ? '' : 's'} found (<code>Q:</code> / <code>A:</code> lines)
      </p>
      <button className="btn primary block" onClick={save} disabled={!text.trim()}>
        {editing ? 'Save changes' : 'Save note'}
      </button>
      {editing && (
        <a className="btn block" href="#/add">
          Cancel
        </a>
      )}
      {msg && <p className="hint center">{msg}</p>}

      {store.notes.length > 0 && !editing && (
        <>
          <h2>My notes</h2>
          <ul className="list">
            {store.notes.map((n) => (
              <li key={n.id} className="card-box">
                <a className="row-title" href={`#/notes/mine-${n.id}`}>
                  {n.title}
                </a>
                <span className="row-sub">
                  {new Date(n.createdAt).toLocaleDateString()} · {parseCards(n.text, 'x').length} cards
                </span>
                <div className="actions">
                  <a className="btn" href={`#/add/${n.id}`}>
                    Edit
                  </a>
                  <button className="btn" onClick={() => copy(`# ${n.title}\n\n${n.text}`)}>
                    Export
                  </button>
                  <button
                    className="btn danger"
                    onClick={() => confirm(`Delete “${n.title}”?`) && deleteNote(n.id)}
                  >
                    Delete
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </>
      )}

      {!editing && (
        <>
          <h2>Backup</h2>
          <p className="hint">
            Your progress is stored only on this device. iOS may clear it if the app is unused for weeks, so back
            up now and then (saves to Files).
          </p>
          <div className="actions">
            <button className="btn" onClick={backup}>
              Back up progress
            </button>
            <button className="btn" onClick={() => fileRef.current?.click()}>
              Restore
            </button>
            <button
              className="btn danger"
              onClick={() => confirm('Reset all flashcard and quiz progress? Your notes are kept.') && resetProgress()}
            >
              Reset
            </button>
          </div>
          <input
            ref={fileRef}
            type="file"
            accept="application/json,.json"
            hidden
            onChange={(e) => e.target.files?.[0] && restore(e.target.files[0])}
          />
        </>
      )}
    </>
  )
}
