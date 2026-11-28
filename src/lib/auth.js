import jwt from "jsonwebtoken";
import { cookies } from "next/headers";

export function createToken(userId) {
  return jwt.sign({ userId }, process.env.JWT_SECRET, { expiresIn: "7d" });
}

// Returns the logged-in user's id, or null if not logged in.
export async function getUserId() {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;
  if (!token) return null;

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    return decoded.userId;
  } catch {
    return null; // expired or tampered token
  }
}

// Shared cookie settings so register, login and logout all match.
export const cookieOptions = {
  httpOnly: true, // JavaScript in the browser cannot read it
  sameSite: "lax",
  secure: process.env.NODE_ENV === "production",
  path: "/",
  maxAge: 60 * 60 * 24 * 7, // seconds (7 days), same as the token
};