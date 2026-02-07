import { NextRequest, NextResponse } from 'next/server';
import { jwtVerify } from 'jose';

export async function middleware(req: NextRequest) {
  const token = req.headers.get('authorization')?.split(' ')[1];
  const { pathname } = req.nextUrl;

  // 1. If it's an API route, return JSON error
  if (pathname.startsWith('/api/sessions')) {
    if (!token) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    try {
      const secret = new TextEncoder().encode(process.env.JWT_ACCESS_SECRET);
      const { payload } = await jwtVerify(token, secret);
      
      // IMPORTANT: Inject the userId into headers so your API routes can see it
      const requestHeaders = new Headers(req.headers);
      requestHeaders.set('x-user-id', payload.userId as string);

      return NextResponse.next({
        request: { headers: requestHeaders },
      });
    } catch (err) {
      return NextResponse.json({ error: 'Token expired' }, { status: 401 });
    }
  }

  // 2. If it's the Dashboard PAGE, we can't easily check the Bearer token (it's in JS state)
  // For simplicity, we let the page load and let the 'useAuthStore' handle the redirect if no token exists.
  return NextResponse.next();
}

export const config = {
  matcher: ['/api/sessions/:path*', '/dashboard/:path*'],
};