import { db } from '@/lib/prisma';
import { hashToken } from '@/lib/auth-utils';
import { UAParser } from "ua-parser-js";

export const createSession = async (userId: string, req: Request, refreshToken: string) => {
  const uaString = req.headers.get('user-agent') || '';

  const forwardedFor = req.headers.get("x-forwarded-for");
  const realIp = req.headers.get("x-real-ip");

  let ip = "127.0.0.1";

  if (forwardedFor) {
    ip = forwardedFor.split(",")[0].trim();
  } else if (realIp) {
    ip = realIp;
  }

  const parser = new UAParser(uaString);
  const result = parser.getResult();

  // Basic browser/OS detection
  // In a real app, use a library like 'ua-parser-js' for better detail
  const hashedRefresh = hashToken(refreshToken);

  return await db.session.create({
    data: {
      userId,
      refreshToken: hashedRefresh,
      userAgent: uaString,
      browser: result.browser.name,
      os: result.os.name,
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