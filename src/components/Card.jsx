export default function Card({
  as: Element = 'div',
  children,
  className = '',
  ...props
}) {
  return (
    <Element className={`rounded-3xl border border-line bg-surface ${className}`} {...props}>
      {children}
    </Element>
  )
}
