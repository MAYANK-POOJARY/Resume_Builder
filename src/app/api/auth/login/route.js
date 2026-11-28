import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { connectDB } from "@/lib/db";
import { createToken, cookieOptions } from "@/lib/auth";
import User from "@/models/User";

export async function POST(request) {
  try {
    await connectDB();
    const { email, password } = await request.json();

    if (!email || !password) {
      return NextResponse.json({ message: "Email and password are required" }, { status: 400 });
    }

    const user = await User.findOne({ email: email.toLowerCase() });
    const passwordOK = user && (await bcrypt.compare(password, user.password));

    // Same message for "no such user" and "wrong password", so nobody can
    // use this form to find out which emails are registered.
    if (!passwordOK) {
      return NextResponse.json({ message: "Invalid email or password" }, { status: 401 });
    }

    const response = NextResponse.json({
      user: { id: user._id, name: user.name, email: user.email },
    });
    response.cookies.set("token", createToken(user._id.toString()), cookieOptions);
    return response;
  } catch (error) {
    console.error("login error:", error);
    return NextResponse.json({ message: "Something went wrong" }, { status: 500 });
  }
}