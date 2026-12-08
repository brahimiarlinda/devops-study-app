import type { Card } from './types'

/**
 * Extract flashcards from free text using "Q:" / "A:" lines.
 * An answer continues on following lines until a blank line or the next "Q:".
 */
export function parseCards(text: string, idPrefix: string): Card[] {
  const cards: Card[] = []
  let q: string | null = null
  let a: string[] | null = null

  const flush = () => {
    if (q && a && a.join('').trim()) {
      cards.push({ id: `${idPrefix}-${cards.length + 1}`, q: q.trim(), a: a.join('\n').trim() })
    }
    q = null
    a = null
  }

  for (const raw of text.split(/\r?\n/)) {
    const line = raw.trim()
    const qm = /^q\s*[:.)]\s*(.*)$/i.exec(line)
    const am = /^a\s*[:.)]\s*(.*)$/i.exec(line)
    if (qm) {
      flush()
      q = qm[1]
    } else if (am && q !== null && a === null) {
      a = [am[1]]
    } else if (a !== null) {
      if (line === '') flush()
      else a.push(line)
    } else if (q !== null && line !== '') {
      q += ' ' + line // multi-line question
    }
  }
  flush()
  return cards
}
