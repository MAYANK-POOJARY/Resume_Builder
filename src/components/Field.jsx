export default function Field({ label, id, hint, ...props }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold">
        {label}
      </label>
      <input
        id={id}
        aria-describedby={hint ? `${id}-hint` : undefined}
        {...props}
        className="w-full rounded-md border border-line bg-paper px-3.5 py-2.5 placeholder:text-muted focus:border-ink focus:outline-none focus:ring-2 focus:ring-ink/20"
      />
      {hint && (
        <p id={`${id}-hint`} className="mt-1.5 text-sm text-muted">
          {hint}
        </p>
      )}
    </div>
  );
}