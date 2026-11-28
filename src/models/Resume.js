import mongoose from "mongoose";

const str = { type: String, default: "" }; // shortcut for "text, empty by default"

const resumeSchema = new mongoose.Schema(
  {
    // Which user owns this resume. Every query will filter on this.
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },

    title: { type: String, default: "Untitled resume", trim: true },

    personalInfo: {
      fullName: str,
      email: str,
      phone: str,
      location: str,
      linkedin: str,
      github: str,
      website: str,
    },

    summary: str,

    // Each achievement is its own string in `bullets`. When we build the PDF
    // later, each one becomes a real bullet point.
    experience: [
      { company: str, role: str, location: str, startDate: str, endDate: str, bullets: [String] },
    ],
    education: [{ school: str, degree: str, startDate: str, endDate: str, grade: str }],
    projects: [{ name: str, link: str, techStack: str, bullets: [String] }],

    skills: [String],
    certifications: [String],
  },
  { timestamps: true } // adds createdAt and updatedAt automatically
);

export default mongoose.models.Resume || mongoose.model("Resume", resumeSchema);