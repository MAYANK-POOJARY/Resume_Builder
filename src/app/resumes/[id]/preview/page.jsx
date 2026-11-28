"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { useParams, useRouter } from "next/navigation";
import { getResume } from "@/services/resume.service";

const PreviewScreen = dynamic(() => import("@/components/pdf/PreviewScreen"), {
  ssr: false,
  loading: () => <p className="p-8 text-muted">Preparing your PDF…</p>,
});

export default function PreviewPage() {
  const { id } = useParams();
  const router = useRouter();
  const [resume, setResume] = useState(null);
  const [error, setError] = useState("");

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

  if (error) {
    return (
      <main className="p-8">
        <p role="alert" className="text-error">{error}</p>
        <Link href="/resumes" className="mt-4 inline-block font-semibold underline underline-offset-4">
          Back to your resumes
        </Link>
      </main>
    );
  }

  if (!resume) return <p className="p-8 text-muted">Loading…</p>;

  return <PreviewScreen resume={resume} editHref={`/resumes/${id}/edit`} />;
}