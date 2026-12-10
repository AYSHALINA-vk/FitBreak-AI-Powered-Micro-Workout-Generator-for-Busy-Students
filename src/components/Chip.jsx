export default function Chip({
  children,
  selected = false,
  onClick,
  className = '',
}) {
  const styles = selected
    ? 'border-accent/30 bg-accent/10 text-accent'
    : 'border-line bg-white/[0.03] text-muted hover:border-white/20 hover:text-copy'

  const classes = `inline-flex min-h-9 items-center justify-center rounded-full border px-3.5 text-xs font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${styles} ${className}`

  if (onClick) {
    return (
      <button
        aria-pressed={selected}
        className={classes}
        onClick={onClick}
        type="button"
      >
        {children}
      </button>
    )
  }

  return <span className={classes}>{children}</span>
}
