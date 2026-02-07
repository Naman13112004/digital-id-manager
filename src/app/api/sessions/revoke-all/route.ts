import { NextResponse } from 'next/server';
import { db } from '@/lib/prisma';
import { hashToken } from '@/lib/auth-utils';
import { cookies } from 'next/headers';

export async function DELETE(req: Request) {
  const userId = req.headers.get('x-user-id');
  const cookieStore = await cookies();
  const currentToken = cookieStore.get('refreshToken')?.value;

  if (!currentToken || !userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const currentHashed = hashToken(currentToken);

  // Revoke all sessions for this user EXCEPT the current active one
  await db.session.updateMany({
    where: {
      userId: userId,
      refreshToken: { not: currentHashed }
    },
    data: { isRevoked: true }
  });

  return NextResponse.json({ message: "All other sessions revoked" });
}