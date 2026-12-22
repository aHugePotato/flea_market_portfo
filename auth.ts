import NextAuth, { AuthError, CredentialsSignin, User } from "next-auth"
import Credentials from "next-auth/providers/credentials"
import Google from "next-auth/providers/google"
import z, { email } from "zod"
import prisma from "@/lib/prisma";
import * as bcrypt from "bcrypt-ts"
import type { Provider } from "next-auth/providers"
import uploadGoogleProfilePicture from "@/lib/uploadGoogleProfilePicture"

const providers: Provider[] = [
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
      if (!thisUser.pwd_hash || !(await bcrypt.compare(credentials.password, thisUser.pwd_hash)))
        throw new CredentialsSignin("invaild password")

      let truncatedUser: User = {
        id: thisUser.id,
        name: thisUser.name,
        email: thisUser.email,
        image: thisUser.prof_pic_oid
      }
      return truncatedUser
    }
  }),
  Google
]

export const providerMap = providers
  .map((provider) => {
    if (typeof provider === "function") {
      const providerData = provider()
      return { id: providerData.id, name: providerData.name }
    } else {
      return { id: provider.id, name: provider.name }
    }
  })
  .filter((provider) => provider.id !== "credentials")


export const { handlers, signIn, signOut, auth } = NextAuth({
  providers,
  pages: {
    signIn: "/login",
  },
  callbacks: {
    async jwt({ token, user, account }) {
      if (!user)
        return token
      token.id = user.id
      if (account?.provider === "google" && user.email) {
        let dbUser = await prisma.user.findUnique({ where: { email: user.email } })
        if (!dbUser)
          dbUser = await prisma.user.create({
            data: {
              id: crypto.randomUUID(),
              email: user.email,
              name: user.name ?? "",
              prof_pic_oid: token.picture && (await uploadGoogleProfilePicture(token.picture)) || null
            }
          });
        token.email = dbUser.email
        token.name = dbUser.name
        token.picture = dbUser.prof_pic_oid
        token.id = dbUser.id
      }
      return token
    },
    session({ session, token }: any) {
      session.user.id = token.id
      return session
    },
    // signIn({ account, profile }) {
    //   if (account?.provider === "google")
    //     //メール認証済みのアカウントのみ
    //     return profile?.email_verified === true
    //   return true
    // },
  },
  trustHost: true,
})