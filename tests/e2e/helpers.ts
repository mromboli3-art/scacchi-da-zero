import { expect, type Locator, type Page } from '@playwright/test'

export const square = (page: Page, sq: string): Locator => page.getByTestId(`sq-${sq}`)

/** Trascina un pezzo da una casa all'altra con il mouse (eventi pointer reali). */
export async function dragPiece(page: Page, from: string, to: string) {
  const a = await square(page, from).boundingBox()
  const b = await square(page, to).boundingBox()
  if (!a || !b) throw new Error(`Case non trovate: ${from} / ${to}`)
  await page.mouse.move(a.x + a.width / 2, a.y + a.height / 2)
  await page.mouse.down()
  await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2, { steps: 8 })
  await page.mouse.up()
}

export async function tapSquare(page: Page, sq: string) {
  await square(page, sq).click()
}

export async function openLesson(page: Page, title: RegExp) {
  await page.goto('/')
  await page.getByRole('button', { name: title }).click()
  await expect(page.getByRole('progressbar', { name: 'Avanzamento' })).toBeVisible()
}

export async function next(page: Page) {
  await page.getByRole('button', { name: 'Avanti' }).click()
}
