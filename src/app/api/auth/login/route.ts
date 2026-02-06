import { NextResponse } from 'next/server';
import bcrypt from 'bcrypt';
import { db } from '@/lib/prisma';
import { generateAccessToken, generateRefreshToken } from '@/lib/auth-utils';
import { createSession } from '@/services/session.service';

export async function POST(req: Request) {
  const { email, password } = await req.json();

  const user = await db.user.findUnique({ where: { email } });
  if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
    return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });
  }

  const { token: refreshToken } = generateRefreshToken(user.id);
  const accessToken = generateAccessToken(user.id);

  // 1. Create session in DB
  await createSession(user.id, req, refreshToken);

  // 2. Set Refresh Token in HTTP-only Cookie
  const response = NextResponse.json({ accessToken, user: { email: user.email, name: user.fullName } });
  
  response.cookies.set('refreshToken', refreshToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: 7 * 24 * 60 * 60, // 7 days
  });

  return response;
}