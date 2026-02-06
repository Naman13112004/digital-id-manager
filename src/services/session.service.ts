import { db } from '@/lib/prisma';
import { hashToken } from '@/lib/auth-utils';

export const createSession = async (userId: string, req: Request, refreshToken: string) => {
  const uaString = req.headers.get('user-agent') || '';
  const ip = req.headers.get('x-forwarded-for') || '127.0.0.1';
  
  // Basic browser/OS detection
  // In a real app, use a library like 'ua-parser-js' for better detail
  const hashedRefresh = hashToken(refreshToken);

  return await db.session.create({
    data: {
      userId,
      refreshToken: hashedRefresh,
      userAgent: uaString,
      ipAddress: ip,
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days
    },
  });
};

export const revokeSession = async (sessionId: string) => {
  return await db.session.update({
    where: { id: sessionId },
    data: { isRevoked: true },
  });
};