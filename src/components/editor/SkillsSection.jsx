"use client";

import { useState } from "react";
import TextArea from "@/components/TextArea";

export default function SkillsSection({ resume, update }) {
  const [skillsText, setSkillsText] = useState(resume.skills.join(", "));

  function handleSkills(e) {
    setSkillsText(e.target.value);
    update({
      skills: e.target.value.split(",").map((s) => s.trim()).filter(Boolean),
    });
  }

  return (
    <div className="space-y-6">
      <TextArea
        id="skills"
        label="Skills"
        hint="Separate skills with commas, e.g. JavaScript, Node.js, MongoDB, Git."
        rows={4}
        value={skillsText}
        onChange={handleSkills}
      />

      <TextArea
        id="certifications"
        label="Certifications"
        hint="One certification per line."
        rows={4}
        value={resume.certifications.join("\n")}
        onChange={(e) => update({ certifications: e.target.value.split("\n") })}
      />
    </div>
  );
}