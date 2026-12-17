import { expect, test } from '@playwright/test'
import { next, openLesson } from './helpers'

test.describe('percorso', () => {
  test('mostra i tre livelli con i contatori e tutte le lezioni sbloccate', async ({ page }) => {
    await page.goto('/')
    await expect(page.getByText(/Iniziale/)).toBeVisible()
    await expect(page.getByText('0/13')).toBeVisible()
    await expect(page.getByText('0/16')).toBeVisible()
    await expect(page.getByText('0/20')).toBeVisible()
    await expect(page.getByRole('button', { name: /Il pedone$/ })).toBeEnabled()
    await expect(page.getByRole('button', { name: 'La partita spagnola' })).toBeEnabled()
  })

  test('completa "La scacchiera" e conserva i progressi dopo il ricaricamento', async ({ page }) => {
    await openLesson(page, /La scacchiera/)
    await next(page)
    await next(page)
    await page.getByRole('button', { name: 'Chiara', exact: true }).click()
    await expect(page.getByRole('status')).toContainText('Corretto')
    await next(page)
    await page.getByRole('button', { name: '64', exact: true }).click()
    await expect(page.getByRole('status')).toContainText('Corretto')
    await next(page)
    await expect(page.getByRole('heading', { name: 'Lezione completata' })).toBeVisible()
    await page.getByRole('button', { name: 'Continua' }).click()

    await expect(page.getByText('1/13')).toBeVisible()

    await page.reload()
    await expect(page.getByText('1/13')).toBeVisible()
  })

  test('un errore nel quiz mostra il messaggio e permette di riprovare', async ({ page }) => {
    await openLesson(page, /La scacchiera/)
    await next(page)
    await next(page)
    await page.getByRole('button', { name: 'Scura' }).click()
    await expect(page.getByRole('alert')).toContainText('Non è corretto')
    await page.getByRole('button', { name: 'Riprova' }).click()
    await expect(page.getByRole('button', { name: 'Chiara', exact: true })).toBeVisible()
  })

  test('si può uscire dalla lezione', async ({ page }) => {
    await openLesson(page, /La scacchiera/)
    await page.getByRole('button', { name: 'Esci dalla lezione' }).click()
    await expect(page.getByText('0/13')).toBeVisible()
  })
})
