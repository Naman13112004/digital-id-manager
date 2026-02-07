import { NextResponse } from 'next/server';
import { db } from '@/lib/prisma';

export async function DELETE(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const userId = req.headers.get('x-user-id');
  const { id: sessionId } = await params;

  if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  // First check ownership
  const session = await db.session.findUnique({
    where: { id: sessionId }
  });

  if (!session || session.userId !== userId) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  await db.session.update({
    where: { id: sessionId },
    data: { isRevoked: true }
  });

  return NextResponse.json({ message: "Revoked successfully" });
}