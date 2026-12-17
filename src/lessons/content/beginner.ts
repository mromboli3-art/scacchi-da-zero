import type { Lesson } from '../schema'

const START = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1'

export const beginnerNew: readonly Lesson[] = [
  {
    id: 'notazione', title: 'La notazione algebrica', unit: 'Fondamenti', xp: 15,
    steps: [
      { type: 'text', title: 'Ogni casa ha un nome', body: 'Le colonne sono lettere (a-h), le traverse numeri (1-8). Una mossa si scrive con la lettera del pezzo e la casa di arrivo: in italiano C è cavallo, A alfiere, T torre, D donna, R re. Il pedone non ha lettera.', fen: START },
      { type: 'quiz', prompt: 'In italiano, quale lettera indica il cavallo?', options: ['C', 'A', 'T'], answer: 0 },
      { type: 'quiz', prompt: 'Che cosa significa la mossa "e4"?', options: ['Un pedone va in e4', 'Il re va in e4', 'La donna cattura in e4'], answer: 0, explanation: 'Senza lettera iniziale la mossa è di pedone.', fen: START },
    ],
  },
  {
    id: 'matto-donna', title: 'Matto con la donna', unit: 'Scacco e matto', xp: 25,
    steps: [
      { type: 'text', title: 'La donna e il re lavorano insieme', body: 'La donna da sola non basta: il tuo re deve togliere al re avversario le case di fuga, mentre la donna dà scacco.' },
      { type: 'move', prompt: 'Il tuo re copre g7 e h7. Dai matto con la donna.', fen: '7k/8/6K1/8/8/8/8/Q7 w - - 0 1', goal: 'mate', accept: ['a1a8'], hint: 'Scacco lungo l\'ottava traversa.' },
    ],
  },
  {
    id: 'matto-pastore', title: 'Il matto del pastore', unit: 'Scacco e matto', xp: 25,
    steps: [
      { type: 'text', title: 'Un attacco rapido su f7', body: 'Donna e alfiere puntano insieme f7, il punto più debole del Nero. Se l\'avversario non se ne accorge, è matto in quattro mosse.' },
      { type: 'move', prompt: 'Alfiere in c4 e donna in h5: chiudi la partita.', fen: 'r1bqkb1r/pppp1ppp/2n2n2/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 4 4', goal: 'mate', accept: ['h5f7'], hint: 'La donna cattura il pedone che protegge solo il re.' },
      { type: 'quiz', prompt: 'Come ci si difende da questa minaccia?', options: ['Proteggendo f7 o attaccando la donna', 'Muovendo il re subito', 'Ignorandola'], answer: 0 },
    ],
  },
  {
    id: 'matto-corridoio', title: 'Il matto di corridoio', unit: 'Scacco e matto', xp: 25,
    steps: [
      { type: 'text', title: 'Il re è chiuso dai suoi pedoni', body: 'Un re all\'ultima traversa, con i pedoni davanti, non ha vie di fuga: una torre sulla traversa dà matto. Si evita lasciando una casa libera, il "pertugio".' },
      { type: 'move', prompt: 'Il re nero non ha fughe. Dai matto con la torre.', fen: '6k1/5ppp/8/8/8/8/5PPP/4R1K1 w - - 0 1', goal: 'mate', accept: ['e1e8'], hint: 'Porta la torre sulla colonna aperta fino in fondo.' },
      { type: 'move', prompt: 'Ora giochi il Nero e il Bianco minaccia Te8#. Crea una via di fuga per il re.', fen: '6k1/5ppp/8/8/8/8/5PPP/4R1K1 b - - 0 1', accept: ['h7h6', 'g7g6', 'f7f6', 'f7f5'], orientation: 'black', hint: 'Muovi un pedone davanti al re.' },
    ],
  },
  {
    id: 'cambio-vantaggioso', title: 'Il cambio vantaggioso', unit: 'Tattica', xp: 20,
    steps: [
      { type: 'text', title: 'Dare poco, prendere molto', body: 'Cambiare un pezzo di valore minore con uno di valore maggiore è un guadagno. Un alfiere vale 3, una torre 5: il cambio ti porta +2.' },
      { type: 'move', prompt: 'Cattura la torre con l\'alfiere, anche se il pedone riprenderà.', fen: '4k3/8/8/2p5/1r6/8/3B4/4K3 w - - 0 1', accept: ['d2b4'], hint: 'L\'alfiere guarda la diagonale verso b4.' },
    ],
  },
]
