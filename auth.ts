import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { users } from "@/data/users";

export const { handlers, auth, signIn, signOut } = NextAuth({
  session: { strategy: "jwt" },
  providers: [
    Credentials({
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Mật khẩu", type: "password" },
      },
      async authorize(credentials) {
        const user = users.find(
          (item) =>
            item.email === credentials.email &&
            item.password === credentials.password,
        );
        if (!user) return null;
        return {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role,
        };
      },
    }),
  ],
  callbacks: {
    jwt({ token, user }) {
      if (user) token.role = user.role;
      return token;
    },
    session({ session, token }) {
      if (session.user) {
        const role = token.role;
        if (role !== "guest" && role !== "member" && role !== "admin") {
          throw new Error("Invalid user role in session");
        }
        session.user.id = token.sub ?? "";
        session.user.role = role;
      }
      return session;
    },
  },
});
