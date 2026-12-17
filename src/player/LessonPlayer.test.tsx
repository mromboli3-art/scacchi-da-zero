import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { LessonPlayer } from './LessonPlayer'
import type { Lesson } from '../lessons/schema'

const lesson: Lesson = {
  id: 't', title: 'Prova', unit: 'U', xp: 10,
  steps: [
    { type: 'text', title: 'Intro', body: 'Benvenuto' },
    { type: 'move', prompt: 'Muovi e4', fen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1', accept: ['e2e4'], hint: 'Pedone di re' },
    { type: 'quiz', prompt: 'Quante case?', options: ['32', '64'], answer: 1, explanation: 'Sono 64.' },
  ],
}

describe('LessonPlayer', () => {
  it('percorre testo, mossa e quiz fino al completamento', () => {
    const onComplete = vi.fn()
    render(<LessonPlayer lesson={lesson} onExit={() => {}} onComplete={onComplete} />)
    fireEvent.click(screen.getByText('Avanti'))

    fireEvent.click(screen.getByTestId('sq-d2'))
    fireEvent.click(screen.getByTestId('sq-d4'))
    expect(screen.getByRole('alert')).toBeInTheDocument()
    fireEvent.click(screen.getByText('Riprova'))

    fireEvent.click(screen.getByText('Suggerimento'))
    expect(screen.getByText(/Pedone di re/)).toBeInTheDocument()
    fireEvent.click(screen.getByTestId('sq-e2'))
    fireEvent.click(screen.getByTestId('sq-e4'))
    expect(screen.getByRole('status')).toHaveTextContent('Esatto')
    fireEvent.click(screen.getByText('Avanti'))

    fireEvent.click(screen.getByText('32'))
    expect(screen.getByRole('alert')).toBeInTheDocument()
    fireEvent.click(screen.getByText('Riprova'))
    fireEvent.click(screen.getByText('64'))
    expect(screen.getByRole('status')).toHaveTextContent('Sono 64.')
    fireEvent.click(screen.getByText('Avanti'))

    expect(screen.getByText('Lezione completata')).toBeInTheDocument()
    fireEvent.click(screen.getByText('Continua'))
    expect(onComplete).toHaveBeenCalledWith(2)
  })

  it('dopo una mossa corretta il pezzo resta sulla casa di arrivo', () => {
    render(<LessonPlayer lesson={lesson} onExit={() => {}} onComplete={() => {}} />)
    fireEvent.click(screen.getByText('Avanti'))
    expect(screen.getByTestId('piece-e2')).toHaveAttribute('data-piece', 'wp')
    fireEvent.click(screen.getByTestId('sq-e2'))
    fireEvent.click(screen.getByTestId('sq-e4'))
    expect(screen.getByTestId('piece-e4')).toHaveAttribute('data-piece', 'wp')
    expect(screen.queryByTestId('piece-e2')).not.toBeInTheDocument()
  })

  it('dopo una mossa sbagliata il pezzo torna al suo posto', () => {
    render(<LessonPlayer lesson={lesson} onExit={() => {}} onComplete={() => {}} />)
    fireEvent.click(screen.getByText('Avanti'))
    fireEvent.click(screen.getByTestId('sq-d2'))
    fireEvent.click(screen.getByTestId('sq-d4'))
    expect(screen.getByTestId('piece-d2')).toBeInTheDocument()
    expect(screen.queryByTestId('piece-d4')).not.toBeInTheDocument()
  })

  it('permette di uscire', () => {
    const onExit = vi.fn()
    render(<LessonPlayer lesson={lesson} onExit={onExit} onComplete={() => {}} />)
    fireEvent.click(screen.getByLabelText('Esci dalla lezione'))
    expect(onExit).toHaveBeenCalled()
  })
})
