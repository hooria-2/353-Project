import NextAuth, { User } from 'next-auth'
import CredentialsProvider  from 'next-auth/providers/credentials'
import bcrypt from 'bcryptjs'
import { db } from '@/lib/db'
import { users } from '@/lib/db/schema'
import { eq } from 'drizzle-orm'

const handler = NextAuth ({
    providers: [
        CredentialsProvider({
            name: 'credentials', 
            credentials: {
                email:      {label: 'Email', type: 'email'},
                password: {label: 'Password', type: 'password' },
            },
            async authorize(credentials) {
                if (!credentials?.email || !credentials?.password) return null

                const user = db
                    .select()
                    .from(users)
                    .where(eq(users.email, credentials.email))
                    .get()

                if (!user) return null
                
                const valid = await bcrypt.compare(
                    credentials.password,
                    user.passwordHash
                )
                if (!valid) return null

                return {
                    id:     user.id,
                    email:  user.email,
                    name:   user.displayName,
                    role:   user.role

                }
            },
        }),
    ], 
    //tokens for role based access
    callbacks: {
        jwt({ token, user }) {
            if (user) {
                token.id = user.id
                token.role = (user as any).role
            }
            return token
        },
        session({ session, token }) {
            if (session.user) {
                (session.user as any).id = token.id
                ;(session.user as any).role = token.role
            }
            return session
        },
    },
    pages: {
        signIn: '/login',
    },
    session: { strategy: 'jwt '},
})

export { handler as GET, handler as POST }