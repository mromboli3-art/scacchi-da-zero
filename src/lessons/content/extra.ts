import type { Lesson } from '../schema'

export const extra: readonly Lesson[] = [
  // ---- Principiante: scacco e matto
  {
    id: 'matto-scala', title: 'Il matto della scala', unit: 'Scacco e matto', xp: 25,
    steps: [
      { type: 'text', title: 'Due torri in squadra', body: 'Una torre taglia una traversa e il re non può attraversarla. L\'altra torre dà scacco sulla traversa successiva. Così le torri "salgono" come i pioli di una scala.' },
      { type: 'move', prompt: 'La torre in a7 controlla la settima traversa. Dai matto con l\'altra.', fen: '7k/R7/8/8/8/8/8/1R2K3 w - - 0 1', goal: 'mate', accept: ['b1b8'], hint: 'Porta la torre sull\'ottava traversa.' },
    ],
  },
  {
    id: 'matto-re-torre', title: 'Re e torre contro re', unit: 'Scacco e matto', xp: 25,
    steps: [
      { type: 'text', title: 'Il re aiuta', body: 'Con una sola torre serve il tuo re: lo porti di fronte al re avversario, tenendo una casa di distanza. La torre poi dà scacco sul bordo.' },
      { type: 'move', prompt: 'Il re bianco blocca le case di fuga. Dai matto con la torre.', fen: '7k/8/6K1/8/8/8/8/R7 w - - 0 1', goal: 'mate', accept: ['a1a8'], hint: 'Scacco sull\'ottava traversa.' },
    ],
  },
  // ---- Principiante: tattica
  {
    id: 'inchiodatura', title: 'L\'inchiodatura', unit: 'Tattica', xp: 25,
    steps: [
      { type: 'text', title: 'Un pezzo che non può muoversi', body: 'Un pezzo è inchiodato se, spostandolo, scopri il tuo re a uno scacco. In quel caso la mossa è illegale e il pezzo resta fermo.' },
      { type: 'move', prompt: 'Inchioda il cavallo nero al suo re.', fen: '4k3/8/2n5/8/8/8/8/4KB2 w - - 0 1', accept: ['f1b5'], hint: 'L\'alfiere deve guardare la diagonale che arriva fino a e8.' },
      { type: 'quiz', prompt: 'Un pezzo inchiodato al re può muoversi?', options: ['Sì, sempre', 'No, la mossa sarebbe illegale', 'Solo se cattura'], answer: 1, explanation: 'Un pezzo inchiodato contro il re non può lasciare la linea.' },
    ],
  },
  {
    id: 'infilata', title: 'L\'infilata', unit: 'Tattica', xp: 25,
    steps: [
      { type: 'text', title: 'Il contrario dell\'inchiodatura', body: 'Attacchi un pezzo di valore: quando si sposta, catturi quello che c\'è dietro.' },
      { type: 'move', prompt: 'Dai scacco al re in modo da attaccare anche la donna dietro di lui.', fen: 'q7/8/8/k7/8/8/8/1R2K3 w - - 0 1', goal: 'check', accept: ['b1a1'], hint: 'La donna è sulla stessa colonna del re.' },
    ],
  },
  {
    id: 'scoperta', title: 'L\'attacco di scoperta', unit: 'Tattica', xp: 25,
    steps: [
      { type: 'text', title: 'Muovi un pezzo, ne attacchi due', body: 'Sposti un pezzo e liberi la linea di uno dietro di lui. Se la mossa del primo pezzo crea una minaccia, l\'avversario ne deve parare due.' },
      { type: 'move', prompt: 'Cattura la donna con il cavallo: scopri anche la torre sul re.', fen: '4k3/8/3q4/8/4N3/8/8/4R1K1 w - - 0 1', goal: 'check', accept: ['e4d6'], hint: 'Il cavallo cattura e scopre la colonna e.' },
    ],
  },
  // ---- Finali
  {
    id: 'pedone-passato', title: 'Il pedone passato', unit: 'Finali', xp: 20,
    steps: [
      { type: 'text', title: 'Nessuno lo ferma', body: 'Un pedone è passato se davanti a lui, e sulle colonne vicine, non ci sono pedoni avversari. È pericoloso perché può correre fino alla promozione.' },
      { type: 'quiz', prompt: 'Quando un pedone si dice passato?', options: ['Quando ha già mosso', 'Quando nessun pedone avversario può fermarlo', 'Quando è protetto da un pezzo'], answer: 1 },
    ],
  },
  {
    id: 'finale-re-pedone', title: 'Re e pedone contro re', unit: 'Finali', xp: 25,
    steps: [
      { type: 'text', title: 'Il re davanti al pedone', body: 'Per vincere servono il re davanti al proprio pedone e un po\' di precisione. Con il re sulla sesta traversa, davanti al pedone, la vittoria è sicura.' },
      { type: 'move', prompt: 'Tocca a te: manda il re di lato, davanti al pedone, per forzare la promozione.', fen: '4k3/8/4K3/4P3/8/8/8/8 w - - 0 1', accept: ['e6d6', 'e6f6'], hint: 'Il re deve restare sulla sesta traversa, accanto alla colonna del pedone.' },
    ],
  },
  // ---- Intermedio: tattica
  {
    id: 'matto-soffocato', title: 'Il matto soffocato', unit: 'Tattica', xp: 30,
    steps: [
      { type: 'text', title: 'Il re è chiuso dai suoi pezzi', body: 'Un cavallo dà scacco e il re non può muoversi perché le sue case sono occupate da pezzi suoi. Il cavallo è l\'unico pezzo che non si può bloccare.' },
      { type: 'move', prompt: 'Matto in una mossa.', fen: '6rk/6pp/8/6N1/8/8/8/6K1 w - - 0 1', goal: 'mate', accept: ['g5f7'], hint: 'Il cavallo deve attaccare h8.' },
    ],
  },
  {
    id: 'matto-arabo', title: 'Il matto arabo', unit: 'Tattica', xp: 30,
    steps: [
      { type: 'text', title: 'Cavallo e torre', body: 'La torre dà matto sulla settima traversa e il cavallo la protegge, togliendo al re la casa di fuga.' },
      { type: 'move', prompt: 'Dai matto con la torre, protetta dal cavallo.', fen: '7k/R7/5N2/8/8/8/8/6K1 w - - 0 1', goal: 'mate', accept: ['a7h7'], hint: 'La casa deve essere difesa dal cavallo in f6.' },
    ],
  },
  {
    id: 'trappola-matto-barbiere', title: 'Difenditi dal matto della donna', unit: 'Tattica', xp: 30,
    steps: [
      { type: 'text', title: 'La minaccia su f7', body: 'La casa f7 è il punto debole del Nero all\'inizio: è difesa solo dal re. Se il Bianco porta donna e alfiere a puntarla, può essere matto.' },
      { type: 'move', prompt: 'Il Bianco minaccia Dxf7#. Difendi f7 senza perdere tempo.', fen: 'r1bqkbnr/pppp1ppp/2n5/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR b KQkq - 3 3', accept: ['d8e7', 'g7g6', 'd8f6'], orientation: 'black', hint: 'Una mossa di donna o un pedone che attacca la donna avversaria.' },
      { type: 'quiz', prompt: 'Perché Cf6 sarebbe stato un errore?', options: ['Perde un pedone', 'Dxf7 è matto', 'Il cavallo resta inchiodato'], answer: 1, explanation: 'Il cavallo toglie al re la casa f6 e la donna dà matto.' },
    ],
  },
  // ---- Intermedio: strategia
  {
    id: 'colonne-aperte', title: 'Le colonne aperte', unit: 'Strategia', xp: 25,
    steps: [
      { type: 'text', title: 'Autostrade per le torri', body: 'Una colonna senza pedoni è aperta. Le torri lì sono forti: possono entrare nel campo avversario.' },
      { type: 'move', prompt: 'Metti la torre su una colonna aperta.', fen: '4k3/8/8/8/8/8/PP3PPP/R3K3 w - - 0 1', accept: ['a1c1', 'a1d1'], hint: 'Cerca una colonna senza pedoni bianchi né neri.' },
    ],
  },
  {
    id: 'pezzi-non-difesi', title: 'Pezzi non difesi', unit: 'Strategia', xp: 25,
    steps: [
      { type: 'text', title: 'Prima di catturare, guarda', body: 'Prima di prendere un pezzo chiediti: è difeso? Se lo è, il cambio potrebbe non convenirti. Se non lo è, guadagni materiale gratis.' },
      { type: 'move', prompt: 'Cattura il pezzo che nessuno protegge.', fen: '4k3/8/3p4/4b1n1/8/5N2/8/4K3 w - - 0 1', accept: ['f3g5'], hint: 'L\'alfiere è difeso dal pedone, il cavallo no.' },
    ],
  },
  {
    id: 'struttura-pedonale', title: 'La struttura dei pedoni', unit: 'Strategia', xp: 20,
    steps: [
      { type: 'text', title: 'I pedoni non tornano indietro', body: 'Pedoni doppiati (sulla stessa colonna) e isolati (senza vicini) sono deboli. Una buona struttura è una forza durevole.' },
      { type: 'quiz', prompt: 'Cosa sono i pedoni doppiati?', options: ['Due pedoni sulla stessa colonna', 'Due pedoni vicini', 'Un pedone protetto da due pezzi'], answer: 0 },
      { type: 'quiz', prompt: 'Perché un pedone isolato è debole?', options: ['Non può muoversi', 'Nessun pedone amico lo può difendere', 'Vale zero punti'], answer: 1 },
    ],
  },
  {
    id: 'sicurezza-re', title: 'La sicurezza del re', unit: 'Strategia', xp: 20,
    steps: [
      { type: 'text', title: 'Arrocca presto', body: 'Un re al centro è un bersaglio. L\'arrocco lo mette al riparo dietro i pedoni e porta la torre in gioco.' },
      { type: 'quiz', prompt: 'Quando conviene arroccare?', options: ['Il prima possibile, dopo lo sviluppo dei pezzi minori', 'Mai, il re è più utile al centro', 'Solo nel finale'], answer: 0 },
    ],
  },
  // ---- Intermedio: aperture
  {
    id: 'apertura-italiana', title: 'La partita italiana', unit: 'Aperture', xp: 30,
    steps: [
      { type: 'text', title: 'Una classica d\'apertura', body: 'Il Bianco occupa il centro, sviluppa il cavallo e punta l\'alfiere su f7. È una delle aperture più antiche e istruttive.' },
      { type: 'move', prompt: 'Muovi il pedone di re.', fen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1', accept: ['e2e4'] },
      { type: 'move', prompt: 'Il Nero ha risposto e5. Sviluppa il cavallo di re attaccando il pedone.', fen: 'rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2', accept: ['g1f3'] },
      { type: 'move', prompt: 'Il Nero ha difeso con Cc6. Porta l\'alfiere su c4.', fen: 'r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3', accept: ['f1c4'], hint: 'L\'alfiere deve guardare f7.' },
    ],
  },
  {
    id: 'difesa-siciliana', title: 'La difesa siciliana', unit: 'Aperture', xp: 30,
    steps: [
      { type: 'text', title: 'Combatti per il centro dalla fascia', body: 'Il Nero risponde a e4 con c5: non copia il Bianco, ma attacca d4 e crea uno squilibrio. È la risposta più giocata a livello alto.' },
      { type: 'move', prompt: 'Giochi con il Nero. Il Bianco ha mosso e4: rispondi con il pedone di alfiere di donna.', fen: 'rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1', accept: ['c7c5'], orientation: 'black' },
      { type: 'move', prompt: 'Dopo Cf3, sostieni il centro con un pedone.', fen: 'rnbqkbnr/pp1ppppp/8/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq - 1 2', accept: ['d7d6'], orientation: 'black' },
    ],
  },
]
