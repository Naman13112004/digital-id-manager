import { NextResponse } from 'next/server';
import { db } from '@/lib/prisma';
import { hashToken } from '@/lib/auth-utils';
import { cookies } from 'next/headers';

export async function GET(req: Request) {
  // 1. Get user ID from middleware-injected header or verify token here
  const userId = req.headers.get('x-user-id'); 
  const currentRefreshCookie = (await cookies()).get('refreshToken')?.value;
  const currentHashed = hashToken(currentRefreshCookie || "");

  if(!userId) {
    return NextResponse.json({ status: 404, message: "UserId not found" });
  }

  const sessions = await db.session.findMany({
    where: { userId, isRevoked: false },
    orderBy: { lastActivity: 'desc' }
  });

  const formattedSessions = sessions.map(s => ({
    ...s,
    isCurrent: s.refreshToken === currentHashed
  }));

  return NextResponse.json(formattedSessions);
}