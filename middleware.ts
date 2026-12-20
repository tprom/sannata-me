import createIntlMiddleware from "next-intl/middleware";
import { NextResponse, type NextRequest } from "next/server";

const intlMiddleware = createIntlMiddleware({
  locales: ["en", "de", "ru", "uk"],
  defaultLocale: "en",
});

const applySecurityHeaders = (response: NextResponse): NextResponse => {
  response.headers.set("X-Frame-Options", "DENY");
  response.headers.set("X-Content-Type-Options", "nosniff");
  response.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  response.headers.set(
    "Permissions-Policy",
    "camera=(), microphone=(), geolocation()",
  );
  return response;
};

export default function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const response = pathname.startsWith("/api")
    ? NextResponse.next()
    : intlMiddleware(request);

  return applySecurityHeaders(response);
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt|.*\\..*).*)",
  ],
};
