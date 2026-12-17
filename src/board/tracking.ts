import type { Game } from '../engine/game'

export interface BoardPiece {
  readonly square: string
  readonly type: string
  readonly color: string
}

export interface TrackedPiece extends BoardPiece {
  readonly id: number
}

export interface Tracking {
  readonly pieces: readonly TrackedPiece[]
  readonly nextId: number
}

export function boardPieces(game: Game): BoardPiece[] {
  return game
    .board()
    .flat()
    .filter((p): p is NonNullable<typeof p> => p !== null)
    .map(({ square, type, color }) => ({ square, type, color }))
}

const distance = (a: string, b: string) =>
  Math.abs(a.charCodeAt(0) - b.charCodeAt(0)) + Math.abs(Number(a[1]) - Number(b[1]))

/**
 * Assegna un id stabile a ogni pezzo confrontando la posizione precedente
 * con la nuova: il pezzo che si muove conserva l'id (così si può animare).
 */
export function trackPieces(
  prev: readonly TrackedPiece[],
  next: readonly BoardPiece[],
  nextId: number,
): Tracking {
  const free = [...prev]
  const result: (TrackedPiece | null)[] = next.map(() => null)

  // 1) pezzi rimasti dove erano
  next.forEach((p, i) => {
    const k = free.findIndex((o) => o.square === p.square && o.type === p.type && o.color === p.color)
    if (k >= 0) {
      result[i] = free[k]
      free.splice(k, 1)
    }
  })

  // 2) pezzi spostati: stesso tipo e colore, il più vicino
  let id = nextId
  next.forEach((p, i) => {
    if (result[i]) return
    let best = -1
    free.forEach((o, k) => {
      if (o.type !== p.type || o.color !== p.color) return
      if (best < 0 || distance(o.square, p.square) < distance(free[best].square, p.square)) best = k
    })
    if (best >= 0) {
      result[i] = { ...p, id: free[best].id }
      free.splice(best, 1)
    } else {
      result[i] = { ...p, id: id++ }
    }
  })

  return { pieces: result as TrackedPiece[], nextId: id }
}
