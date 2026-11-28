import Field from "@/components/Field";

export default function PersonalInfoSection({ resume, update }) {
  const info = resume.personalInfo;

  function handleChange(e) {
    update({ personalInfo: { ...info, [e.target.name]: e.target.value } });
  }

  return (
    <div className="space-y-5">
      <Field id="fullName" name="fullName" label="Full name" autoComplete="name"
        value={info.fullName} onChange={handleChange} />

      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="email" name="email" type="email" label="Email" autoComplete="email"
          value={info.email} onChange={handleChange} />
        <Field id="phone" name="phone" type="tel" label="Phone" autoComplete="tel"
          value={info.phone} onChange={handleChange} />
      </div>

      <Field id="location" name="location" label="Location" placeholder="e.g. Pune, India"
        value={info.location} onChange={handleChange} />

      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="linkedin" name="linkedin" label="LinkedIn" placeholder="linkedin.com/in/your-name"
          value={info.linkedin} onChange={handleChange} />
        <Field id="github" name="github" label="GitHub" placeholder="github.com/your-name"
          value={info.github} onChange={handleChange} />
      </div>

      <Field id="website" name="website" label="Portfolio website" placeholder="Optional"
        value={info.website} onChange={handleChange} />
    </div>
  );
}