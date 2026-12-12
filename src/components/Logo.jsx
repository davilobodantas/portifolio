export default function Logo({ className = 'h-9 w-9' }) {
  return (
    <span className={`grid place-items-center rounded-lg border border-line bg-surface ${className}`} aria-hidden="true">
      <svg viewBox="0 0 32 32" className="h-3/4 w-3/4">
        <path d="M6 8v16h4.5c4.5 0 7-3 7-8s-2.5-8-7-8H6zM22 8v16h6" fill="none" stroke="rgb(var(--accent))" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  )
}
