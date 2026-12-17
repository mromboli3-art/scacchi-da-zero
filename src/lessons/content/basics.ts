import type { Lesson } from '../schema'

const START = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1'

export const basics: readonly Lesson[] = [
  {
    id: 'scacchiera',
    title: 'La scacchiera',
    unit: 'Le basi',
    xp: 10,
    steps: [
      { type: 'text', title: 'Otto per otto', body: 'La scacchiera ha 64 case, alternate chiare e scure. Ogni giocatore ha 16 pezzi. Il Bianco muove per primo.', fen: START },
      { type: 'text', title: 'Colonne e traverse', body: 'Le colonne vanno da a ad h, le traverse da 1 a 8. Ogni casa ha un nome: per esempio e4 è la colonna e, traversa 4.', fen: START, highlights: ['e4'] },
      { type: 'quiz', prompt: 'Di che colore è la casa in basso a destra, h1, per il Bianco?', options: ['Chiara', 'Scura'], answer: 0, explanation: 'La casa in basso a destra è sempre chiara.', fen: START },
      { type: 'quiz', prompt: 'Quante case ha la scacchiera?', options: ['32', '64', '81'], answer: 1 },
    ],
  },
  {
    id: 'pedone',
    title: 'Il pedone',
    unit: 'Le basi',
    xp: 15,
    steps: [
      { type: 'text', title: 'Piccolo ma importante', body: 'Il pedone avanza di una casa. Dalla posizione iniziale può farne due. Cattura in diagonale, un passo avanti.' },
      { type: 'move', prompt: 'Avanza il pedone in e2 di due case.', fen: START, accept: ['e2e4'], hint: 'Porta il pedone fino a e4.' },
      { type: 'move', prompt: 'Cattura il pedone nero con il pedone bianco.', fen: '4k3/8/8/3p4/4P3/8/8/4K3 w - - 0 1', accept: ['e4d5'], hint: 'Si cattura in diagonale.' },
    ],
  },
  {
    id: 'torre',
    title: 'La torre',
    unit: 'Le basi',
    xp: 15,
    steps: [
      { type: 'text', title: 'Dritta come una riga', body: 'La torre si muove in orizzontale e in verticale, per quante case libere vuoi.' },
      { type: 'move', prompt: 'Cattura il pedone nero con la torre.', fen: '4k3/8/8/8/p6R/8/8/4K3 w - - 0 1', accept: ['h4a4'], hint: 'Sulla stessa traversa non ci sono ostacoli.' },
      { type: 'quiz', prompt: 'La torre può muoversi in diagonale?', options: ['Sì', 'No'], answer: 1 },
    ],
  },
  {
    id: 'alfiere',
    title: 'L\'alfiere',
    unit: 'Le basi',
    xp: 15,
    steps: [
      { type: 'text', title: 'Solo diagonali', body: 'L\'alfiere si muove in diagonale e resta sempre sullo stesso colore di case.' },
      { type: 'move', prompt: 'Cattura il pedone nero con l\'alfiere.', fen: '4k3/6p1/8/8/8/2B5/8/4K3 w - - 0 1', accept: ['c3g7'], hint: 'Segui la diagonale verso l\'angolo in alto a destra.' },
    ],
  },
]
