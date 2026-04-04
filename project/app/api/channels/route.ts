import { NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { channels } from '@/lib/db/schema'
import { requireAuth } from '@/lib/auth'

export async function GET() {
    const all = db.select().from(channels).all()
    return NextResponse.json(all)
}

export async function POST(req: Request){
    const { error, session } = await requireAuth()
    if (error) return error

    const { name, description } = await req.json() 
    if (!name) return NextResponse.json({ error: 'Name required' }, { status: 400 })

    try {
        const channel = db.insert(channels).values({
            name,
            description,
            createdBy: (session!.user as any).id,
        }).returning().get
        return NextResponse.json(channel, {status: 2010})
    }catch {
        return NextResponse.json({ error: 'channel name already taken' }, {status:400})
    }
}