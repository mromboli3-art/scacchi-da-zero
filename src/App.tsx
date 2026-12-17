import { useEffect, useState } from 'react'
import { LEVELS, lessonOrder, lessons } from './lessons/content'
import { LEVEL_LABELS } from './lessons/schema'
import { LessonPlayer } from './player/LessonPlayer'
import { completeLesson, emptyProgress, type Progress } from './progress/progress'
import { loadProgress, saveProgress } from './progress/storage'

const today = () => new Date().toISOString().slice(0, 10)

export default function App() {
  const [progress, setProgress] = useState<Progress>(emptyProgress())
  const [loaded, setLoaded] = useState(false)
  const [activeId, setActiveId] = useState<string | null>(null)

  useEffect(() => {
    loadProgress().then((p) => {
      setProgress(p)
      setLoaded(true)
    })
  }, [])

  const active = lessons.find((l) => l.id === activeId)

  if (active) {
    return (
      <main className="wide">
        <LessonPlayer
          key={active.id}
          lesson={active}
          onExit={() => setActiveId(null)}
          onComplete={() => {
            const next = completeLesson(progress, active.id, active.xp, today())
            setProgress(next)
            void saveProgress(next)
            setActiveId(null)
          }}
        />
      </main>
    )
  }

  const suggested = lessonOrder.find((id) => !progress.completed.includes(id))

  return (
    <main>
      <header className="top">
        <div>
          <h1><span aria-hidden="true">♞</span> Scacchi da zero</h1>
          <p className="tagline">Impara a giocare, una lezione alla volta. Scegli quella che vuoi.</p>
        </div>
        <p className="stats" aria-live="polite">
          <span className="chip">⭐ {progress.xp} XP</span>
          <span className="chip">🔥 serie di {progress.streak} {progress.streak === 1 ? 'giorno' : 'giorni'}</span>
        </p>
      </header>
      {!loaded && <p>Caricamento…</p>}
      {LEVELS.map((level) => {
        const inLevel = lessons.filter((l) => l.level === level)
        const done = inLevel.filter((l) => progress.completed.includes(l.id)).length
        const units = [...new Set(inLevel.map((l) => l.unit))]
        return (
          <section key={level} aria-labelledby={`level-${level}`} className="level">
            <div className="level-head">
              <h2 id={`level-${level}`}>
                {LEVEL_LABELS[level]} <small>{done}/{inLevel.length}</small>
              </h2>
              <progress value={done} max={inLevel.length} aria-hidden="true" />
            </div>
            {units.map((unit) => (
              <div key={unit}>
                <h3>{unit}</h3>
                <ul className="path">
                  {inLevel.filter((l) => l.unit === unit).map((l) => {
                    const isDone = progress.completed.includes(l.id)
                    return (
                      <li key={l.id}>
                        <button
                          onClick={() => setActiveId(l.id)}
                          aria-label={l.title}
                          className={`lesson${isDone ? ' done' : ''}${l.id === suggested ? ' suggested' : ''}`}
                        >
                          <span className="badge" aria-hidden="true">{isDone ? '✓' : l.id === suggested ? '★' : '▶'}</span>
                          <span className="lesson-title">{l.title}</span>
                          <span className="xp">{l.xp} XP</span>
                        </button>
                      </li>
                    )
                  })}
                </ul>
              </div>
            ))}
          </section>
        )
      })}
    </main>
  )
}
