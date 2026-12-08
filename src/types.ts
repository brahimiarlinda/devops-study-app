export interface Card {
  id: string
  q: string
  a: string
}

export interface QuizQuestion {
  id: string
  question: string
  options: string[]
  answer: number
  explanation: string
}

export interface Module {
  slug: string
  number: string
  title: string
  markdown: string
  cards: Card[]
  quiz: QuizQuestion[]
}

export interface PastedNote {
  id: string
  title: string
  text: string
  createdAt: number
}
