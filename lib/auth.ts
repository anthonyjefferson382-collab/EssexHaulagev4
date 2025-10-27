import { prisma } from "./prisma";
import type { NextAuthConfig } from "next-auth";
import Discord from "next-auth/providers/discord";

export const authConfig = {
  providers: [Discord({
    clientId: process.env.DISCORD_CLIENT_ID!,
    clientSecret: process.env.DISCORD_CLIENT_SECRET!,
    authorization: { params: { scope: "identify email" } }
  })],
  callbacks: {
    async signIn({ user, profile }) {
      if (!profile) return true;
      const discordId = (profile as any).id;
      const discordName = (profile as any).global_name || (profile as any).username;
      await prisma.user.upsert({
        where: { discordId },
        update: { name: user.name ?? discordName, image: user.image ?? undefined, discordName },
        create: { discordId, discordName, name: user.name ?? discordName, email: user.email ?? undefined, image: user.image ?? undefined }
      });
      return true;
    },
    async session({ session, token }) {
      if (session?.user) {
        const discordId = token.sub as string | undefined;
        const dbUser = await prisma.user.findFirst({ where: { discordId } });
        if (dbUser) {
          (session.user as any).id = dbUser.id;
          (session.user as any).role = dbUser.role;
        }
      }
      return session;
    }
  },
  session: { strategy: "jwt" }
} satisfies NextAuthConfig;
