import { useRef, useState, type PointerEvent as ReactPointerEvent } from 'react'
import { legalMovesFrom, type Game } from '../engine/game'
import { PieceSvg } from './pieces'
import { boardPieces, trackPieces, type Tracking } from './tracking'

const FILES = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h']
const RANKS = [8, 7, 6, 5, 4, 3, 2, 1]
const LIGHT = '#eaf0e4'
const DARK = '#5a8a78'

export interface BoardProps {
  readonly game: Game
  readonly onMove: (from: string, to: string) => void
  readonly orientation?: 'white' | 'black'
  readonly disabled?: boolean
  readonly highlights?: readonly string[]
  readonly lastMove?: readonly [string, string]
}

/** Distanza (px) oltre la quale un tocco diventa trascinamento. */
const DRAG_THRESHOLD = 6

interface DragState {
  readonly from: string
  readonly x: number
  readonly y: number
}

interface Pending {
  readonly from: string
  readonly clientX: number
  readonly clientY: number
}

export function Board({
  game,
  onMove,
  orientation = 'white',
  disabled = false,
  highlights = [],
  lastMove,
}: BoardProps) {
  const [selected, setSelected] = useState<string | null>(null)
  const [drag, setDrag] = useState<DragState | null>(null)
  const svgRef = useRef<SVGSVGElement>(null)
  const pending = useRef<Pending | null>(null)
  const suppressClick = useRef(false)
  const tracking = useRef<{ fen: string; value: Tracking }>({ fen: '', value: { pieces: [], nextId: 0 } })
  const fen = game.fen()
  if (tracking.current.fen !== fen) {
    const prev = tracking.current.value
    tracking.current = { fen, value: trackPieces(prev.pieces, boardPieces(game), prev.nextId) }
  }
  const pieces = tracking.current.value.pieces

  const files = orientation === 'white' ? FILES : [...FILES].reverse()
  const ranks = orientation === 'white' ? RANKS : [...RANKS].reverse()
  const squares = ranks.flatMap((r) => files.map((f) => `${f}${r}`))
  const hints = selected ? legalMovesFrom(game, selected) : []
  const dragged = drag ? game.get(drag.from as never) : null

  /** Converte le coordinate del puntatore in unità del viewBox (0-80). */
  const toBoardPoint = (clientX: number, clientY: number) => {
    const rect = svgRef.current?.getBoundingClientRect()
    if (!rect || rect.width === 0 || rect.height === 0) return null
    return {
      x: ((clientX - rect.left) / rect.width) * 80,
      y: ((clientY - rect.top) / rect.height) * 80,
    }
  }

  const squareAt = (x: number, y: number): string | null => {
    const col = Math.floor(x / 10)
    const row = Math.floor(y / 10)
    if (col < 0 || col > 7 || row < 0 || row > 7) return null
    return squares[row * 8 + col]
  }

  const endDrag = () => {
    pending.current = null
    setDrag(null)
  }

  const handlePointerDown = (sq: string, e: ReactPointerEvent) => {
    if (disabled) return
    const piece = game.get(sq as never)
    if (!piece || piece.color !== game.turn()) return
    setSelected(sq)
    pending.current = { from: sq, clientX: e.clientX, clientY: e.clientY }
    svgRef.current?.setPointerCapture?.(e.pointerId)
  }

  const handlePointerMove = (e: ReactPointerEvent) => {
    const start = pending.current
    if (!start) return
    const moved = Math.hypot(e.clientX - start.clientX, e.clientY - start.clientY)
    if (!drag && moved < DRAG_THRESHOLD) return
    const point = toBoardPoint(e.clientX, e.clientY)
    if (point) setDrag({ from: start.from, ...point })
  }

  const handlePointerUp = (e: ReactPointerEvent) => {
    const start = pending.current
    if (!start) return
    if (drag) {
      suppressClick.current = true
      setTimeout(() => { suppressClick.current = false }, 0)
      const point = toBoardPoint(e.clientX, e.clientY)
      const target = point ? squareAt(point.x, point.y) : null
      if (target && target !== start.from && legalMovesFrom(game, start.from).includes(target)) {
        onMove(start.from, target)
        setSelected(null)
      }
    }
    svgRef.current?.releasePointerCapture?.(e.pointerId)
    endDrag()
  }

  const handleClick = (sq: string) => {
    if (suppressClick.current) return
    if (disabled) return
    if (selected && hints.includes(sq)) {
      onMove(selected, sq)
      setSelected(null)
      return
    }
    const piece = game.get(sq as never)
    setSelected(piece && piece.color === game.turn() ? sq : null)
  }

  return (
    <svg
      ref={svgRef}
      viewBox="0 0 80 80"
      role="img"
      aria-label="Scacchiera"
      className="board"
      style={{ touchAction: 'none', userSelect: 'none' }}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={endDrag}
    >
      {squares.map((sq, i) => {
        const x = (i % 8) * 10
        const y = Math.floor(i / 8) * 10
        const dark = (FILES.indexOf(sq[0]) + Number(sq[1])) % 2 === 1
        const occupied = game.get(sq as never)
        const isHint = hints.includes(sq)
        const tint = dark ? LIGHT : DARK
        return (
          <g
            key={sq}
            data-testid={`sq-${sq}`}
            data-hint={String(isHint)}
            onPointerDown={(e) => handlePointerDown(sq, e)}
            onClick={() => handleClick(sq)}
            style={{ cursor: disabled ? 'default' : 'pointer' }}
          >
            <rect x={x} y={y} width={10} height={10} fill={dark ? DARK : LIGHT} />
            {lastMove?.includes(sq) && <rect x={x} y={y} width={10} height={10} fill="#f5c542" opacity={0.45} />}
            {(selected === sq || highlights.includes(sq)) && (
              <rect x={x} y={y} width={10} height={10} fill="#f5c542" opacity={0.7} />
            )}
            {isHint && (occupied
              ? <circle cx={x + 5} cy={y + 5} r={4.4} fill="none" stroke="#1d2a24" strokeOpacity={0.4} strokeWidth={1} />
              : <circle cx={x + 5} cy={y + 5} r={1.8} fill="#1d2a24" opacity={0.4} />)}
            {sq[1] === String(ranks[7]) && (
              <text x={x + 9.4} y={y + 9.2} fontSize={2.3} textAnchor="end" fill={tint} fontWeight={700} pointerEvents="none">{sq[0]}</text>
            )}
            {sq[0] === files[0] && (
              <text x={x + 0.8} y={y + 3} fontSize={2.3} fill={tint} fontWeight={700} pointerEvents="none">{sq[1]}</text>
            )}
          </g>
        )
      })}
      <g pointerEvents="none">
        {pieces.map((p) => {
          const i = squares.indexOf(p.square)
          const x = (i % 8) * 10
          const y = Math.floor(i / 8) * 10
          return (
            <g
              key={p.id}
              className="piece"
              data-testid={`piece-${p.square}`}
              data-piece={p.color + p.type}
              style={{ transform: `translate(${x}px, ${y}px)`, opacity: drag?.from === p.square ? 0.25 : 1 }}
            >
              <g transform="translate(0.5 0.5) scale(0.2)">
                <PieceSvg type={p.type} color={p.color} />
              </g>
            </g>
          )
        })}
      </g>
      {drag && dragged && (
        <g data-testid="drag-piece" pointerEvents="none" className="drag-piece" transform={`translate(${drag.x - 6} ${drag.y - 6.5}) scale(0.267)`}>
          <PieceSvg type={dragged.type} color={dragged.color} />
        </g>
      )}
    </svg>
  )
}
