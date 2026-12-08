import { describe, expect, it } from 'vitest'
import { DAY, isDue, mastery, review } from './srs'
import { parseCards } from './parseCards'

const now = 1_000_000_000_000

describe('srs', () => {
  it('good: 1d, 3d, then interval × ease', () => {
    const a = review(undefined, 'good', now)
    expect(a.interval).toBe(1)
    const b = review(a, 'good', now)
    expect(b.interval).toBe(3)
    const c = review(b, 'good', now)
    expect(c.interval).toBe(Math.round(3 * 2.5))
    expect(c.due).toBe(now + c.interval * DAY)
  })

  it('again resets reps and is due immediately', () => {
    const b = review(review(undefined, 'good', now), 'good', now)
    const r = review(b, 'again', now)
    expect(r.reps).toBe(0)
    expect(r.interval).toBe(0)
    expect(isDue(r, now)).toBe(true)
    expect(r.ease).toBeCloseTo(2.3)
  })

  it('hard grows interval by 1.2 and lowers ease', () => {
    const s = { ease: 2.5, interval: 10, reps: 3, due: now }
    const r = review(s, 'hard', now)
    expect(r.interval).toBe(12)
    expect(r.ease).toBeCloseTo(2.35)
  })

  it('easy is longer than good', () => {
    const s = { ease: 2.5, interval: 10, reps: 3, due: now }
    expect(review(s, 'easy', now).interval).toBeGreaterThan(review(s, 'good', now).interval)
  })

  it('ease never drops below 1.3', () => {
    let s = review(undefined, 'again', now)
    for (let i = 0; i < 20; i++) s = review(s, 'again', now)
    expect(s.ease).toBe(1.3)
  })

  it('mastery counts cards with interval >= 7', () => {
    const states = {
      a: { ease: 2.5, interval: 7, reps: 3, due: now },
      b: { ease: 2.5, interval: 3, reps: 2, due: now },
    }
    expect(mastery(['a', 'b', 'c', 'd'], states)).toBe(0.25)
  })
})

describe('parseCards', () => {
  it('parses Q/A pairs, multi-line answers and ignores other text', () => {
    const text = `Some notes here
Q: What is /etc?
A: System settings files

random line
q: Name two IaC tools
a: Terraform
and Ansible
Q: question without answer`
    const cards = parseCards(text, 'p-x')
    expect(cards).toEqual([
      { id: 'p-x-1', q: 'What is /etc?', a: 'System settings files' },
      { id: 'p-x-2', q: 'Name two IaC tools', a: 'Terraform\nand Ansible' },
    ])
  })
})
