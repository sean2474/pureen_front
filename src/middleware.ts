import createMiddleware from 'next-intl/middleware';
import { routing } from './i18n/routing';
import { NextRequest, NextResponse } from 'next/server';

const intlMiddleware = createMiddleware(routing);

export default async function middleware(req: NextRequest) {
  // pathname 확인
  const pathname = req.nextUrl.pathname;

  // Admin 페이지 접근 제한 로직
  if (pathname.startsWith('/admin')) {
    return NextResponse.redirect(new URL('/auth/login', req.url));
  }

  return intlMiddleware(req);
}

export const config = {
  matcher: ['/', '/(de|en|cn|jp)/:path*', '/admin/:path*', '/((?!api|trpc|_next|_vercel|.*\\..*).*)'],
};