import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { Board } from './Board'
import { createGame } from '../engine/game'

describe('Board', () => {
  it('mostra 64 caselle', () => {
    render(<Board game={createGame()} onMove={() => {}} />)
    expect(screen.getAllByTestId(/^sq-/)).toHaveLength(64)
  })

  it('evidenzia le destinazioni legali dopo aver selezionato un pezzo', () => {
    render(<Board game={createGame()} onMove={() => {}} />)
    fireEvent.click(screen.getByTestId('sq-e2'))
    expect(screen.getByTestId('sq-e3').getAttribute('data-hint')).toBe('true')
    expect(screen.getByTestId('sq-e4').getAttribute('data-hint')).toBe('true')
    expect(screen.getByTestId('sq-e5').getAttribute('data-hint')).toBe('false')
  })

  it('chiama onMove con from/to al secondo tocco', () => {
    const onMove = vi.fn()
    render(<Board game={createGame()} onMove={onMove} />)
    fireEvent.click(screen.getByTestId('sq-e2'))
    fireEvent.click(screen.getByTestId('sq-e4'))
    expect(onMove).toHaveBeenCalledWith('e2', 'e4')
  })

  it('non reagisce se disabilitata', () => {
    const onMove = vi.fn()
    render(<Board game={createGame()} onMove={onMove} disabled />)
    fireEvent.click(screen.getByTestId('sq-e2'))
    fireEvent.click(screen.getByTestId('sq-e4'))
    expect(onMove).not.toHaveBeenCalled()
  })

  it('ruota la scacchiera per il Nero', () => {
    render(<Board game={createGame()} onMove={() => {}} orientation="black" />)
    expect(screen.getAllByTestId(/^sq-/)[0].getAttribute('data-testid')).toBe('sq-h1')
  })

  describe('trascinamento', () => {
    // Scacchiera 800x800 a (0,0): ogni casa misura 100px, a8 in alto a sinistra.
    const center = (sq: string) => ({
      clientX: ('abcdefgh'.indexOf(sq[0]) + 0.5) * 100,
      clientY: (8 - Number(sq[1]) + 0.5) * 100,
    })

    const setup = (props: Partial<React.ComponentProps<typeof Board>> = {}) => {
      const onMove = vi.fn()
      render(<Board game={createGame()} onMove={onMove} {...props} />)
      const svg = screen.getByRole('img', { name: 'Scacchiera' })
      svg.getBoundingClientRect = () =>
        ({ left: 0, top: 0, width: 800, height: 800, right: 800, bottom: 800, x: 0, y: 0, toJSON: () => ({}) }) as DOMRect
      return { svg, onMove }
    }

    const drag = (svg: Element, from: string, to: string) => {
      fireEvent.pointerDown(screen.getByTestId(`sq-${from}`), { pointerId: 1, ...center(from) })
      fireEvent.pointerMove(svg, { pointerId: 1, ...center(to) })
      fireEvent.pointerUp(svg, { pointerId: 1, ...center(to) })
    }

    it('trascina un pezzo su una casa legale', () => {
      const { svg, onMove } = setup()
      drag(svg, 'e2', 'e4')
      expect(onMove).toHaveBeenCalledTimes(1)
      expect(onMove).toHaveBeenCalledWith('e2', 'e4')
    })

    it('ignora il rilascio su una casa non legale', () => {
      const { svg, onMove } = setup()
      drag(svg, 'e2', 'e5')
      expect(onMove).not.toHaveBeenCalled()
    })

    it('mostra il pezzo trascinato sotto il puntatore', () => {
      const { svg } = setup()
      fireEvent.pointerDown(screen.getByTestId('sq-e2'), { pointerId: 1, ...center('e2') })
      fireEvent.pointerMove(svg, { pointerId: 1, ...center('e4') })
      expect(screen.getByTestId('drag-piece')).toBeInTheDocument()
      fireEvent.pointerUp(svg, { pointerId: 1, ...center('e4') })
      expect(screen.queryByTestId('drag-piece')).not.toBeInTheDocument()
    })

    it('un tocco senza movimento non è un trascinamento e resta selezionato', () => {
      const { svg, onMove } = setup()
      fireEvent.pointerDown(screen.getByTestId('sq-e2'), { pointerId: 1, ...center('e2') })
      fireEvent.pointerUp(svg, { pointerId: 1, ...center('e2') })
      fireEvent.click(screen.getByTestId('sq-e2'))
      expect(onMove).not.toHaveBeenCalled()
      expect(screen.getByTestId('sq-e4').getAttribute('data-hint')).toBe('true')
    })

    it('dopo un trascinamento il click successivo non fa una seconda mossa', () => {
      const { svg, onMove } = setup()
      drag(svg, 'e2', 'e4')
      fireEvent.click(screen.getByTestId('sq-e4'))
      expect(onMove).toHaveBeenCalledTimes(1)
    })

    it('non trascina i pezzi dell\'avversario né se disabilitata', () => {
      const a = setup()
      drag(a.svg, 'e7', 'e5')
      expect(a.onMove).not.toHaveBeenCalled()
    })

    it('non reagisce al trascinamento se disabilitata', () => {
      const { svg, onMove } = setup({ disabled: true })
      drag(svg, 'e2', 'e4')
      expect(onMove).not.toHaveBeenCalled()
    })

    it('funziona anche con la scacchiera ruotata per il Nero', () => {
      const onMove = vi.fn()
      render(<Board game={createGame('4k3/8/8/8/8/8/4P3/4K3 b - - 0 1')} onMove={onMove} orientation="black" />)
      expect(onMove).not.toHaveBeenCalled()
      const svg = screen.getByRole('img', { name: 'Scacchiera' })
      svg.getBoundingClientRect = () =>
        ({ left: 0, top: 0, width: 800, height: 800, right: 800, bottom: 800, x: 0, y: 0, toJSON: () => ({}) }) as DOMRect
      // Re nero in e8: con orientamento nero compare in basso, colonna 'd' (indice 3), riga 7.
      fireEvent.pointerDown(screen.getByTestId('sq-e8'), { pointerId: 1, clientX: 350, clientY: 750 })
      fireEvent.pointerMove(svg, { pointerId: 1, clientX: 350, clientY: 650 })
      fireEvent.pointerUp(svg, { pointerId: 1, clientX: 350, clientY: 650 })
      expect(onMove).toHaveBeenCalledWith('e8', 'e7')
    })

    it('annulla il trascinamento su pointercancel', () => {
      const { svg, onMove } = setup()
      fireEvent.pointerDown(screen.getByTestId('sq-e2'), { pointerId: 1, ...center('e2') })
      fireEvent.pointerMove(svg, { pointerId: 1, ...center('e4') })
      fireEvent.pointerCancel(svg, { pointerId: 1 })
      expect(screen.queryByTestId('drag-piece')).not.toBeInTheDocument()
      expect(onMove).not.toHaveBeenCalled()
    })
  })
})
