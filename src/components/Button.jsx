const variants = {
  primary:
    'bg-accent text-canvas shadow-[0_8px_28px_rgba(198,255,61,0.16)] hover:bg-accent-strong',
  secondary: 'border border-line bg-surface text-copy hover:bg-surface-raised',
  ghost: 'text-copy hover:bg-white/5',
}

export default function Button({
  children,
  variant = 'primary',
  className = '',
  type = 'button',
  ...props
}) {
  return (
    <button
      className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-sm font-semibold transition duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-50 ${variants[variant]} ${className}`}
      type={type}
      {...props}
    >
      {children}
    </button>
  )
}
