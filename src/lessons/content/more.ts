import type { Lesson } from '../schema'

const START = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1'

export const more: readonly Lesson[] = [
  {
    id: 'cavallo', title: 'Il cavallo', unit: 'Le basi', xp: 15,
    steps: [
      { type: 'text', title: 'Il saltatore', body: 'Il cavallo si muove a "L": due case in una direzione e una di lato. È l\'unico pezzo che può saltare sopra gli altri.' },
      { type: 'move', prompt: 'Cattura il pedone nero con il cavallo.', fen: '4k3/8/8/4p3/8/5N2/8/4K3 w - - 0 1', accept: ['f3e5'], hint: 'Due case in su e una a sinistra.' },
    ],
  },
  {
    id: 'donna', title: 'La donna', unit: 'Le basi', xp: 15,
    steps: [
      { type: 'text', title: 'Il pezzo più forte', body: 'La donna unisce torre e alfiere: si muove in linea retta o in diagonale, per quante case libere vuoi.' },
      { type: 'move', prompt: 'Cattura la torre nera con la donna.', fen: '4k3/8/8/7r/8/8/8/3QK3 w - - 0 1', accept: ['d1h5'], hint: 'Guarda la diagonale che parte da d1.' },
    ],
  },
  {
    id: 're', title: 'Il re', unit: 'Le basi', xp: 15,
    steps: [
      { type: 'text', title: 'Va protetto', body: 'Il re si muove di una sola casa in ogni direzione. Non può mai andare su una casa attaccata. Se il re è perso, la partita è persa.' },
      { type: 'move', prompt: 'Cattura il pedone nero con il re.', fen: 'k7/8/8/8/8/8/4p3/4K3 w - - 0 1', accept: ['e1e2'], hint: 'Il pedone è accanto al re e nessuno lo protegge.' },
    ],
  },
  {
    id: 'valore', title: 'Il valore dei pezzi', unit: 'Le basi', xp: 10,
    steps: [
      { type: 'text', title: 'Un punteggio per orientarsi', body: 'Pedone 1, cavallo 3, alfiere 3, torre 5, donna 9. Il re non ha valore: non si può scambiare.' },
      { type: 'quiz', prompt: 'Cosa conviene di più?', options: ['Dare una torre per un pedone', 'Dare un pedone per una torre', 'È uguale'], answer: 1, explanation: 'Una torre vale 5, un pedone 1.' },
      { type: 'quiz', prompt: 'Quale pezzo vale di più?', options: ['Cavallo', 'Torre', 'Pedone'], answer: 1 },
    ],
  },
  {
    id: 'arrocco', title: 'L\'arrocco', unit: 'Regole speciali', xp: 20,
    steps: [
      { type: 'text', title: 'Due pezzi in una mossa', body: 'Il re si sposta di due case verso una torre e la torre lo salta. Serve che né il re né la torre si siano mai mossi, che non ci siano pezzi in mezzo e che il re non sia sotto scacco.' },
      { type: 'move', prompt: 'Arrocca corto: sposta il re verso la torre di destra.', fen: 'r3k2r/8/8/8/8/8/8/R3K2R w KQkq - 0 1', accept: ['e1g1'], hint: 'Muovi il re di due case a destra.' },
    ],
  },
  {
    id: 'enpassant', title: 'La presa en passant', unit: 'Regole speciali', xp: 20,
    steps: [
      { type: 'text', title: 'Una cattura al volo', body: 'Se un pedone avversario avanza di due case e finisce accanto al tuo, puoi catturarlo come se avesse fatto un solo passo. Ma solo subito dopo la sua mossa.' },
      { type: 'move', prompt: 'Il Nero ha appena giocato d7-d5. Cattura en passant.', fen: '4k3/8/8/3pP3/8/8/8/4K3 w - d6 0 1', accept: ['e5d6'], hint: 'Vai sulla casa che il pedone ha saltato.' },
    ],
  },
  {
    id: 'promozione', title: 'La promozione', unit: 'Regole speciali', xp: 20,
    steps: [
      { type: 'text', title: 'Un pedone che diventa grande', body: 'Quando un pedone arriva all\'ultima traversa si trasforma in donna, torre, alfiere o cavallo, a tua scelta. Quasi sempre conviene la donna.' },
      { type: 'move', prompt: 'Porta il pedone in promozione.', fen: '8/4P3/8/8/8/8/8/k6K w - - 0 1', accept: ['e7e8'], hint: 'Manca una sola casa.' },
    ],
  },
  {
    id: 'scacco', title: 'Lo scacco', unit: 'Scacco e matto', xp: 20,
    steps: [
      { type: 'text', title: 'Il re è attaccato', body: 'Quando un pezzo minaccia il re, è scacco. Chi lo subisce deve subito parare: spostare il re, catturare il pezzo che attacca o mettere qualcosa in mezzo.' },
      { type: 'move', prompt: 'Dai scacco al re nero.', fen: '4k3/8/8/8/8/8/8/R3K3 w - - 0 1', accept: ['a1a8'], hint: 'La torre può arrivare sull\'ottava traversa.' },
    ],
  },
  {
    id: 'matto', title: 'Lo scacco matto', unit: 'Scacco e matto', xp: 25,
    steps: [
      { type: 'text', title: 'Fine della partita', body: 'È scacco matto quando il re è sotto scacco e non c\'è nessun modo di pararlo. Chi dà matto vince.' },
      { type: 'move', prompt: 'Matto in una mossa: il re nero è chiuso dai suoi pedoni.', fen: '6k1/5ppp/8/8/8/8/8/R3K3 w - - 0 1', accept: ['a1a8'], hint: 'Porta la torre sull\'ultima traversa.' },
      { type: 'move', prompt: 'Matto in una mossa con la donna, aiutata dal re.', fen: '7k/8/5K2/8/8/8/8/6Q1 w - - 0 1', accept: ['g1g7'], hint: 'La casa deve essere protetta dal tuo re.' },
    ],
  },
  {
    id: 'stallo', title: 'Lo stallo', unit: 'Scacco e matto', xp: 20,
    steps: [
      { type: 'text', title: 'Attenzione: è patta', body: 'Se chi deve muovere non è sotto scacco ma non ha nessuna mossa legale, è stallo e la partita finisce pari. Non farti sfuggire una vittoria così.' },
      { type: 'quiz', prompt: 'Il Nero muove. Che situazione è?', options: ['Scacco matto', 'Stallo', 'Si può continuare'], answer: 1, explanation: 'Il re nero non è attaccato ma ogni casa è controllata.', fen: '7k/5Q2/6K1/8/8/8/8/8 b - - 0 1' },
    ],
  },
  {
    id: 'forchetta', title: 'La forchetta', unit: 'Tattica', xp: 25,
    steps: [
      { type: 'text', title: 'Due bersagli, una mossa', body: 'Una forchetta attacca due pezzi insieme. L\'avversario ne salva uno e tu catturi l\'altro. Il cavallo è maestro in questo.' },
      { type: 'move', prompt: 'Trova la forchetta: attacca re e torre insieme.', fen: 'r3k3/8/8/3N4/8/8/8/4K3 w - - 0 1', accept: ['d5c7'], hint: 'Cerca la casa da cui il cavallo vede sia e8 sia a8.' },
    ],
  },
  {
    id: 'centro', title: 'Occupa il centro', unit: 'Apertura', xp: 20,
    steps: [
      { type: 'text', title: 'Perché il centro', body: 'Dalle quattro case centrali i tuoi pezzi controllano più case. Le prime mosse spesso spingono un pedone centrale.' },
      { type: 'move', prompt: 'Gioca una prima mossa centrale con un pedone.', fen: START, accept: ['e2e4', 'd2d4'], hint: 'Sono due i pedoni centrali.' },
    ],
  },
  {
    id: 'sviluppo', title: 'Sviluppa i pezzi', unit: 'Apertura', xp: 20,
    steps: [
      { type: 'text', title: 'Fai entrare in gioco i pezzi', body: 'Porta fuori cavalli e alfieri prima di muovere più volte lo stesso pezzo. Un pezzo fermo in casa non aiuta.' },
      { type: 'move', prompt: 'Sviluppa un cavallo verso il centro.', fen: START, accept: ['g1f3', 'b1c3'], hint: 'Un cavallo può andare in f3 o in c3.' },
    ],
  },
]
