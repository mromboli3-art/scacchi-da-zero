import { describe, expect, it } from 'vitest'
import { checkMove, initialState, reduce } from './playerState'
import type { MoveStep } from '../lessons/schema'

const step: MoveStep = {
  type: 'move',
  prompt: 'Muovi il pedone',
  fen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
  accept: ['e2e4', 'e2e3'],
}

describe('checkMove', () => {
  it('accetta una mossa prevista', () => expect(checkMove(step, 'e2', 'e4')).toBe(true))
  it('rifiuta una mossa non prevista', () => expect(checkMove(step, 'd2', 'd4')).toBe(false))
})

describe('reduce', () => {
  it('parte dal primo passo, in attesa', () => {
    expect(initialState(3)).toEqual({ index: 0, total: 3, feedback: 'idle', mistakes: 0, finished: false })
  })

  it('una risposta corretta imposta il feedback e next avanza', () => {
    const s1 = reduce(initialState(2), { type: 'answer', correct: true })
    expect(s1.feedback).toBe('correct')
    expect(reduce(s1, { type: 'next' })).toMatchObject({ index: 1, feedback: 'idle' })
  })

  it('una risposta sbagliata conta l\'errore e permette di riprovare', () => {
    const s1 = reduce(initialState(2), { type: 'answer', correct: false })
    expect(s1).toMatchObject({ feedback: 'wrong', mistakes: 1, index: 0 })
    expect(reduce(s1, { type: 'retry' }).feedback).toBe('idle')
  })

  it('finisce dopo l\'ultimo passo', () => {
    const s = reduce(reduce(initialState(1), { type: 'answer', correct: true }), { type: 'next' })
    expect(s.finished).toBe(true)
  })

  it('lo stato è immutabile', () => {
    const s0 = initialState(2)
    reduce(s0, { type: 'answer', correct: false })
    expect(s0.mistakes).toBe(0)
  })
})
