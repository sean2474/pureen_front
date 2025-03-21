import createMiddleware from 'next-intl/middleware';
import { routing } from './i18n/routing';
import { NextRequest, NextResponse } from 'next/server';
import { getToken } from 'next-auth/jwt';

const intlMiddleware = createMiddleware(routing);

export default async function middleware(req: NextRequest) {
  // pathname 확인
  const pathname = req.nextUrl.pathname;

  // next-auth JWT 토큰 가져오기
  const token = await getToken({ req, secret: process.env.NEXTAUTH_SECRET });

  // Admin 페이지 접근 제한 로직
  if (pathname.startsWith('/admin')) {
    if (!token) {
      return NextResponse.redirect(new URL('/auth/login', req.url));
    }

    if (token.role !== 'ADMIN') {
      return NextResponse.redirect(new URL('/unauthorized', req.url));
    }
  }

  return intlMiddleware(req);
}

export const config = {
  matcher: ['/', '/(de|en)/:path*', '/admin/:path*', '/((?!api|trpc|_next|_vercel|.*\\..*).*)'],
};