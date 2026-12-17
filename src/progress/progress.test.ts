import { describe, expect, it } from 'vitest'
import { completeLesson, emptyProgress } from './progress'

const day = (d: number) => new Date(Date.UTC(2026, 0, d)).toISOString().slice(0, 10)

describe('progress', () => {
  it('completare una lezione dà XP e la segna come completata', () => {
    const p = completeLesson(emptyProgress(), 'a', 10, day(1))
    expect(p.xp).toBe(10)
    expect(p.completed).toContain('a')
  })

  it('non assegna XP due volte per la stessa lezione', () => {
    const p1 = completeLesson(emptyProgress(), 'a', 10, day(1))
    expect(completeLesson(p1, 'a', 10, day(1)).xp).toBe(10)
  })

  it('la serie cresce con giorni consecutivi e si azzera dopo un salto', () => {
    let p = completeLesson(emptyProgress(), 'a', 5, day(1))
    p = completeLesson(p, 'b', 5, day(2))
    expect(p.streak).toBe(2)
    p = completeLesson(p, 'c', 5, day(5))
    expect(p.streak).toBe(1)
  })

  it('non muta lo stato precedente', () => {
    const p0 = emptyProgress()
    completeLesson(p0, 'a', 10, day(1))
    expect(p0.xp).toBe(0)
  })
})
