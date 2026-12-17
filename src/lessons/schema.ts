export interface TextStep {
  readonly type: 'text'
  readonly title?: string
  readonly body: string
  /** Posizione opzionale da mostrare insieme al testo. */
  readonly fen?: string
  readonly highlights?: readonly string[]
}

export interface MoveStep {
  readonly type: 'move'
  readonly prompt: string
  readonly fen: string
  /** Mosse accettate, nel formato "e2e4". */
  readonly accept: readonly string[]
  readonly hint?: string
  readonly orientation?: 'white' | 'black'
  /** Se presente, ogni mossa accettata deve ottenere questo risultato. */
  readonly goal?: 'mate' | 'check'
}

export interface QuizStep {
  readonly type: 'quiz'
  readonly prompt: string
  readonly options: readonly string[]
  readonly answer: number
  readonly explanation?: string
  readonly fen?: string
}

export type Step = TextStep | MoveStep | QuizStep

export interface Lesson {
  readonly id: string
  readonly title: string
  readonly unit: string
  readonly xp: number
  readonly steps: readonly Step[]
}

export type Level = 'iniziale' | 'beginner' | 'intermediate'

export const LEVEL_LABELS: Readonly<Record<Level, string>> = {
  iniziale: 'Iniziale',
  beginner: 'Beginner',
  intermediate: 'Intermediate',
}

/** Lezione inserita nel percorso, con il suo livello. */
export type CourseLesson = Lesson & { readonly level: Level }
