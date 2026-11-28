import { NextResponse } from "next/server";
import mongoose from "mongoose";
import { connectDB } from "@/lib/db";
import { getUserId } from "@/lib/auth";
import Resume from "@/models/Resume";

// The only fields a client is allowed to change.
const EDITABLE_FIELDS = [
  "title", "personalInfo", "summary", "experience",
  "education", "projects", "skills", "certifications",
];

const unauthorized = () => NextResponse.json({ message: "Please log in" }, { status: 401 });
const notFound = () => NextResponse.json({ message: "Resume not found" }, { status: 404 });
const serverError = () => NextResponse.json({ message: "Something went wrong" }, { status: 500 });

export async function GET(request, { params }) {
  try {
    const userId = await getUserId();
    if (!userId) return unauthorized();

    const { id } = await params; // in Next 15+, params is a Promise
    if (!mongoose.isValidObjectId(id)) return notFound();

    await connectDB();
    // Match the id AND the owner. Someone else's resume looks like "not found".
    const resume = await Resume.findOne({ _id: id, user: userId });
    if (!resume) return notFound();

    return NextResponse.json({ resume });
  } catch (error) {
    console.error("get resume error:", error);
    return serverError();
  }
}

export async function PATCH(request, { params }) {
  try {
    const userId = await getUserId();
    if (!userId) return unauthorized();

    const { id } = await params;
    if (!mongoose.isValidObjectId(id)) return notFound();

    const body = await request.json();

    // Copy only the allowed fields. Anything else (like `user`) is ignored.
    const updates = {};
    for (const field of EDITABLE_FIELDS) {
      if (body[field] !== undefined) updates[field] = body[field];
    }

    await connectDB();
    const resume = await Resume.findOneAndUpdate(
      { _id: id, user: userId },
      { $set: updates },
      { new: true, runValidators: true } // new: return the updated version
    );
    if (!resume) return notFound();

    return NextResponse.json({ resume });
  } catch (error) {
    console.error("update resume error:", error);
    return serverError();
  }
}

export async function DELETE(request, { params }) {
  try {
    const userId = await getUserId();
    if (!userId) return unauthorized();

    const { id } = await params;
    if (!mongoose.isValidObjectId(id)) return notFound();

    await connectDB();
    const resume = await Resume.findOneAndDelete({ _id: id, user: userId });
    if (!resume) return notFound();

    return NextResponse.json({ message: "Resume deleted" });
  } catch (error) {
    console.error("delete resume error:", error);
    return serverError();
  }
}