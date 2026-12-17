export interface Progress {
  readonly xp: number
  readonly completed: readonly string[]
  readonly streak: number
  readonly lastDay: string | null
}

export function emptyProgress(): Progress {
  return { xp: 0, completed: [], streak: 0, lastDay: null }
}

const DAY_MS = 86_400_000

function nextStreak(p: Progress, today: string): number {
  if (p.lastDay === today) return p.streak
  if (p.lastDay && Date.parse(today) - Date.parse(p.lastDay) === DAY_MS) return p.streak + 1
  return 1
}

export function completeLesson(p: Progress, id: string, xp: number, today: string): Progress {
  const already = p.completed.includes(id)
  return {
    xp: already ? p.xp : p.xp + xp,
    completed: already ? p.completed : [...p.completed, id],
    streak: nextStreak(p, today),
    lastDay: today,
  }
}
