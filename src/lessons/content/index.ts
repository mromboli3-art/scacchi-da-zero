import type { CourseLesson, Lesson, Level } from '../schema'
import { basics } from './basics'
import { beginnerNew } from './beginner'
import { extra } from './extra'
import { intermediateNew } from './intermediate'
import { more } from './more'

const pool: readonly Lesson[] = [...basics, ...more, ...extra, ...beginnerNew, ...intermediateNew]
const byId = new Map(pool.map((l) => [l.id, l]))

/** Ordine esplicito del percorso, livello per livello. */
const COURSE: Readonly<Record<Level, readonly string[]>> = {
  iniziale: [
    'scacchiera', 'pedone', 'torre', 'alfiere', 'cavallo', 'donna', 're', 'valore',
    'arrocco', 'enpassant', 'promozione', 'scacco', 'matto',
  ],
  beginner: [
    'stallo', 'matto-scala', 'matto-re-torre', 'matto-donna', 'matto-pastore', 'matto-corridoio',
    'forchetta', 'inchiodatura', 'infilata', 'scoperta', 'cambio-vantaggioso',
    'centro', 'sviluppo', 'notazione', 'pedone-passato', 'finale-re-pedone',
  ],
  intermediate: [
    'matto-soffocato', 'matto-arabo', 'matto-anastasia', 'matto-boden', 'batteria', 'scacco-doppio',
    'forchetta-donna', 'trappola-matto-barbiere',
    'colonne-aperte', 'pezzi-non-difesi', 'struttura-pedonale', 'sicurezza-re', 'settima-traversa',
    'avamposto', 'attacco-inchiodato',
    'opposizione', 'torre-dietro-pedone',
    'apertura-italiana', 'difesa-siciliana', 'apertura-spagnola',
  ],
}

export const LEVELS: readonly Level[] = ['iniziale', 'beginner', 'intermediate']

function build(): readonly CourseLesson[] {
  return LEVELS.flatMap((level) =>
    COURSE[level].map((id) => {
      const lesson = byId.get(id)
      if (!lesson) throw new Error(`Lezione mancante: ${id}`)
      return { ...lesson, level }
    }),
  )
}

export const lessons: readonly CourseLesson[] = build()
export const lessonOrder: readonly string[] = lessons.map((l) => l.id)
export const unusedLessonIds: readonly string[] = pool
  .map((l) => l.id)
  .filter((id) => !lessonOrder.includes(id))
