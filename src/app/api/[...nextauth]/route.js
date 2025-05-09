import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import GoogleProvider from "next-auth/providers/google";

import axiosInstance from "@/lib/axios-instance";

const authOptions = NextAuth({
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      profile: async (profile, tokens) => {
        try {
          // Send Google token to backend to authenticate
          const { data } = await axiosInstance.post(
            `${process.env.NEXT_PUBLIC_API_BASE_URL}/auth/google`,
            {
              token: tokens.id_token,
            },
            {
              headers: { "Content-Type": "application/json" },
            }
          );

          return {
            id: data.id,
            email: data.email,
            username: data.username,
            role: data.role,
            token: data.token,
            refreshToken: data.refreshToken,
          };
        } catch (error) {
          console.error("Google auth error:", error);
          return null;
        }
      },
    }),
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        try {
          const { data: user } = await axiosInstance.post(
            `${process.env.NEXT_PUBLIC_API_BASE_URL}/auth/login`,
            credentials,
            {
              headers: { "Content-Type": "application/json" },
            }
          );

          if (user && user.token) {
            return user;
          }
          return null;
        } catch (error) {
          console.error("Login error:", error);
          return null;
        }
      },
    }),
  ],
  secret: process.env.NEXTAUTH_SECRET,
  session: { strategy: "jwt", maxAge: 30 * 24 * 60 * 60 },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.accessToken = user.token;
        token.refreshToken = user.refreshToken;
        token.id = user.id;
        token.email = user.email;
        token.username = user.username;
        token.role = user.role;
      }
      // For Google auth after backend returns JWT
      if (account?.provider === "google" && user?.token) {
        token.accessToken = user.token;
        token.refreshToken = user.refreshToken;
      }

      return token;
    },

    async session({ session, token }) {
      session.accessToken = token.accessToken;
      session.user = {
        id: token.id,
        email: token.email,
        username: token.username,
        role: token.role,
      };
      return session;
    },
  },
  pages: {
    signIn: "/auth/signin", // Custom sign-in page
  },
});

export const POST = NextAuth(authOptions);
export const GET = NextAuth(authOptions);
