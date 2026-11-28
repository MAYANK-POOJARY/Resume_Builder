import { Document, Page, Text, View, Link, StyleSheet } from "@react-pdf/renderer";

const styles = StyleSheet.create({
  page: {
    paddingTop: 34,
    paddingBottom: 34,
    paddingHorizontal: 40,
    fontFamily: "Helvetica",
    fontSize: 10,
    lineHeight: 1.35,
    color: "#000000",
  },
  name: { fontSize: 20, fontFamily: "Helvetica-Bold", textAlign: "center" },
  contact: { marginTop: 4, textAlign: "center", fontSize: 9.5 },
  link: { color: "#000000", textDecoration: "none" },
  sectionHeader: {
    marginTop: 12,
    marginBottom: 5,
    paddingBottom: 2,
    borderBottomWidth: 0.8,
    borderBottomColor: "#000000",
  },
  sectionTitle: { fontFamily: "Helvetica-Bold", fontSize: 11 },
  entry: { marginBottom: 7 },
  row: { flexDirection: "row", justifyContent: "space-between" },
  bold: { fontFamily: "Helvetica-Bold" },
  italic: { fontFamily: "Helvetica-Oblique" },
  bullet: { flexDirection: "row", marginTop: 1.5, paddingLeft: 8 },
  bulletDot: { width: 10 },
  bulletText: { flex: 1 },
});

// ---- small helpers -------------------------------------------------------

const clean = (list = []) => list.map((s) => s.trim()).filter(Boolean);
const dates = (start, end) => [start, end].filter(Boolean).join(" – ");
const toUrl = (value) => (/^https?:\/\//i.test(value) ? value : `https://${value}`);

function Section({ title, children }) {
  return (
    <View>
      {/* minPresenceAhead stops a heading from being left alone at the bottom of a page */}
      <View style={styles.sectionHeader} minPresenceAhead={40}>
        <Text style={styles.sectionTitle}>{title}</Text>
      </View>
      {children}
    </View>
  );
}

function Bullets({ items }) {
  return items.map((text, i) => (
    <View key={i} style={styles.bullet} wrap={false}>
      <Text style={styles.bulletDot}>•</Text>
      <Text style={styles.bulletText}>{text}</Text>
    </View>
  ));
}

// ---- the document --------------------------------------------------------

export default function ResumePDF({ resume }) {
  const info = resume.personalInfo;

  const contact = [
    info.location && { label: info.location },
    info.phone && { label: info.phone },
    info.email && { label: info.email, href: `mailto:${info.email}` },
    info.linkedin && { label: info.linkedin, href: toUrl(info.linkedin) },
    info.github && { label: info.github, href: toUrl(info.github) },
    info.website && { label: info.website, href: toUrl(info.website) },
  ].filter(Boolean);

  // Only keep entries that have something filled in.
  const jobs = resume.experience.filter((j) => j.role || j.company);
  const schools = resume.education.filter((s) => s.school || s.degree);
  const projects = resume.projects.filter((p) => p.name);
  const skills = resume.skills.filter(Boolean);
  const certifications = clean(resume.certifications);

  return (
    <Document title={resume.title} author={info.fullName} subject="Resume">
      <Page size="A4" style={styles.page}>
        {info.fullName ? <Text style={styles.name}>{info.fullName}</Text> : null}

        {contact.length > 0 && (
          <Text style={styles.contact}>
            {contact.map((item, i) => (
              <Text key={i}>
                {i > 0 ? "  |  " : ""}
                {item.href ? (
                  <Link src={item.href} style={styles.link}>
                    {item.label}
                  </Link>
                ) : (
                  item.label
                )}
              </Text>
            ))}
          </Text>
        )}

        {resume.summary.trim() && (
          <Section title="Summary">
            <Text>{resume.summary.trim()}</Text>
          </Section>
        )}

        {jobs.length > 0 && (
          <Section title="Experience">
            {jobs.map((job, i) => (
              <View key={i} style={styles.entry}>
                <View style={styles.row} wrap={false}>
                  <Text style={styles.bold}>{job.company}</Text>
                  <Text>{dates(job.startDate, job.endDate)}</Text>
                </View>
                {(job.role || job.location) && (
                  <View style={styles.row} wrap={false}>
                    <Text style={styles.italic}>{job.role}</Text>
                    <Text>{job.location}</Text>
                  </View>
                )}
                <Bullets items={clean(job.bullets)} />
              </View>
            ))}
          </Section>
        )}

        {projects.length > 0 && (
          <Section title="Projects">
            {projects.map((project, i) => (
              <View key={i} style={styles.entry}>
                <View style={styles.row} wrap={false}>
                  <Text>
                    <Text style={styles.bold}>{project.name}</Text>
                    {project.techStack ? <Text style={styles.italic}>  |  {project.techStack}</Text> : null}
                  </Text>
                  {project.link ? (
                    <Link src={toUrl(project.link)} style={styles.link}>
                      {project.link}
                    </Link>
                  ) : null}
                </View>
                <Bullets items={clean(project.bullets)} />
              </View>
            ))}
          </Section>
        )}

        {schools.length > 0 && (
          <Section title="Education">
            {schools.map((item, i) => (
              <View key={i} style={styles.entry} wrap={false}>
                <View style={styles.row}>
                  <Text style={styles.bold}>{item.school}</Text>
                  <Text>{dates(item.startDate, item.endDate)}</Text>
                </View>
                {(item.degree || item.grade) && (
                  <View style={styles.row}>
                    <Text style={styles.italic}>{item.degree}</Text>
                    <Text>{item.grade}</Text>
                  </View>
                )}
              </View>
            ))}
          </Section>
        )}

        {skills.length > 0 && (
          <Section title="Skills">
            <Text>{skills.join(", ")}</Text>
          </Section>
        )}

        {certifications.length > 0 && (
          <Section title="Certifications">
            <Bullets items={certifications} />
          </Section>
        )}
      </Page>
    </Document>
  );
}