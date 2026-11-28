"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import Button from "@/components/Button";
import useAutosave from "@/hooks/useAutosave";
import { getResume } from "@/services/resume.service";
import PersonalInfoSection from "@/components/editor/PersonalInfoSection";
import SummarySection from "@/components/editor/SummarySection";
import ExperienceSection from "@/components/editor/ExperienceSection";
import EducationSection from "@/components/editor/EducationSection";
import ProjectsSection from "@/components/editor/ProjectsSection";
import SkillsSection from "@/components/editor/SkillsSection";

const SECTIONS = [
  { id: "personal", label: "Personal info", Component: PersonalInfoSection },
  { id: "summary", label: "Summary", Component: SummarySection },
  { id: "experience", label: "Experience", Component: ExperienceSection },
  { id: "education", label: "Education", Component: EducationSection },
  { id: "projects", label: "Projects", Component: ProjectsSection },
  {
    id: "skills",
    label: "Skills and certifications",
    Component: SkillsSection,
  },
];

function SaveStatus({ status, onRetry }) {
  if (status === "error") {
    return (
      <p role="alert" className="shrink-0 text-sm text-error">
        Couldn't save your changes.{" "}
        <button
          type="button"
          onClick={onRetry}
          className="font-semibold underline underline-offset-4"
        >
          Try again
        </button>
      </p>
    );
  }
  const text = {
    saved: "All changes saved",
    saving: "Saving…",
    unsaved: "Unsaved changes",
  }[status];
  return (
    <p aria-live="polite" className="shrink-0 text-sm text-muted">
      {text}
    </p>
  );
}

export default function EditResumePage() {
  const { id } = useParams();
  const router = useRouter();

  const [resume, setResume] = useState(null);
  const [error, setError] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);

  const { status, saveNow } = useAutosave(id, resume, resume !== null);

  useEffect(() => {
    async function load() {
      try {
        const data = await getResume(id);
        setResume(data.resume);
      } catch (err) {
        if (err.response?.status === 401) router.push("/login");
        else setError(err.message);
      }
    }
    load();
  }, [id, router]);

  // Sections call this with only the fields that changed.
  function update(changes) {
    setResume((prev) => ({ ...prev, ...changes }));
  }

  function goTo(index) {
    setActiveIndex(index);
    window.scrollTo({ top: 0 });
  }

  async function handleBack() {
    await saveNow();
    router.push("/resumes");
  }

  async function handlePreview() {
    await saveNow();
    router.push(`/resumes/${id}/preview`);
  }

  if (error) {
    return (
      <main className="p-8">
        <p role="alert" className="text-error">
          {error}
        </p>
        <Link
          href="/resumes"
          className="mt-4 inline-block font-semibold underline underline-offset-4"
        >
          Back to your resumes
        </Link>
      </main>
    );
  }

  if (!resume) return <p className="p-8 text-muted">Loading…</p>;

  const active = SECTIONS[activeIndex];

  return (
    <>
      <header className="border-b border-line bg-paper">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center gap-x-4 gap-y-3 px-6 py-4">
          <Button
            type="button"
            variant="outline"
            onClick={handleBack}
            className="px-4 py-2 text-sm"
          >
            Back
          </Button>
          <input
            aria-label="Resume title"
            value={resume.title}
            onChange={(e) => update({ title: e.target.value })}
            onBlur={() =>
              !resume.title.trim() && update({ title: "Untitled resume" })
            }
            className="min-w-40 flex-1 rounded-md bg-transparent px-2 py-1 font-display text-xl font-bold focus:outline-none focus:ring-2 focus:ring-ink/20"
          />
          <SaveStatus status={status} onRetry={saveNow} />
          <Button
            type="button"
            onClick={handlePreview}
            className="px-4 py-2 text-sm"
          >
            Preview PDF
          </Button>
        </div>
      </header>

      <div className="mx-auto grid max-w-5xl gap-8 px-6 py-10 lg:grid-cols-[220px_1fr]">
        <nav
          aria-label="Resume sections"
          className="flex gap-1 overflow-x-auto lg:flex-col lg:overflow-visible"
        >
          {SECTIONS.map((section, index) => (
            <button
              key={section.id}
              type="button"
              onClick={() => goTo(index)}
              aria-current={index === activeIndex ? "true" : undefined}
              className={`shrink-0 whitespace-nowrap border-b-4 px-4 py-2.5 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink lg:border-b-0 lg:border-l-4 ${
                index === activeIndex
                  ? "border-ink bg-paper font-semibold"
                  : "border-transparent text-muted hover:text-ink"
              }`}
            >
              {section.label}
            </button>
          ))}
        </nav>

        <section className="bg-paper p-6 shadow-[0_10px_24px_-10px_rgba(27,42,65,0.35)] sm:p-8">
          <h1 className="font-display text-3xl font-bold tracking-tight">
            {active.label}
          </h1>

          <div className="mt-6">
            <active.Component resume={resume} update={update} />
          </div>

          <div className="mt-10 flex justify-between gap-4">
            <Button
              type="button"
              variant="outline"
              disabled={activeIndex === 0}
              onClick={() => goTo(activeIndex - 1)}
            >
              Previous
            </Button>

            {activeIndex < SECTIONS.length - 1 ? (
              <Button type="button" onClick={() => goTo(activeIndex + 1)}>
                Next: {SECTIONS[activeIndex + 1].label}
              </Button>
            ) : (
              <Button type="button" onClick={handleBack}>
                Done
              </Button>
            )}
          </div>
        </section>
      </div>
    </>
  );
}
