export default function SectionTitle({ n, id, children }) {
  return (
    <div className="mb-8" id={id}>
      <div className="flex items-center gap-3 font-mono text-sm text-accent">
        <span>{String(n).padStart(2, '0')}</span>
        <span className="h-px w-10 bg-accent/50" aria-hidden="true" />
      </div>
      <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">{children}</h2>
    </div>
  )
}
