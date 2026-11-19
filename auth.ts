import NextAuth from "next-auth"
import Credentials from "next-auth/providers/credentials"
import z from "zod"
import prisma from "@/lib/prisma";
import * as bcrypt from "bcrypt-ts"

export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [
    Credentials({
      credentials: {
        email: {
          type: "email",
          label: "Email",
          placeholder: "you@gmail.com",
        },
        password: {
          type: "password",
          label: "Password",
          placeholder: "*****",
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
          throw new AuthError("invalid_email")
        if (!(await bcrypt.compare(credentials.password, thisUser!.pwd_hash)))
          throw new AuthError("invaild_password")
        return thisUser
      }
    })
  ],
})