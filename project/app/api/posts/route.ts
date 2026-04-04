import { NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { posts, users } from '@/lib/db/schema'
import { eq } from 'drizzle-orm'
import { requireAuth } from '@/lib/auth'

export async function GET(req: Request) {
    const { searchParams } = new URL(req.url)
    const channelId = searchParams.get('channelId')
    if (!channelId) return NextResponse.json({ error: 'channelId required' }, { status: 400 })
    
    const result = db
        .select({
            id:         posts.id,
            title:      posts.title,
            body:       posts.body,
            createdAt:  posts.createdAt,
            authorName: users.displayName,
        })
        .from(posts)
        .leftJoin(users, eq(posts.authorId, users.id))
        .where(eq(posts.channelId, channelId))
        .all()

    return NextResponse.json(result)    
}

export async function POST(req: Request) {
  const { error, session } = await requireAuth()
  if (error) return error

  const { title, body, channelId } = await req.json()
  if (!title || !body || !channelId) {
    return NextResponse.json({ error: 'title, body and channelId required' }, { status: 400 })
  }

  const post = db.insert(posts).values({
    title,
    body,
    channelId,
    authorId: (session!.user as any).id,
  }).returning().get()

  return NextResponse.json(post, { status: 201 })
}