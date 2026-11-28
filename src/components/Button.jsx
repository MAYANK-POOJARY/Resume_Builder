const styles = {
  primary: "bg-highlighter text-ink hover:brightness-95",
  outline: "border border-ink text-ink hover:bg-ink/5",
};

export default function Button({ variant = "primary", className = "", children, ...props }) {
  return (
    <button
      {...props}
      className={`rounded-md px-5 py-3 font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink disabled:opacity-60 ${styles[variant]} ${className}`}
    >
      {children}
    </button>
  );
}