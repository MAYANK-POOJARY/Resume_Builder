import Button from "@/components/Button";
import Field from "@/components/Field";
import EntryCard from "@/components/editor/EntryCard";

const emptySchool = { school: "", degree: "", startDate: "", endDate: "", grade: "" };

export default function EducationSection({ resume, update }) {
  const schools = resume.education;

  function updateSchool(index, changes) {
    update({ education: schools.map((s, i) => (i === index ? { ...s, ...changes } : s)) });
  }
  function addSchool() {
    update({ education: [...schools, { ...emptySchool }] });
  }
  function removeSchool(index) {
    update({ education: schools.filter((_, i) => i !== index) });
  }

  return (
    <div className="space-y-6">
      {schools.length === 0 && <p className="text-muted">No education added yet.</p>}

      {schools.map((item, index) => {
        const change = (e) => updateSchool(index, { [e.target.name]: e.target.value });
        return (
          <EntryCard key={index} title={item.school || item.degree || "New school"} onRemove={() => removeSchool(index)}>
            <Field id={`edu-${index}-school`} name="school" label="School or university" value={item.school} onChange={change} />
            <Field id={`edu-${index}-degree`} name="degree" label="Degree" placeholder="B.E. Computer Engineering"
              value={item.degree} onChange={change} />
            <div className="grid gap-5 sm:grid-cols-3">
              <Field id={`edu-${index}-start`} name="startDate" label="Start" placeholder="2019"
                value={item.startDate} onChange={change} />
              <Field id={`edu-${index}-end`} name="endDate" label="End" placeholder="2023"
                value={item.endDate} onChange={change} />
              <Field id={`edu-${index}-grade`} name="grade" label="Grade" placeholder="8.4 CGPA"
                value={item.grade} onChange={change} />
            </div>
          </EntryCard>
        );
      })}

      <Button type="button" variant="outline" onClick={addSchool}>Add education</Button>
    </div>
  );
}