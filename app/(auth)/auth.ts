import NextAuth, { type DefaultSession, customFetch } from "next-auth"
import { ZodError } from "zod"
import Credentials from "next-auth/providers/credentials"
import Google from "next-auth/providers/google"
import { signInSchema } from "@/src/lib/zod"
// Your own logic for dealing with plaintext password strings; be careful!
import { saltAndHashPassword, verifyPassword } from "@/src/utils/password"
import { createGuestUser, getUserFromDb } from "@/src/utils/db"
import { Dummy_Hash } from "@/src/lib/constants"

type UserType = "Regular" | "Guest"

declare module "next-auth" {
  interface Session extends DefaultSession {
    user: DefaultSession["user"] & {
      id: string;
      type: UserType;
    }
  }

  interface User {
    id?: string;
    email?: string | null;
    type: UserType;
  }

}



export const { handlers, auth, signIn, signOut } = NextAuth({
  
  providers: [
    Credentials({
      authorize: async (credentials) => {
        try {
          let user = null

          const { email, password } = await signInSchema.parseAsync(credentials)

          // logic to salt and hash password
          // const pwHash = saltAndHashPassword(password)

          // logic to verify if the user exists
          user = await getUserFromDb(email);
          if (!user) {
            // 防时序攻击：空跑密码验证
            await verifyPassword(password, Dummy_Hash);
            return null;
          }
          const isPasswordValid = await verifyPassword(password, user.password!);
          if (!isPasswordValid) return null;


          // return JSON object with the user data
          return { ...user, type: "Regular" };
        } catch (error) {
          if (error instanceof ZodError) {
            console.log("Zod验证错误：", error.issues);
          } else {
            console.log("授权异常：", error);
          }
        }
        return null
      },
    }),
    Credentials({
      id: "Guest",
      credentials: {},
      authorize: async (credentials) => {
        try {
          const guestUserResult = await createGuestUser()
          if (!guestUserResult || guestUserResult.length === 0) {

            return null; 
          }
          const [guestUser] = guestUserResult
          return { ...guestUser, type: "Guest" };
        } catch (error) {
          return null
        }

      }
    }),
    Google
  ],
  callbacks: {
    jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.type = user.type;
      }
      return token;
    },
    session({ session, token }) {
      if (token) {
        session.user.id = token.id as string;
        session.user.type = token.type as UserType;
      }
      return session;
    }
  }
})