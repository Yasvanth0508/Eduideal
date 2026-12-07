import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { isSessionExpired } from "@/lib/auth/session-limit";

export async function updateSession(request: NextRequest) {
  let supabaseResponse = NextResponse.next({
    request,
  });

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseAnonKey) {
    return supabaseResponse;
  }

  const supabase = createServerClient(supabaseUrl, supabaseAnonKey, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value }) =>
          request.cookies.set(name, value)
        );
        supabaseResponse = NextResponse.next({
          request,
        });
        cookiesToSet.forEach(({ name, value, options }) =>
          supabaseResponse.cookies.set(name, value, options)
        );
      },
    },
  });

  const pathname = request.nextUrl.pathname;

  // Determine if this is a publicly accessible path
  const isPublicRoute =
    pathname === "/" ||
    pathname === "/login" ||
    pathname.startsWith("/auth") ||
    pathname.startsWith("/api/auth");

  // Fast-path: if there is no Supabase session cookie, skip the Supabase network round-trip
  const hasAuthCookie = request.cookies
    .getAll()
    .some((c) => c.name.startsWith("sb-"));

  if (!hasAuthCookie) {
    if (!isPublicRoute) {
      const redirectUrl = new URL("/login", request.url);
      const originalPathAndQuery = `${pathname}${request.nextUrl.search}`;
      redirectUrl.searchParams.set("next", originalPathAndQuery);
      return NextResponse.redirect(redirectUrl);
    }
    return supabaseResponse;
  }

  // On /login or /api/auth, skip extra Supabase auth.getUser() round-trip in middleware
  if (pathname === "/login" || pathname.startsWith("/api/auth")) {
    return supabaseResponse;
  }

  // Refresh auth token
  const {
    data: { user: rawUser },
  } = await supabase.auth.getUser();

  let user = rawUser;
  if (user && isSessionExpired(user.last_sign_in_at)) {
    await supabase.auth.signOut();
    user = null;
  }

  // Protect all non-public routes (dashboard, admin, subjects, chapters, learning hub, etc.)
  if (!user && !isPublicRoute) {
    const redirectUrl = new URL("/login", request.url);
    const originalPathAndQuery = `${pathname}${request.nextUrl.search}`;
    redirectUrl.searchParams.set("next", originalPathAndQuery);

    const redirectResponse = NextResponse.redirect(redirectUrl);

    // Copy cookies from supabaseResponse onto redirectResponse so refreshed session cookies are not lost
    supabaseResponse.cookies.getAll().forEach((cookie) => {
      redirectResponse.cookies.set(cookie.name, cookie.value, cookie);
    });

    return redirectResponse;
  }

  return supabaseResponse;
}
