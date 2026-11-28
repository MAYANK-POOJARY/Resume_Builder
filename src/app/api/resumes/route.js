import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { getUserId } from "@/lib/auth";
import Resume from "@/models/Resume";

// GET /api/resumes  -> all of MY resumes, newest edited first
export async function GET() {
  try {
    const userId = await getUserId();
    if (!userId) return NextResponse.json({ message: "Please log in" }, { status: 401 });

    await connectDB();
    const resumes = await Resume.find({ user: userId })
        .select("title personalInfo.fullName updatedAt createdAt")
        .sort({ createdAt: -1 }); // newest first, and the order never changes after that
        
    return NextResponse.json({ resumes });
  } catch (error) {
    console.error("list resumes error:", error);
    return NextResponse.json({ message: "Something went wrong" }, { status: 500 });
  }
}

// POST /api/resumes  -> create a new resume
export async function POST(request) {
  try {
    const userId = await getUserId();
    if (!userId) return NextResponse.json({ message: "Please log in" }, { status: 401 });

    await connectDB();
    const body = await request.json().catch(() => ({}));

    const resume = await Resume.create({
      user: userId, // taken from the cookie, never from the request body
      title: body.title?.trim() || "Untitled resume",
    });

    return NextResponse.json({ resume }, { status: 201 });
  } catch (error) {
    console.error("create resume error:", error);
    return NextResponse.json({ message: "Something went wrong" }, { status: 500 });
  }
}