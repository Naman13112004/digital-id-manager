import { NextResponse } from 'next/server';
import bcrypt from 'bcrypt';
import { db } from '@/lib/prisma';
import { registerSchema } from '@/lib/validations/auth';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { email, password, fullName } = registerSchema.parse(body);

    const exists = await db.user.findUnique({ where: { email } });
    if (exists) return NextResponse.json({ error: "Email already in use" }, { status: 400 });

    const passwordHash = await bcrypt.hash(password, 12);

    const user = await db.user.create({
      data: { email, passwordHash, fullName }
    });

    return NextResponse.json({ message: "User created" }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: "Invalid data" }, { status: 400 });
  }
}