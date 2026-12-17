export type CoachMood = 'idle' | 'happy' | 'oops'

/** Istruttore originale: un cavallino stilizzato che reagisce alle risposte. */
export function Coach({ mood }: { readonly mood: CoachMood }) {
  const mouth = mood === 'happy' ? 'M20 33q5 5 10 0' : mood === 'oops' ? 'M20 36q5-4 10 0' : 'M21 34h8'
  return (
    <svg className={`coach coach-${mood}`} viewBox="0 0 50 50" role="img" aria-label="Il tuo istruttore">
      <circle cx="25" cy="25" r="24" fill="#2f8f6b" />
      <path d="M14 40V25c0-8 6-14 14-14l-2 6 7 3-3 5 3 15z" fill="#fbf7ee" stroke="#1d2a24" strokeWidth="1.6" strokeLinejoin="round" />
      <circle cx="24" cy="21" r="1.7" fill="#1d2a24" />
      <path d={mouth} transform="translate(0 -4)" stroke="#1d2a24" strokeWidth="1.6" fill="none" strokeLinecap="round" />
    </svg>
  )
}
