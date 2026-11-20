import NextAuth, { CredentialsSignin, User } from "next-auth"
import Credentials from "next-auth/providers/credentials"
import z, { email } from "zod"
import prisma from "@/lib/prisma";
import * as bcrypt from "bcrypt-ts"

export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [
    Credentials({
      credentials: {
        email: {
          type: "email",
          label: "Email",
        },
        password: {
          type: "password",
          label: "Password",
        },
      },
      authorize: async (credentials) => {
        let credSchema = z.object({
          email: z.email(),
          password: z.string()
        })
        if (!credSchema.validate(credentials))
          return null

        let thisUser = await prisma.user.findUnique({
          where: { email: credentials.email }
        })
        if (!thisUser)
          throw new CredentialsSignin("invalid email")
        if (!(await bcrypt.compare(credentials.password, thisUser!.pwd_hash)))
          throw new CredentialsSignin("invaild password")

        let truncatedUser: User = {
          id: thisUser.id,
          name: thisUser.name,
          email: thisUser.email,
          image: thisUser.prof_pic_oid ? process.env.R2_URL as string + thisUser.prof_pic_oid : null
        }
        return truncatedUser
      }
    })
  ],
  pages: {
    signIn: "/login",
  },
  callbacks: {
    jwt({ token, user }) {
      if (user) { // User is available during sign-in
        token.id = user.id
      }
      return token
    },
    session({ session, token }:any) {
      session.user.id = token.id
      return session
    },
  },
})