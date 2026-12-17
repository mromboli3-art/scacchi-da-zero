import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'

vi.mock('./progress/storage', () => ({
  loadProgress: vi.fn(async () => ({ xp: 0, completed: [], streak: 0, lastDay: null })),
  saveProgress: vi.fn(async () => {}),
}))

import App from './App'
import { saveProgress } from './progress/storage'

describe('App', () => {
  it('mostra il percorso con tutte le lezioni sbloccate', async () => {
    render(<App />)
    await waitFor(() => expect(screen.queryByText('Caricamento…')).not.toBeInTheDocument())
    expect(screen.getByRole('button', { name: /La scacchiera/ })).toBeEnabled()
    expect(screen.getByRole('button', { name: /Il pedone$/ })).toBeEnabled()
    expect(screen.getByRole('button', { name: /La partita spagnola/ })).toBeEnabled()
    expect(screen.queryByText('🔒')).not.toBeInTheDocument()
  })

  it('completa una lezione qualsiasi e salva i progressi', async () => {
    render(<App />)
    await waitFor(() => expect(screen.queryByText('Caricamento…')).not.toBeInTheDocument())
    fireEvent.click(screen.getByRole('button', { name: /La scacchiera/ }))
    fireEvent.click(screen.getByText('Avanti'))
    fireEvent.click(screen.getByText('Avanti'))
    fireEvent.click(screen.getByText('Chiara'))
    fireEvent.click(screen.getByText('Avanti'))
    fireEvent.click(screen.getByText('64'))
    fireEvent.click(screen.getByText('Avanti'))
    fireEvent.click(screen.getByText('Continua'))
    expect(saveProgress).toHaveBeenCalled()
    expect(screen.getByText('⭐ 10 XP')).toBeInTheDocument()
  })
})
