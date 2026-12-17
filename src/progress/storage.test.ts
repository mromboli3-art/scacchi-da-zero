import { beforeEach, describe, expect, it, vi } from 'vitest'

const store = new Map<string, unknown>()
vi.mock('idb-keyval', () => ({
  get: vi.fn(async (k: string) => store.get(k)),
  set: vi.fn(async (k: string, v: unknown) => void store.set(k, v)),
}))

import { loadProgress, saveProgress } from './storage'
import { emptyProgress } from './progress'

describe('storage', () => {
  beforeEach(() => store.clear())

  it('restituisce progressi vuoti se non c\'è nulla', async () => {
    expect(await loadProgress()).toEqual(emptyProgress())
  })

  it('salva e ricarica i progressi', async () => {
    const p = { xp: 30, completed: ['a'], streak: 2, lastDay: '2026-01-02' }
    await saveProgress(p)
    expect(await loadProgress()).toEqual(p)
  })
})
