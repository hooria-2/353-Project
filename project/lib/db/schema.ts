import {sqliteTable, text, integer, unique} from 'drizzle-orm/sqlite-core'

export const users = sqliteTable( 'users', {
    id:             text('id').primaryKey().$defaultFn(() => crypto.randomUUID()),
    email:          text('email').notNull().unique(),
    passwordHash:   text('password_hash').notNull(),
    displayName:    text('display_Name').notNull(),
    role:           text('role').notNull().default('user'),
    createdAt:      integer('created_at', { mode: 'timestamp'})
                    .$defaultFn(() => new Date()), 
})

export const channels = sqliteTable('channels', {
    id:             text('id').primaryKey().$defaultFn(() => crypto.randomUUID()),
    name:           text('name').notNull().unique(),
    description:    text('description'),
    createdBy:      text('created_by').notNull().references(() => users.id),
     createdAt:      integer('created_at', { mode: 'timestamp'})
                    .$defaultFn(() => new Date()), 

})

export const posts = sqliteTable('posts', {
    id:             text('id').primaryKey().$defaultFn(() => crypto.randomUUID()),
    title:          text('title').notNull(),
    body:           text('body').notNull(),
    channelId:      text('channel_id').notNull().references(() => channels.id),
    authorId:       text('author_id').notNull().references(() => users.id),
     createdAt:      integer('created_at', { mode: 'timestamp'})
                    .$defaultFn(() => new Date()), 

})

export const replies = sqliteTable('replies', {
    id:             text('id').primaryKey().$defaultFn(() => crypto.randomUUID()),
    body:           text('body').notNull(),
    postId:        text('post_id').notNull().references(() => posts.id),
    authorId:       text('author_id').notNull().references(() => users.id),
    parentReplyId:  text('parent_reply_id').notNull(),  //parentReplyId has no .references() because it's self-referential (a reply pointing to another reply in the same table
     createdAt:      integer('created_at', { mode: 'timestamp'})
                    .$defaultFn(() => new Date()), 

})

export const vote = sqliteTable('vote', {
    id:             text('id').primaryKey().$defaultFn(() => crypto.randomUUID()),
    userId:         text('user_id').notNull().references(() => users.id),
    targetType:     text('target_type').notNull(),
    targetId:       text('target_id').notNull(),
    value:          integer('value').notNull(),
    }, (t) => ({
        uniq: unique().on(t.userId, t.targetType, t.targetId )
}))

export const attachment = sqliteTable('attachment', {
    id:             text('id').primaryKey().$defaultFn(() => crypto.randomUUID()),
    targetType:     text('target_type').notNull(),
    targetId:       text('target_id').notNull(),
    mimeType:       text('mime_type').notNull(),
    sizesBytes:     integer('size_bytes').notNull(),
    path:           text('path').notNull(),
})
