// types/next-auth.d.ts
import NextAuth, { DefaultSession } from "next-auth";

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      role: "USER" | "ADMIN";
    } & DefaultSession["user"];

  }
  
  interface User {
    role?: "USER" | "ADMIN";
  }

  interface JWT {
    id: string;
    role: "USER" | "ADMIN";
  }
}
