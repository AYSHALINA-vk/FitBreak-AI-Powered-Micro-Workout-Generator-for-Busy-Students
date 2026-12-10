export default function Card({ children, className = '', ...props }) {
  return (
    <div
      className={`rounded-3xl border border-line bg-surface ${className}`}
      {...props}
    >
      {children}
    </div>
  )
}
