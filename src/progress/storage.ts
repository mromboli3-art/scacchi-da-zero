import { get, set } from 'idb-keyval'
import { emptyProgress, type Progress } from './progress'

const KEY = 'progress-v1'

export async function loadProgress(): Promise<Progress> {
  try {
    return (await get<Progress>(KEY)) ?? emptyProgress()
  } catch {
    return emptyProgress()
  }
}

export async function saveProgress(p: Progress): Promise<void> {
  try {
    await set(KEY, p)
  } catch (error) {
    console.error('Salvataggio dei progressi non riuscito:', error)
  }
}
