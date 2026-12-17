import { describe, expect, it } from 'vitest'
import { createGame, legalMovesFrom, tryMove, status } from './game'

describe('engine/game', () => {
  it('parte dalla posizione iniziale con 20 mosse legali per il Bianco', () => {
    const g = createGame()
    const total = 'abcdefgh'
      .split('')
      .flatMap((f) => [1, 2, 3, 4, 5, 6, 7, 8].map((r) => `${f}${r}`))
      .flatMap((sq) => legalMovesFrom(g, sq))
    expect(total).toHaveLength(20)
  })

  it('restituisce le destinazioni legali di un pedone', () => {
    expect(legalMovesFrom(createGame(), 'e2').sort()).toEqual(['e3', 'e4'])
  })

  it('applica una mossa legale senza mutare la partita originale', () => {
    const g = createGame()
    const res = tryMove(g, 'e2', 'e4')
    expect(res.ok).toBe(true)
    expect(res.ok && res.game.fen()).not.toBe(g.fen())
    expect(g.fen()).toBe(createGame().fen())
  })

  it('rifiuta una mossa illegale', () => {
    expect(tryMove(createGame(), 'e2', 'e5').ok).toBe(false)
  })

  it('riconosce il matto del barbiere', () => {
    let g = createGame()
    for (const [a, b] of [
      ['e2', 'e4'], ['e7', 'e5'], ['d1', 'h5'], ['b8', 'c6'], ['f1', 'c4'], ['g8', 'f6'], ['h5', 'f7'],
    ]) {
      const r = tryMove(g, a, b)
      if (!r.ok) throw new Error(`${a}${b}`)
      g = r.game
    }
    expect(status(g)).toBe('checkmate')
  })

  it('riconosce lo stallo', () => {
    const g = createGame('7k/5Q2/6K1/8/8/8/8/8 b - - 0 1')
    expect(status(g)).toBe('stalemate')
  })

  it('riconosce lo scacco', () => {
    expect(status(createGame('4k3/8/8/8/8/8/4R3/4K3 b - - 0 1'))).toBe('check')
  })

  it('gestisce arrocco, en passant e promozione', () => {
    const castle = tryMove(createGame('r3k2r/8/8/8/8/8/8/R3K2R w KQkq - 0 1'), 'e1', 'g1')
    expect(castle.ok && castle.game.fen()).toContain('R4RK1')

    const ep = tryMove(createGame('4k3/8/8/3pP3/8/8/8/4K3 w - d6 0 1'), 'e5', 'd6')
    expect(ep.ok && ep.game.fen()).toContain('3P4')

    const promo = tryMove(createGame('8/4P3/8/8/8/8/8/k6K w - - 0 1'), 'e7', 'e8', 'q')
    expect(promo.ok && promo.game.fen()).toContain('4Q3')
  })
})
