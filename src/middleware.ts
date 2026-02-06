import { NextRequest, NextResponse } from 'next/server';
import { jwtVerify } from 'jose'; // Using 'jose' because standard 'jsonwebtoken' doesn't work in Edge runtime

export async function middleware(req: NextRequest) {
  const token = req.headers.get('authorization')?.split(' ')[1];

  if (!token && req.nextUrl.pathname.startsWith('/api/protected')) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const secret = new TextEncoder().encode(process.env.JWT_ACCESS_SECRET);
    await jwtVerify(token!, secret);
    return NextResponse.next();
  } catch (err) {
    return NextResponse.json({ error: 'Token expired or invalid' }, { status: 401 });
  }
}

export const config = {
  matcher: ['/api/protected/:path*', '/dashboard/:path*'],
};