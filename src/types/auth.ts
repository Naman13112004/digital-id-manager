export interface User {
  id: string;
  email: string;
  fullName: string;
  createdAt: string; // ISO string (NOT Date)
  updatedAt: string; // ISO string
}

export interface Session {
  id: string;
  userId: string;

  userAgent?: string | null;
  browser?: string | null;
  os?: string | null;
  ipAddress?: string | null;

  isRevoked: boolean;

  lastActivity: string; // ISO string
  expiresAt: string;    // ISO string
  createdAt: string;    // ISO string

  isCurrent: boolean;
}
