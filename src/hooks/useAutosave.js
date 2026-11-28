import { useCallback, useEffect, useRef, useState } from "react";
import { updateResume } from "@/services/resume.service";

// status is one of: "saved", "unsaved", "saving", "error"
export default function useAutosave(id, data, ready) {
  const [status, setStatus] = useState("saved");
  const timer = useRef(null);
  const skipNext = useRef(true); // the first data we get is just what we loaded
  const pending = useRef(false); // true while there are changes not yet sent
  const latest = useRef({ id, data }); // the newest values, for the unmount save below

  useEffect(() => {
    latest.current = { id, data };
  }, [id, data]);

  const save = useCallback(async () => {
    setStatus("saving");
    pending.current = false;
    try {
      await updateResume(id, data);
      setStatus("saved");
    } catch {
      pending.current = true;
      setStatus("error");
    }
  }, [id, data]);

  // Every time the data changes, wait 800ms, then save.
  useEffect(() => {
    if (!ready) return;
    if (skipNext.current) {
      skipNext.current = false;
      return;
    }
    pending.current = true;
    setStatus("unsaved");
    timer.current = setTimeout(save, 800);
    return () => clearTimeout(timer.current);
  }, [ready, save]);

  // If the user leaves the page while changes are still waiting, send them now.
  useEffect(() => {
    return () => {
      if (pending.current) {
        updateResume(latest.current.id, latest.current.data).catch(() => {});
      }
    };
  }, []);

  // Lets a button save immediately, for example before leaving the page.
  const saveNow = useCallback(async () => {
    clearTimeout(timer.current);
    if (status === "unsaved" || status === "error") await save();
  }, [status, save]);

  // Warn if the user closes the tab while changes are not saved.
  useEffect(() => {
    if (status === "saved") return;
    const warn = (e) => e.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [status]);

  return { status, saveNow };
}