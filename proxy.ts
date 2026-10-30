import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;

  const token = req.cookies.get("token")?.value;
  const adminToken = req.cookies.get("adminToken")?.value;
  const verifyToken = req.cookies.get("verifyToken")?.value;

  const isAdminLogin = pathname === "/admin";
  const isAdminVerify = pathname.startsWith("/admin/verify");
  const isAdminDashboard = pathname.startsWith("/admin/dashboard");

  const isProtectedRoute =
    pathname === "/profile" ||
    pathname.startsWith("/profile/") ||
    pathname.startsWith("/products");

  // Already fully authenticated: send admin pages to dashboard
  if (adminToken && (isAdminLogin || isAdminVerify)) {
    return NextResponse.redirect(new URL("/admin/dashboard", req.url));
  }

  // Login created verifyToken: continue to verification
  if (isAdminLogin && verifyToken) {
    return NextResponse.redirect(new URL("/admin/verify", req.url));
  }

  // Verification requires verifyToken
  if (isAdminVerify && !verifyToken) {
    return NextResponse.redirect(new URL("/admin", req.url));
  }

  // Dashboard requires completed admin authentication
  if (isAdminDashboard && !adminToken) {
    return NextResponse.redirect(new URL("/admin", req.url));
  }

  // Normal user protection
  if (!token && isProtectedRoute) {
    return NextResponse.redirect(new URL("/login", req.url));
  }

  if (token && pathname === "/login") {
    return NextResponse.redirect(new URL("/products", req.url));
  }

  return NextResponse.next();
}
