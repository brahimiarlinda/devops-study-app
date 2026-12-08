import { useRoute } from './router'
import Home from './pages/Home'
import Study from './pages/Study'
import Flashcards from './pages/Flashcards'
import Quiz from './pages/Quiz'
import NotesList from './pages/NotesList'
import NotesReader from './pages/NotesReader'
import AddNotes from './pages/AddNotes'

const tabs = [
  { path: '', label: 'Home', icon: '⌂' },
  { path: 'study', label: 'Study', icon: '◈' },
  { path: 'notes', label: 'Notes', icon: '☰' },
  { path: 'add', label: 'Add', icon: '+' },
]

export default function App() {
  const route = useRoute()
  const [section, a, b] = route

  let page
  if (section === 'study' && a === 'cards') page = <Flashcards target={b ?? 'all'} />
  else if (section === 'study' && a === 'quiz' && b) page = <Quiz slug={b} />
  else if (section === 'study') page = <Study />
  else if (section === 'notes' && a) page = <NotesReader id={a} />
  else if (section === 'notes') page = <NotesList />
  else if (section === 'add') page = <AddNotes editId={a} />
  else page = <Home />

  return (
    <div className="app">
      <main className="content">{page}</main>
      <nav className="tabbar">
        {tabs.map((t) => (
          <a key={t.label} href={`#/${t.path}`} className={(section ?? '') === t.path ? 'active' : ''}>
            <span className="tab-icon" aria-hidden>
              {t.icon}
            </span>
            <span>{t.label}</span>
          </a>
        ))}
      </nav>
    </div>
  )
}
