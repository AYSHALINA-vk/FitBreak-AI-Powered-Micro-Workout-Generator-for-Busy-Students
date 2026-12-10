export default function Pill({ children, className = '', tone = 'default' }) {
  const tones = {
    default: 'border-border bg-card text-muted',
    lime: 'border-lime/30 bg-lime/10 text-lime',
    rest: 'border-rest/30 bg-rest/10 text-rest',
    success: 'border-success/30 bg-success/10 text-success',
    warn: 'border-warn/30 bg-warn/10 text-warn',
  }

  return (
    <span className={`inline-flex min-h-12 items-center justify-center rounded-full border px-4 text-base font-semibold ${tones[tone]} ${className}`}>
      {children}
    </span>
  )
}
