import { NextRequest, NextResponse } from 'next/server';

/**
 * Optional host-header routing for future subdomains pointed to Vercel.
 * Currently akhilclinics.com has only `www` (which redirects to the apex domain).
 * If e.g. `blog.akhilclinics.com` or `book.akhilclinics.com` DNS CNAMEs are later
 * added to Vercel, requests are cleanly rewritten to `/blog` or `/book-now`.
 */
export function middleware(req: NextRequest) {
  const host = (req.headers.get('host') || '').toLowerCase().split(':')[0];
  const { pathname } = req.nextUrl;

  if (pathname.startsWith('/_next') || pathname.startsWith('/api') || pathname.startsWith('/images')) {
    return NextResponse.next();
  }

  if (host === 'blog.akhilclinics.com' && pathname === '/') {
    return NextResponse.rewrite(new URL('/blog', req.url));
  }
  if (
    (host === 'book.akhilclinics.com' || host === 'booking.akhilclinics.com') &&
    pathname === '/'
  ) {
    return NextResponse.rewrite(new URL('/book-now', req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};
