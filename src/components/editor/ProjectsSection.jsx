import Button from "@/components/Button";
import Field from "@/components/Field";
import TextArea from "@/components/TextArea";
import EntryCard from "@/components/editor/EntryCard";

const emptyProject = { name: "", link: "", techStack: "", bullets: [] };

export default function ProjectsSection({ resume, update }) {
  const projects = resume.projects;

  function updateProject(index, changes) {
    update({ projects: projects.map((p, i) => (i === index ? { ...p, ...changes } : p)) });
  }
  function addProject() {
    update({ projects: [...projects, { ...emptyProject }] });
  }
  function removeProject(index) {
    update({ projects: projects.filter((_, i) => i !== index) });
  }

  return (
    <div className="space-y-6">
      {projects.length === 0 && <p className="text-muted">No projects added yet.</p>}

      {projects.map((project, index) => {
        const change = (e) => updateProject(index, { [e.target.name]: e.target.value });
        return (
          <EntryCard key={index} title={project.name || "New project"} onRemove={() => removeProject(index)}>
            <Field id={`proj-${index}-name`} name="name" label="Project name" value={project.name} onChange={change} />
            <Field id={`proj-${index}-link`} name="link" label="Link" placeholder="github.com/you/project"
              value={project.link} onChange={change} />
            <Field id={`proj-${index}-tech`} name="techStack" label="Technologies used"
              hint="Separate with commas, e.g. Next.js, MongoDB, Tailwind."
              value={project.techStack} onChange={change} />
            <TextArea
              id={`proj-${index}-bullets`}
              label="What it does"
              hint="One point per line. Say what you built and what it achieved."
              rows={4}
              value={project.bullets.join("\n")}
              onChange={(e) => updateProject(index, { bullets: e.target.value.split("\n") })}
            />
          </EntryCard>
        );
      })}

      <Button type="button" variant="outline" onClick={addProject}>Add a project</Button>
    </div>
  );
}