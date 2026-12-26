import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// Note: Next.js 16 shows a deprecation warning for middleware in favor of "proxy"
// This middleware is still functional and necessary for handling HTTP → HTTPS redirects
// at the application level. Vercel handles HTTPS redirects at edge level, but this
// provides an additional layer of protection and handles edge cases.
// TODO: Monitor Next.js updates for proxy migration when stable documentation is available

export function middleware(request: NextRequest) {
  const url = request.nextUrl.clone();
  const hostname = (request.headers.get('host') || '').split(':')[0].toLowerCase();

  // justcallchance.com builds from this repo and shows the same pages, so it
  // sends every path to the same path on www.justcallgene.com. The vercel.json
  // host rule did not fire on that project, so the redirect lives here too.
  if (hostname === 'justcallchance.com' || hostname === 'www.justcallchance.com') {
    url.protocol = 'https:';
    url.hostname = 'www.justcallgene.com';
    url.port = '';
    return NextResponse.redirect(url.toString(), { status: 301 });
  }
  
  // Canonical domain: https://www.justcallgene.com (www)
  const canonicalHost = 'www.justcallgene.com';
  const canonicalProtocol = 'https:';
  
  // Determine if redirect is needed
  const isHttp = request.nextUrl.protocol === 'http:';
  const isNonWww = hostname === 'justcallgene.com';
  
  // Redirect needed if:
  // 1. HTTP (any hostname) → HTTPS www
  // 2. HTTPS non-www → HTTPS www
  const needsRedirect = isHttp || isNonWww;
  
  if (needsRedirect) {
    // Build canonical URL - always https://www.justcallgene.com
    url.protocol = canonicalProtocol;
    url.hostname = canonicalHost;
    
    // Preserve pathname and search params
    const redirectUrl = url.toString();
    
    return NextResponse.redirect(redirectUrl, {
      status: 301, // Permanent redirect (SEO-friendly)
      headers: {
        'Cache-Control': 'public, max-age=31536000, immutable',
        'X-Redirect-Reason': isHttp 
          ? 'HTTP to HTTPS and www enforcement' 
          : 'Non-www to www enforcement',
      },
    });
  }
  
  return NextResponse.next();
}

// Match all routes except static files and API routes
export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public files (images, etc.)
     */
    '/((?!api|_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|woff|woff2|ttf|eot)).*)',
  ],
};

