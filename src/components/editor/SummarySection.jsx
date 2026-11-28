import TextArea from "@/components/TextArea";

export default function SummarySection({ resume, update }) {
  return (
    <TextArea
      id="summary"
      label="Professional summary"
      hint="Two or three sentences: who you are, your strongest skills, and the role you want."
      rows={6}
      value={resume.summary}
      onChange={(e) => update({ summary: e.target.value })}
    />
  );
}