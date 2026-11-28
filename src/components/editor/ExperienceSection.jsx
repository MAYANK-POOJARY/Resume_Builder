import Button from "@/components/Button";
import Field from "@/components/Field";
import TextArea from "@/components/TextArea";
import EntryCard from "@/components/editor/EntryCard";

const emptyJob = { company: "", role: "", location: "", startDate: "", endDate: "", bullets: [] };

export default function ExperienceSection({ resume, update }) {
  const jobs = resume.experience;

  function updateJob(index, changes) {
    update({ experience: jobs.map((job, i) => (i === index ? { ...job, ...changes } : job)) });
  }
  function addJob() {
    update({ experience: [...jobs, { ...emptyJob }] });
  }
  function removeJob(index) {
    update({ experience: jobs.filter((_, i) => i !== index) });
  }

  return (
    <div className="space-y-6">
      {jobs.length === 0 && (
        <p className="text-muted">
          No work experience added yet. If you're a fresher, you can skip this and use Projects instead.
        </p>
      )}

      {jobs.map((job, index) => {
        const change = (e) => updateJob(index, { [e.target.name]: e.target.value });
        return (
          <EntryCard key={index} title={job.role || job.company || "New job"} onRemove={() => removeJob(index)}>
            <div className="grid gap-5 sm:grid-cols-2">
              <Field id={`job-${index}-role`} name="role" label="Job title" value={job.role} onChange={change} />
              <Field id={`job-${index}-company`} name="company" label="Company" value={job.company} onChange={change} />
            </div>
            <Field id={`job-${index}-location`} name="location" label="Location" value={job.location} onChange={change} />
            <div className="grid gap-5 sm:grid-cols-2">
              <Field id={`job-${index}-start`} name="startDate" label="Start date" placeholder="Jan 2023"
                value={job.startDate} onChange={change} />
              <Field id={`job-${index}-end`} name="endDate" label="End date" placeholder="Present"
                hint="Write Present if you still work here." value={job.endDate} onChange={change} />
            </div>
            <TextArea
              id={`job-${index}-bullets`}
              label="What you did"
              hint="One achievement per line. Start with a verb and add numbers where you can."
              rows={5}
              value={job.bullets.join("\n")}
              onChange={(e) => updateJob(index, { bullets: e.target.value.split("\n") })}
            />
          </EntryCard>
        );
      })}

      <Button type="button" variant="outline" onClick={addJob}>Add a job</Button>
    </div>
  );
}