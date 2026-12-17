/** Set di pezzi originale, disegnato in un riquadro 45×45. */

const SHAPES: Record<string, (stroke: string) => React.ReactNode> = {
  p: () => (
    <>
      <circle cx="22.5" cy="13" r="5.6" />
      <path d="M15.5 36c0-8 3-12 7-17 4 5 7 9 7 17z" />
      <rect x="12" y="35.5" width="21" height="4.5" rx="2" />
    </>
  ),
  r: () => (
    <>
      <path d="M12 19V9h5v3h3V9h5v3h3V9h5v10z" />
      <path d="M14 35V19h17v16z" />
      <rect x="11" y="35" width="23" height="5" rx="2" />
    </>
  ),
  n: (stroke) => (
    <>
      <path d="M12 40c0-9 3-14 8-18-3 0-5 2-7 4l-2-3c2-5 7-10 11-13l1 3c8 0 13 8 13 17v10z" />
      <circle cx="23.5" cy="16.5" r="1.4" fill={stroke} stroke="none" />
    </>
  ),
  b: (stroke) => (
    <>
      <path d="M22.5 6c4 4 8 9 6 16-1 3-2 6-1 10H17c1-4 0-7-1-10-2-7 2-12 6.500-16z" />
      <path d="M22.5 13v6M19.500 16h6" stroke={stroke} fill="none" />
      <rect x="12" y="32" width="21" height="4" rx="2" />
      <rect x="10.500" y="36" width="24" height="4" rx="2" />
    </>
  ),
  q: () => (
    <>
      <path d="M12 36 9 15l8 9 5.500-13L28 24l8-9-3 21z" />
      <circle cx="9" cy="13" r="2.600" />
      <circle cx="22.500" cy="9" r="2.600" />
      <circle cx="36" cy="13" r="2.600" />
      <rect x="10.500" y="35.500" width="24" height="4.500" rx="2" />
    </>
  ),
  k: () => (
    <>
      <path d="M14 36c-2-8 2-15 8.500-15S33 28 31 36z" />
      <path d="M22.500 5v10M17.500 9.500h10" stroke="#232a38" strokeWidth="3.200" fill="none" />
      <rect x="11" y="35.500" width="23" height="4.500" rx="2" />
    </>
  ),
}

export interface PieceSvgProps {
  readonly type: string
  readonly color: string
}

export function PieceSvg({ type, color }: PieceSvgProps) {
  const white = color === 'w'
  const fill = white ? '#fbf7ee' : '#2a3040'
  const stroke = white ? '#232a38' : '#0d1118'
  const detail = white ? '#232a38' : '#e9e4d6'
  return (
    <g fill={fill} stroke={stroke} strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round">
      {SHAPES[type]?.(detail)}
    </g>
  )
}
