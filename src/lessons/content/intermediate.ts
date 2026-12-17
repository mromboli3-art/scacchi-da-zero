import type { Lesson } from '../schema'

export const intermediateNew: readonly Lesson[] = [
  {
    id: 'matto-anastasia', title: 'Il matto di Anastasia', unit: 'Tattica', xp: 30,
    steps: [
      { type: 'text', title: 'Cavallo e torre sul bordo', body: 'Il cavallo toglie al re le case di fuga, un suo pedone gli chiude la strada e la torre dà matto lungo la colonna.' },
      { type: 'move', prompt: 'Dai matto con la torre sulla colonna h.', fen: '8/4N1pk/8/8/8/8/8/K2R4 w - - 0 1', goal: 'mate', accept: ['d1h1'], hint: 'La torre va sulla colonna del re.' },
    ],
  },
  {
    id: 'matto-boden', title: 'Il matto di Boden', unit: 'Tattica', xp: 30,
    steps: [
      { type: 'text', title: 'Due alfieri incrociati', body: 'Due alfieri su diagonali che si incrociano coprono le case attorno al re arroccato lungo, mentre i suoi pezzi lo ostacolano.' },
      { type: 'move', prompt: 'Dai matto spostando l\'alfiere in c4.', fen: '2kr4/3p4/8/8/2B2B2/8/8/4K3 w - - 0 1', goal: 'mate', accept: ['c4a6'], hint: 'Scacco da a6.' },
    ],
  },
  {
    id: 'batteria', title: 'La batteria donna e alfiere', unit: 'Tattica', xp: 30,
    steps: [
      { type: 'text', title: 'Due pezzi sulla stessa diagonale', body: 'L\'alfiere sta dietro la donna e la sostiene: la donna può catturare in prima linea, protetta, e minacciare il matto in h7.' },
      { type: 'move', prompt: 'Cattura h7 e dai matto.', fen: '5rk1/5ppp/8/8/8/3Q4/8/1B2K3 w - - 0 1', goal: 'mate', accept: ['d3h7'], hint: 'Segui la diagonale con la donna.' },
    ],
  },
  {
    id: 'scacco-doppio', title: 'Lo scacco doppio', unit: 'Tattica', xp: 30,
    steps: [
      { type: 'text', title: 'Due scacchi insieme', body: 'Si dà scacco con due pezzi contemporaneamente: non si può parare con una cattura o un blocco, il re deve muoversi.' },
      { type: 'move', prompt: 'Scopri la torre e dai scacco anche con il cavallo: matto.', fen: '3qkb2/3p1pp1/8/8/4N3/8/8/4R1K1 w - - 0 1', goal: 'mate', accept: ['e4d6', 'e4f6'], hint: 'Il cavallo deve lasciare la colonna e.' },
    ],
  },
  {
    id: 'forchetta-donna', title: 'La forchetta di donna', unit: 'Tattica', xp: 30,
    steps: [
      { type: 'text', title: 'Scacco e attacco', body: 'Con uno scacco al re puoi anche attaccare un altro pezzo: l\'avversario deve parare lo scacco e perde il bersaglio.' },
      { type: 'move', prompt: 'Dai scacco in modo da attaccare anche la torre in a8.', fen: 'r5k1/6pp/8/8/8/8/8/3Q2K1 w - - 0 1', goal: 'check', accept: ['d1d5'], hint: 'Cerca una casa da cui la donna guardi sia il re sia la torre lungo la stessa diagonale.' },
    ],
  },
  {
    id: 'settima-traversa', title: 'La torre sulla settima', unit: 'Strategia', xp: 25,
    steps: [
      { type: 'text', title: 'Una torre in profondità', body: 'Una torre sulla settima traversa attacca i pedoni nemici ancora in casa e blocca il re all\'ultima riga.' },
      { type: 'move', prompt: 'Porta la torre sulla settima traversa.', fen: '6k1/pp3ppp/8/8/8/8/8/3RK3 w - - 0 1', accept: ['d1d7'], hint: 'Usa la colonna d, libera.' },
    ],
  },
  {
    id: 'avamposto', title: 'L\'avamposto del cavallo', unit: 'Strategia', xp: 25,
    steps: [
      { type: 'text', title: 'Una casa che nessun pedone può attaccare', body: 'Un cavallo protetto da un tuo pedone, su una casa che i pedoni avversari non possono più colpire, è difficile da cacciare.' },
      { type: 'move', prompt: 'Porta il cavallo su e5, protetto dal pedone d4.', fen: '4k3/pp4pp/8/8/3P4/5N2/PPP3PP/4K3 w - - 0 1', accept: ['f3e5'], hint: 'Un salto in avanti.' },
    ],
  },
  {
    id: 'attacco-inchiodato', title: 'Attacca il pezzo inchiodato', unit: 'Strategia', xp: 25,
    steps: [
      { type: 'text', title: 'Un pezzo che non può scappare', body: 'Un pezzo inchiodato non può spostarsi: attaccalo con un pedone e lo vinci.' },
      { type: 'move', prompt: 'Il cavallo in c6 è inchiodato. Attaccalo con un pedone.', fen: '4k3/8/2n5/1B6/3P4/8/8/4K3 w - - 0 1', accept: ['d4d5'], hint: 'Un pedone cattura in diagonale.' },
    ],
  },
  {
    id: 'opposizione', title: 'L\'opposizione', unit: 'Finali', xp: 25,
    steps: [
      { type: 'text', title: 'Re contro re', body: 'I due re si fronteggiano sulla stessa colonna con una sola casa in mezzo. Ha l\'opposizione chi NON deve muovere: l\'altro re deve cedere terreno.' },
      { type: 'quiz', prompt: 'Chi ha l\'opposizione?', options: ['Chi deve muovere', 'Chi non deve muovere', 'Il re più vicino al centro'], answer: 1, explanation: 'Se tocca a te muovere, sei tu a dover lasciare la casa.' },
    ],
  },
  {
    id: 'torre-dietro-pedone', title: 'La torre dietro il pedone', unit: 'Finali', xp: 25,
    steps: [
      { type: 'text', title: 'La regola di Tarrasch', body: 'Nei finali di torre, metti la torre dietro il pedone passato: la tua, per sostenerlo; quella avversaria, per fermarlo.' },
      { type: 'quiz', prompt: 'Dove si mette la torre rispetto a un pedone passato?', options: ['Davanti al pedone', 'Dietro al pedone', 'Lontano, all\'altro lato'], answer: 1 },
    ],
  },
  {
    id: 'apertura-spagnola', title: 'La partita spagnola', unit: 'Aperture', xp: 30,
    steps: [
      { type: 'text', title: 'Pressione sul difensore del centro', body: 'L\'alfiere va in b5 e attacca il cavallo che difende il pedone e5. È una delle aperture più giocate di sempre.' },
      { type: 'move', prompt: 'Muovi il pedone di re.', fen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1', accept: ['e2e4'] },
      { type: 'move', prompt: 'Sviluppa il cavallo di re.', fen: 'rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2', accept: ['g1f3'] },
      { type: 'move', prompt: 'Attacca il difensore del pedone e5.', fen: 'r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3', accept: ['f1b5'], hint: 'L\'alfiere va in b5.' },
    ],
  },
]
