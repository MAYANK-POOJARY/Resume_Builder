export default function EntryCard({ title, onRemove, children }) {
  return (
    <section className="space-y-5 border border-line p-5">
      <div className="flex items-center justify-between gap-4">
        <h3 className="font-display text-lg font-semibold">{title}</h3>
        <button
          type="button"
          onClick={onRemove}
          aria-label={`Remove ${title}`}
          className="text-sm font-semibold text-error underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-error"
        >
          Remove
        </button>
      </div>
      {children}
    </section>
  );
}