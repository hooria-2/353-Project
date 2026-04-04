import Database from 'better-sqlite3'
import { drizzle } from 'drizzle-orm/better-sqlite3'
import bcrypt from 'bcryptjs'
import * as schema from './schema'

const sqlite = new Database('./dev.db')
const db = drizzle(sqlite, { schema })

async function main() {
  const adminId   = crypto.randomUUID()
  const userId    = crypto.randomUUID()
  const channelId = crypto.randomUUID()
  const postId    = crypto.randomUUID()

  db.insert(schema.users).values([
    {
      id:           adminId,
      email:        'admin@example.com',
      passwordHash: await bcrypt.hash('admin123', 10),
      displayName:  'Admin',
      role:         'admin',
    },
    {
      id:           userId,
      email:        'user@example.com',
      passwordHash: await bcrypt.hash('user123', 10),
      displayName:  'Alice',
    },
  ]).run()

    db.insert(schema.channels).values({
    id:          channelId,
    name:        'general',
    description: 'General programming questions',
    createdBy:   adminId,
  }).run()

  db.insert(schema.posts).values({
    id:        postId,
    title:     'Welcome to the Q&A tool!',
    body:      'Ask your programming questions here.',
    channelId: channelId,
    authorId:  adminId,
  }).run()

  console.log('Seeded successfully')
  sqlite.close()
}

main().catch(console.error)