import { parseCards } from './parseCards'
import type { Card, Module, PastedNote, QuizQuestion } from './types'

const markdown = import.meta.glob('../content/modules/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>
const cardFiles = import.meta.glob('../content/cards/*.json', { import: 'default', eager: true }) as Record<
  string,
  Card[]
>
const quizFiles = import.meta.glob('../content/quizzes/*.json', { import: 'default', eager: true }) as Record<
  string,
  QuizQuestion[]
>

const slugOf = (path: string) => path.split('/').pop()!.replace(/\.(md|json)$/, '')
const bySlug = <T>(files: Record<string, T>) =>
  Object.fromEntries(Object.entries(files).map(([p, v]) => [slugOf(p), v])) as Record<string, T>

const cards = bySlug(cardFiles)
const quizzes = bySlug(quizFiles)

export const modules: Module[] = Object.entries(markdown)
  .map(([path, md]) => {
    const slug = slugOf(path)
    const heading = /^#\s+(.+)$/m.exec(md)?.[1] ?? slug
    return {
      slug,
      number: slug.split('-')[0],
      title: heading.replace(/^\d+\s*-\s*/, ''),
      markdown: md,
      cards: cards[slug] ?? [],
      quiz: quizzes[slug] ?? [],
    }
  })
  .sort((a, b) => a.slug.localeCompare(b.slug))

export const MY_NOTES = 'my-notes'

export function myNoteCards(notes: PastedNote[]): Card[] {
  return notes.flatMap((n) => parseCards(n.text, `p-${n.id}`))
}

/** Cards for a module slug, "all" (every module + my notes) or MY_NOTES. */
export function cardsFor(target: string, notes: PastedNote[]): Card[] {
  if (target === 'all') return [...modules.flatMap((m) => m.cards), ...myNoteCards(notes)]
  if (target === MY_NOTES) return myNoteCards(notes)
  return modules.find((m) => m.slug === target)?.cards ?? []
}
