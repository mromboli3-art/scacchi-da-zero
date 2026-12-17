import { Chess, type Square } from 'chess.js'

/** Partita immutabile: ogni mossa produce una nuova istanza. */
export type Game = Chess

export type PromotionPiece = 'q' | 'r' | 'b' | 'n'

export type GameStatus = 'ongoing' | 'check' | 'checkmate' | 'stalemate' | 'draw'

export type MoveResult =
  | { readonly ok: true; readonly game: Game; readonly san: string }
  | { readonly ok: false }

export function createGame(fen?: string): Game {
  return fen ? new Chess(fen) : new Chess()
}

export function legalMovesFrom(game: Game, square: string): string[] {
  return game.moves({ square: square as Square, verbose: true }).map((m) => m.to)
}

export function tryMove(
  game: Game,
  from: string,
  to: string,
  promotion: PromotionPiece = 'q',
): MoveResult {
  const next = new Chess(game.fen())
  try {
    const move = next.move({ from, to, promotion })
    return { ok: true, game: next, san: move.san }
  } catch {
    return { ok: false }
  }
}

export function status(game: Game): GameStatus {
  if (game.isCheckmate()) return 'checkmate'
  if (game.isStalemate()) return 'stalemate'
  if (game.isDraw()) return 'draw'
  if (game.inCheck()) return 'check'
  return 'ongoing'
}
