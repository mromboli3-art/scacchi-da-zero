import { describe, expect, it } from 'vitest'
import { createGame, tryMove } from '../engine/game'
import { boardPieces, trackPieces, type TrackedPiece } from './tracking'

const init = (fen?: string) => trackPieces([], boardPieces(createGame(fen)), 0)

describe('trackPieces', () => {
  it('assegna un id a ogni pezzo alla prima posizione', () => {
    const { pieces, nextId } = init()
    expect(pieces).toHaveLength(32)
    expect(new Set(pieces.map((p) => p.id)).size).toBe(32)
    expect(nextId).toBe(32)
  })

  it('mantiene l\'id del pezzo che si muove', () => {
    const start = init()
    const after = tryMove(createGame(), 'e2', 'e4')
    if (!after.ok) throw new Error('mossa illegale')
    const next = trackPieces(start.pieces, boardPieces(after.game), start.nextId)
    const before = start.pieces.find((p) => p.square === 'e2') as TrackedPiece
    const moved = next.pieces.find((p) => p.square === 'e4') as TrackedPiece
    expect(moved.id).toBe(before.id)
    expect(next.pieces).toHaveLength(32)
  })

  it('rimuove il pezzo catturato', () => {
    const fen = '4k3/8/8/3p4/4P3/8/8/4K3 w - - 0 1'
    const start = init(fen)
    const res = tryMove(createGame(fen), 'e4', 'd5')
    if (!res.ok) throw new Error('mossa illegale')
    const next = trackPieces(start.pieces, boardPieces(res.game), start.nextId)
    expect(next.pieces).toHaveLength(3)
    const captured = start.pieces.find((p) => p.square === 'd5') as TrackedPiece
    expect(next.pieces.some((p) => p.id === captured.id)).toBe(false)
  })

  it('muove sia re sia torre nell\'arrocco', () => {
    const fen = '4k3/8/8/8/8/8/8/R3K2R w KQ - 0 1'
    const start = init(fen)
    const res = tryMove(createGame(fen), 'e1', 'g1')
    if (!res.ok) throw new Error('mossa illegale')
    const next = trackPieces(start.pieces, boardPieces(res.game), start.nextId)
    const rook = start.pieces.find((p) => p.square === 'h1') as TrackedPiece
    expect(next.pieces.find((p) => p.id === rook.id)?.square).toBe('f1')
  })

  it('dà un id nuovo al pezzo promosso', () => {
    const fen = '4k3/P7/8/8/8/8/8/4K3 w - - 0 1'
    const start = init(fen)
    const res = tryMove(createGame(fen), 'a7', 'a8', 'q')
    if (!res.ok) throw new Error('mossa illegale')
    const next = trackPieces(start.pieces, boardPieces(res.game), start.nextId)
    const queen = next.pieces.find((p) => p.type === 'q')
    expect(queen?.square).toBe('a8')
    expect(queen?.id).toBeGreaterThanOrEqual(start.nextId)
  })

  it('non cambia nulla se la posizione è identica', () => {
    const start = init()
    const next = trackPieces(start.pieces, boardPieces(createGame()), start.nextId)
    expect(next.pieces).toEqual(start.pieces)
    expect(next.nextId).toBe(start.nextId)
  })
})
