"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import AppHeader from "@/components/AppHeader";
import { getMe, logoutUser } from "@/services/auth.service";
import {
  getResumes,
  createResume,
  deleteResume,
} from "@/services/resume.service";
import Link from "next/link";

function formatDate(date) {
  return new Date(date).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export default function ResumesPage() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [resumes, setResumes] = useState([]);
  const [loaded, setLoaded] = useState(false);
  const [creating, setCreating] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    async function load() {
      try {
        const me = await getMe();
        setUser(me.user);
      } catch {
        router.push("/login");
        return;
      }

      try {
        const data = await getResumes();
        setResumes(data.resumes);
      } catch (err) {
        setError(err.message);
      }
      setLoaded(true);
    }
    load();
  }, [router]);

  async function handleLogout() {
    await logoutUser();
    router.push("/login");
  }

  async function handleCreate() {
    setError("");
    setCreating(true);
    try {
      const data = await createResume({
        title: `Resume ${resumes.length + 1}`,
      });
      router.push(`/resumes/${data.resume._id}/edit`);
    } catch (err) {
      setError(err.message);
      setCreating(false);
    }
  }

  async function handleDelete(id, title) {
    if (!window.confirm(`Delete "${title}"? This can't be undone.`)) return;
    setError("");
    try {
      await deleteResume(id);
      setResumes(resumes.filter((r) => r._id !== id));
    } catch (err) {
      setError(err.message);
    }
  }

  if (!user) return <p className="p-8 text-muted">Loading…</p>;

  return (
    <>
      <AppHeader userName={user.name} onLogout={handleLogout} />

      <main className="mx-auto max-w-5xl px-6 py-12">
        <h1 className="font-display text-4xl font-bold tracking-tight">
          Your resumes
        </h1>
        <p className="mt-2 text-muted">
          Every resume you create is saved here.
        </p>

        {error && (
          <p role="alert" className="mt-6 text-sm text-error">
            {error}
          </p>
        )}

        <div className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-3 md:grid-cols-4">
          <button
            onClick={handleCreate}
            disabled={creating}
            className="flex aspect-3/4 flex-col items-center justify-center gap-2 border-2 border-dashed border-ink/40 hover:border-ink hover:bg-paper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink disabled:opacity-60"
          >
            <span className="font-display text-4xl leading-none">+</span>
            <span className="font-semibold">
              {creating ? "Creating…" : "New resume"}
            </span>
          </button>

          {resumes.map((resume) => (
            <article
              key={resume._id}
              className="flex aspect-3/4 flex-col justify-between bg-paper p-5 shadow-[0_10px_24px_-10px_rgba(27,42,65,0.35)]"
            >
              <div>
                <h2 className="font-display text-lg font-bold leading-snug">
                  <Link
                    href={`/resumes/${resume._id}/edit`}
                    className="hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                  >
                    {resume.title}
                  </Link>
                </h2>
                {resume.personalInfo?.fullName && (
                  <p className="mt-1 text-sm text-muted">
                    {resume.personalInfo.fullName}
                  </p>
                )}
                <div aria-hidden="true" className="mt-4 space-y-2">
                  <div className="h-1.5 w-full bg-ink/10" />
                  <div className="h-1.5 w-5/6 bg-ink/10" />
                  <div className="h-1.5 w-2/3 bg-ink/10" />
                </div>
              </div>

              <div>
                <p className="text-sm text-muted">
                  Edited {formatDate(resume.updatedAt)}
                </p>
                <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1">
                  <Link
                    href={`/resumes/${resume._id}/edit`}
                    className="text-sm font-semibold underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                  >
                    Edit
                  </Link>
                  <Link
                    href={`/resumes/${resume._id}/preview`}
                    className="text-sm font-semibold underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                  >
                    Preview
                  </Link>
                  <button
                    onClick={() => handleDelete(resume._id, resume.title)}
                    className="text-sm font-semibold text-error underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-error"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {loaded && resumes.length === 0 && !error && (
          <p className="mt-8 text-muted">
            You haven't made a resume yet. Choose New resume to start your first
            one.
          </p>
        )}
      </main>
    </>
  );
}
