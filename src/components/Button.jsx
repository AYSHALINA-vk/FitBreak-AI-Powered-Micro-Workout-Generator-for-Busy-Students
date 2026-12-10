const variants = {
  primary: 'bg-lime text-bg shadow-[0_8px_30px_color-mix(in_srgb,var(--color-lime)_20%,transparent)] hover:brightness-105',
  secondary: 'border border-border bg-card text-text hover:border-muted',
  ghost: 'text-text hover:bg-card',
}

export default function Button({
  children,
  variant = 'primary',
  className = '',
  type = 'button',
  href,
  ...props
}) {
  const Element = href ? 'a' : 'button'

  return (
    <Element
      className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 !text-lg font-semibold transition duration-200 focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-lime disabled:cursor-not-allowed disabled:opacity-50 ${variants[variant]} ${className}`}
      {...(href ? { href } : { type })}
      {...props}
    >
      {children}
    </Element>
  )
}
