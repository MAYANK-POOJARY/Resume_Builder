import { NextResponse } from "next/server";

export function proxy(request) {   // rename to `middleware` if you're on Next 15 or lower
  const hasToken = request.cookies.has("token");

  if (!hasToken) {
    return NextResponse.redirect(new URL("/login", request.url));
  }
  return NextResponse.next();
}

// Only run on these paths
export const config = {
  matcher: ["/resumes/:path*"],
};