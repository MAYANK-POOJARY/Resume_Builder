export default function AuthShell({ title, subtitle, children, footer }) {
  return (
    <main className="grid min-h-screen lg:grid-cols-[1.1fr_1fr]">
      {/* Sample resume: decorative, hidden on phones */}
      <section className="hidden flex-col items-center justify-center gap-8 p-12 lg:flex">
        <div
          aria-hidden="true"
          className="w-full max-w-md -rotate-1 bg-paper p-9 text-[13px] leading-relaxed shadow-[0_18px_40px_-12px_rgba(27,42,65,0.35)]"
        >
          <h2 className="font-display text-2xl font-bold">Aarav Mehta</h2>
          <div className="mt-1 flex flex-wrap gap-x-4 text-muted">
            <span>Pune, India</span>
            <span>aarav.mehta@example.com</span>
            <span>+91 98765 43210</span>
          </div>

          <h3 className="mt-5 border-b border-ink font-display text-sm font-semibold">Experience</h3>
          <div className="mt-2 flex justify-between font-semibold">
            <span>Backend Developer, Nimbus Labs</span>
            <span className="font-normal text-muted">2023 – Present</span>
          </div>
          <ul className="mt-1 list-disc space-y-1 pl-5">
            <li>Built REST APIs in Node.js serving 12,000 daily users.</li>
            <li>
              <span className="highlight">Cut report load time by 40% with query indexing.</span>
            </li>
            <li>Wrote tests that raised coverage from 38% to 82%.</li>
          </ul>

          <h3 className="mt-5 border-b border-ink font-display text-sm font-semibold">Skills</h3>
          <p className="mt-2">JavaScript, Node.js, MongoDB, React, Git</p>

          <h3 className="mt-5 border-b border-ink font-display text-sm font-semibold">Education</h3>
          <div className="mt-2 flex justify-between">
            <span>B.E. Computer Engineering, Savitribai Phule Pune University</span>
            <span className="text-muted">2023</span>
          </div>
        </div>

        <p className="max-w-sm text-center text-muted">
          A plain, single-column layout that applicant tracking systems can read.
        </p>
      </section>

      {/* Form side */}
      <section className="flex items-center justify-center p-6 sm:p-12">
        <div className="w-full max-w-sm">
          <p className="mb-10 font-display text-lg font-bold">Resume Builder</p>
          <h1 className="font-display text-4xl font-bold tracking-tight">{title}</h1>
          <p className="mt-3 text-muted">{subtitle}</p>
          <div className="mt-8">{children}</div>
          <p className="mt-8 text-muted">{footer}</p>
        </div>
      </section>
    </main>
  );
}