import { expect, test, type Page } from '@playwright/test'
import { dragPiece, next, openLesson, square, tapSquare } from './helpers'

/** Apre "Il pedone" (ora sbloccata) e passa al primo esercizio di mossa. */
async function openPawnLesson(page: Page) {
  await openLesson(page, /Il pedone$/)
  await next(page)
}

test.describe('mosse sulla scacchiera', () => {
  test('trascinando e2 su e4 la mossa è accettata', async ({ page, isMobile }) => {
    test.skip(!!isMobile, 'il trascinamento col mouse è coperto dal profilo desktop')
    await openPawnLesson(page)
    await dragPiece(page, 'e2', 'e4')
    await expect(page.getByRole('status')).toContainText('Esatto')
    await expect(page.getByTestId('piece-e4')).toHaveAttribute('data-piece', 'wp')
    await expect(page.getByTestId('piece-e2')).toHaveCount(0)
  })

  test('toccando e2 e poi e4 la mossa è accettata', async ({ page }) => {
    await openPawnLesson(page)
    await tapSquare(page, 'e2')
    await expect(square(page, 'e4')).toHaveAttribute('data-hint', 'true')
    await tapSquare(page, 'e4')
    await expect(page.getByRole('status')).toContainText('Esatto')
    await expect(page.getByTestId('piece-e4')).toHaveAttribute('data-piece', 'wp')
    await expect(page.getByTestId('piece-e2')).toHaveCount(0)
  })

  test('una mossa sbagliata mostra l\'errore e "Riprova" azzera la scacchiera', async ({ page }) => {
    await openPawnLesson(page)
    await tapSquare(page, 'd2')
    await tapSquare(page, 'd4')
    await expect(page.getByRole('alert')).toContainText('Non è questa')
    await expect(page.getByTestId('piece-d2')).toBeVisible()
    await expect(page.getByTestId('piece-d4')).toHaveCount(0)
    await page.getByRole('button', { name: 'Riprova' }).click()
    await expect(page.getByRole('alert')).toHaveCount(0)
  })

  test('rilasciare il pezzo su una casa illegale non muove nulla', async ({ page, isMobile }) => {
    test.skip(!!isMobile, 'il trascinamento col mouse è coperto dal profilo desktop')
    await openPawnLesson(page)
    await dragPiece(page, 'e2', 'e5')
    await expect(page.getByRole('status')).toHaveCount(0)
    await expect(page.getByRole('alert')).toHaveCount(0)
    await expect(page.getByTestId('drag-piece')).toHaveCount(0)
  })
})
