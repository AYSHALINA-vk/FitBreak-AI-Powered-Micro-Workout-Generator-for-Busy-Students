export default function Chip({
  children,
  selected = false,
  onClick,
  className = '',
}) {
  const styles = selected
    ? 'border-lime/50 bg-lime/10 text-lime'
    : 'border-border bg-card text-muted hover:border-muted hover:text-text'

  const classes = `inline-flex min-h-12 items-center justify-center rounded-full border px-4 text-base font-medium motion-safe:transition-[background-color,border-color,transform] motion-safe:duration-150 motion-safe:active:scale-[0.97] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-lime disabled:cursor-not-allowed disabled:opacity-50 ${styles} ${className}`

  if (onClick) {
    return (
      <button
        aria-pressed={selected}
        className={`${classes} chip-toggle`}
        onClick={onClick}
        type="button"
      >
        {children}
      </button>
    )
  }

  return <span className={classes}>{children}</span>
}
