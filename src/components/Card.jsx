export default function Card({
  as: Element = 'div',
  children,
  className = '',
  ...props
}) {
  return (
    <Element className={`rounded-3xl border border-border glass-card ${className}`} {...props}>
      {children}
    </Element>
  )
}
