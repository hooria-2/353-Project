import NextAuth from 'next-auth'
import CredentialsProvider from 'next-auth/providers/credentials'
import bcrypt from 'bcryptjs'
import { db } from '@/lib/db'
import { users } from '@/lib/db/schema'
import { eq } from 'drizzle-orm'
import type { JWT } from "next-auth/jwt"
import type { Session, User } from "next-auth"

export const authOptions = {
  providers: [ ... ],
  callbacks: { ... },
  pages: { signIn: '/login' },
  session: { strategy: 'jwt' as const },
}

const handler = NextAuth (authOptions)({
  providers: [
    CredentialsProvider({
      name: 'credentials',
      credentials: {
        email:    { label: 'Email',    type: 'email' },
        password: { label: 'Password', type: 'password' },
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
          user.passwordHash,
        )
        if (!valid) return null

        return {
          id:          user.id,
          email:       user.email,
          name:        user.displayName,
          role:        user.role,
        }
      },
    }),
  ],
  callbacks: {
    jwt({ token, user }: {token: JWT; user?: User}) {
      if (user) {
        token.id   = user.id
        token.role = (user as any).role
      }
      return token
    },
    session({ session, token }: {session: Session; token: JWT}) {
      if (session.user) {
        (session.user as any).id   = token.id
        ;(session.user as any).role = token.role
      }
      return session
    },
  },
  pages: {
    signIn: '/login',
  },
  session: { strategy: 'jwt' },
})


export { handler as GET, handler as POST }