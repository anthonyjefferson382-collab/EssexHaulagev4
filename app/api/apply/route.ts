import { NextResponse } from "next/server";
import { z } from "zod";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { postDiscordWebhook } from "@/lib/discord";

const schema = z.object({
  discordName: z.string().min(2),
  truckersmpId: z.string().optional(),
  region: z.string().optional(),
  experience: z.string().optional(),
  availability: z.string().optional(),
  whyJoin: z.string().min(10),
  notes: z.string().optional(),
});

export async function POST(req: Request) {
  const session = await auth(); // optional
  const body = await req.json();
  const parsed = schema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Invalid input" }, { status: 400 });
  const data = parsed.data;
  const app = await prisma.application.create({
    data: {
      discordName: data.discordName,
      discordId: (session?.user as any)?.sub ?? null,
      truckersmpId: data.truckersmpId || null,
      region: data.region || null,
      experience: data.experience || null,
      availability: data.availability || null,
      whyJoin: data.whyJoin,
      notes: data.notes || null,
      userId: (session?.user as any)?.id || null,
    }
  });
  await postDiscordWebhook(`📮 New VTC application from **${app.discordName}**${app.truckersmpId ? ` (TMP ${app.truckersmpId})` : ""}`);
  return NextResponse.json({ ok: true, id: app.id });
}
