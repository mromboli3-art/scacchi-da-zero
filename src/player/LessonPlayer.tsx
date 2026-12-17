import { useMemo, useReducer, useState } from 'react'
import { Board } from '../board/Board'
import { createGame, tryMove, type Game } from '../engine/game'
import type { Lesson, Step } from '../lessons/schema'
import { Coach } from './Coach'
import { checkMove, initialState, reduce } from './playerState'

const START_FEN = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1'

const stepFen = (step: Step): string => step.fen ?? START_FEN

interface Played {
  readonly game: Game
  readonly from: string
  readonly to: string
}

export interface LessonPlayerProps {
  readonly lesson: Lesson
  readonly onExit: () => void
  readonly onComplete: (mistakes: number) => void
}

export function LessonPlayer({ lesson, onExit, onComplete }: LessonPlayerProps) {
  const [state, dispatch] = useReducer(reduce, lesson.steps.length, initialState)
  const [showHint, setShowHint] = useState(false)
  const [played, setPlayed] = useState<Played | null>(null)
  const step = lesson.steps[Math.min(state.index, lesson.steps.length - 1)]
  const baseGame = useMemo(() => createGame(stepFen(step)), [step])
  const game = played?.game ?? baseGame
  const lastMove = played ? ([played.from, played.to] as const) : undefined

  if (state.finished) {
    return (
      <section className="panel center done-card">
        <div className="trophy" aria-hidden="true">🏆</div>
        <h2>Lezione completata</h2>
        <p>
          {lesson.title}: {state.mistakes === 0 ? 'nessun errore!' : `${state.mistakes} errori`}. <strong>+{lesson.xp} XP</strong>
        </p>
        <button className="primary" onClick={() => onComplete(state.mistakes)}>Continua</button>
      </section>
    )
  }

  const next = () => {
    setShowHint(false)
    setPlayed(null)
    dispatch({ type: 'next' })
  }

  const retry = () => {
    setPlayed(null)
    dispatch({ type: 'retry' })
  }

  const handleMove = (from: string, to: string) => {
    if (step.type !== 'move') return
    const result = tryMove(baseGame, from, to)
    const ok = checkMove(step, from, to) && result.ok
    if (ok && result.ok) setPlayed({ game: result.game, from, to })
    dispatch({ type: 'answer', correct: ok })
  }

  const boardEl =
    step.type === 'move' ? (
      <Board
        key={state.index}
        game={game}
        orientation={step.orientation}
        onMove={handleMove}
        disabled={state.feedback === 'correct'}
        lastMove={lastMove}
      />
    ) : step.fen ? (
      <Board key={state.index} game={game} onMove={() => {}} disabled highlights={step.type === 'text' ? step.highlights : undefined} />
    ) : null

  const message = step.type === 'text' ? step.body : step.prompt

  return (
    <section className="lesson">
      <header className="row">
        <button className="icon-btn" onClick={onExit} aria-label="Esci dalla lezione">✕</button>
        <progress value={state.index} max={state.total} aria-label="Avanzamento" />
      </header>

      <div className={`lesson-layout${boardEl ? '' : ' no-board'}`}>
        <div className="coach-bubble">
          <Coach mood={state.feedback === 'wrong' ? 'oops' : state.feedback === 'correct' ? 'happy' : 'idle'} />
          <div className="bubble">
            {step.type === 'text' && step.title && <h2>{step.title}</h2>}
            <p className="lead">{message}</p>
            {showHint && step.type === 'move' && step.hint && <p className="hint">💡 {step.hint}</p>}
          </div>
        </div>

        {boardEl && <div className="lesson-board">{boardEl}</div>}

        <div className="lesson-actions">
          {step.type === 'quiz' && (
            <div className="options">
              {step.options.map((opt, i) => (
                <button
                  key={opt}
                  disabled={state.feedback === 'correct'}
                  onClick={() => dispatch({ type: 'answer', correct: i === step.answer })}
                >
                  {opt}
                </button>
              ))}
            </div>
          )}
          {step.type === 'move' && step.hint && state.feedback !== 'correct' && (
            <button className="ghost" onClick={() => setShowHint(true)}>Suggerimento</button>
          )}
          {state.feedback === 'wrong' && (
            <div role="alert" className="feedback bad">
              <span>{step.type === 'quiz' ? 'Non è corretto.' : 'Non è questa.'}</span>
              <button onClick={retry}>Riprova</button>
            </div>
          )}
          {state.feedback === 'correct' && (
            <div role="status" className="feedback good">
              <span>{step.type === 'quiz' ? `Corretto! ${step.explanation}` : 'Esatto!'}</span>
              <button className="primary" onClick={next}>Avanti</button>
            </div>
          )}
          {step.type === 'text' && <button className="primary big" onClick={next}>Avanti</button>}
        </div>
      </div>
    </section>
  )
}
