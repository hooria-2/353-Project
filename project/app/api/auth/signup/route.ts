import { NextResponse } from 'next/server'
import bcrypt from 'bcryptjs'
import { db } from '@/lib/db'
import { users } from '@/lib/db/schema'
import { eq } from 'drizzle-orm'

export async function POST(req: Request) {
  const { email, password, displayName } = await req.json()

  if (!email || !password || !displayName) {
    return NextResponse.json({ error: 'All fields required' }, { status: 400 })
  }
  if (password.length < 6) {
    return NextResponse.json({ error: 'Password too short' }, { status: 400 })
  }

  const existing = db.select().from(users).where(eq(users.email, email)).get()
  if (existing) {
    return NextResponse.json({ error: 'Email already in use' }, { status: 400 })
  }

  const passwordHash = await bcrypt.hash(password, 10)
  db.insert(users).values({ email, passwordHash, displayName }).run()

  return NextResponse.json({ ok: true })
}