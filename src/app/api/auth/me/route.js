import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { getUserId } from "@/lib/auth";
import User from "@/models/User";

export async function GET() {
  const userId = await getUserId();
  if (!userId) {
    return NextResponse.json({ message: "Not logged in" }, { status: 401 });
  }

  await connectDB();
  const user = await User.findById(userId).select("-password");
  if (!user) {
    return NextResponse.json({ message: "User not found" }, { status: 401 });
  }

  return NextResponse.json({ user });
}