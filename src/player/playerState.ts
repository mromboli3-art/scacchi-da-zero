import type { MoveStep } from '../lessons/schema'

export type Feedback = 'idle' | 'correct' | 'wrong'

export interface PlayerState {
  readonly index: number
  readonly total: number
  readonly feedback: Feedback
  readonly mistakes: number
  readonly finished: boolean
}

export type PlayerAction =
  | { readonly type: 'answer'; readonly correct: boolean }
  | { readonly type: 'next' }
  | { readonly type: 'retry' }

export function initialState(total: number): PlayerState {
  return { index: 0, total, feedback: 'idle', mistakes: 0, finished: false }
}

export function checkMove(step: MoveStep, from: string, to: string): boolean {
  return step.accept.includes(`${from}${to}`)
}

export function reduce(state: PlayerState, action: PlayerAction): PlayerState {
  switch (action.type) {
    case 'answer':
      return action.correct
        ? { ...state, feedback: 'correct' }
        : { ...state, feedback: 'wrong', mistakes: state.mistakes + 1 }
    case 'retry':
      return { ...state, feedback: 'idle' }
    case 'next': {
      const index = state.index + 1
      return { ...state, index, feedback: 'idle', finished: index >= state.total }
    }
  }
}
