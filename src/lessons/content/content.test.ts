import { describe, expect, it } from 'vitest'
import { createGame, tryMove } from '../../engine/game'
import { lessons, unusedLessonIds } from './index'

describe('contenuti delle lezioni', () => {
  it('gli id sono unici', () => {
    const ids = lessons.map((l) => l.id)
    expect(new Set(ids).size).toBe(ids.length)
  })

  for (const lesson of lessons) {
    describe(lesson.id, () => {
      it('ha almeno un passo', () => expect(lesson.steps.length).toBeGreaterThan(0))

      lesson.steps.forEach((step, i) => {
        if (step.type === 'move') {
          it(`passo ${i}: ha mosse accettate tutte legali`, () => {
            expect(step.accept.length).toBeGreaterThan(0)
            for (const m of step.accept) {
              const r = tryMove(createGame(step.fen), m.slice(0, 2), m.slice(2, 4))
              expect(r.ok, `${m} non è legale in ${step.fen}`).toBe(true)
              if (r.ok && step.goal === 'mate') expect(r.game.isCheckmate(), `${m} non è matto`).toBe(true)
              if (r.ok && step.goal === 'check') expect(r.game.inCheck(), `${m} non dà scacco`).toBe(true)
            }
          })
        }
        if (step.type === 'quiz') {
          it(`passo ${i}: la risposta è un'opzione valida`, () => {
            expect(step.answer).toBeGreaterThanOrEqual(0)
            expect(step.answer).toBeLessThan(step.options.length)
          })
        }
      })
    })
  }
})

describe('livelli del percorso', () => {
  const count = (level: string) => lessons.filter((l) => l.level === level).length

  it('Iniziale ha 13 lezioni', () => expect(count('iniziale')).toBe(13))
  it('Beginner ha 16 lezioni', () => expect(count('beginner')).toBe(16))
  it('Intermediate ha 20 lezioni', () => expect(count('intermediate')).toBe(20))
  it('nessuna lezione scritta resta fuori dal percorso', () => expect(unusedLessonIds).toEqual([]))
})
