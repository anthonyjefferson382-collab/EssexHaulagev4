import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { postDiscordWebhook } from "@/lib/discord";
function hasStaffRole(role?: string) { return role === "ADMIN" || role === "MODERATOR"; }
export async function POST(req: Request, { params }: { params: { id: string } }) {
  const session = await auth();
  const role = (session?.user as any)?.role as string | undefined;
  if (!hasStaffRole(role)) return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  const formData = await req.formData();
  const status = (formData.get("status") as string || "").toUpperCase();
  if (!["APPROVED","REJECTED"].includes(status)) return NextResponse.json({ error: "Invalid status" }, { status: 400 });
  const app = await prisma.application.update({ where: { id: params.id }, data: { status: status as any } });
  if (status === "APPROVED") await postDiscordWebhook(`✅ Application approved: **${app.discordName}**`);
  else await postDiscordWebhook(`❌ Application rejected: **${app.discordName}**`);
  return NextResponse.redirect(new URL("/admin/applications", req.url));
}
