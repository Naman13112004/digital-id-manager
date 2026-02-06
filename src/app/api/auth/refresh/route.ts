import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';
import { db } from '@/lib/prisma';
import { hashToken, generateAccessToken, generateRefreshToken } from '@/lib/auth-utils';

export async function POST() {
  const cookieStore = await cookies();
  const oldToken = cookieStore.get('refreshToken')?.value;

  if (!oldToken) return NextResponse.json({ error: "No token" }, { status: 401 });

  const hashedOldToken = hashToken(oldToken);
  
  // 1. Find the session and ensure it isn't revoked
  const session = await db.session.findUnique({
    where: { refreshToken: hashedOldToken },
    include: { user: true }
  });

  if (!session || session.isRevoked || session.expiresAt < new Date()) {
    // SECURITY: If someone tries to use a revoked token, potentially a breach. 
    // You could revoke ALL user sessions here for safety.
    return NextResponse.json({ error: "Session invalid" }, { status: 401 });
  }

  // 2. Generate new pair
  const { token: newRefreshToken } = generateRefreshToken(session.userId);
  const newAccessToken = generateAccessToken(session.userId);

  // 3. Update the session (Rotation)
  await db.session.update({
    where: { id: session.id },
    data: {
      refreshToken: hashToken(newRefreshToken),
      lastActivity: new Date(),
    }
  });

  const response = NextResponse.json({ accessToken: newAccessToken });
  
  response.cookies.set('refreshToken', newRefreshToken, {
    httpOnly: true,
    secure: true,
    sameSite: 'lax',
    maxAge: 7 * 24 * 60 * 60,
  });

  return response;
}