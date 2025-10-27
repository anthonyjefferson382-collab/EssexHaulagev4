import { NextResponse } from "next/server";
import { z } from "zod";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { postDiscordWebhook } from "@/lib/discord";

const schema = z.object({
  game: z.enum(["ETS2","ATS"]),
  startCity: z.string().min(1),
  destination: z.string().min(1),
  cargo: z.string().min(1),
  distanceKm: z.number().int().min(0),
  drivenKm: z.number().int().min(0),
  income: z.number().int().min(0),
  damagePct: z.number().min(0).max(100),
  trailerDamagePct: z.number().min(0).max(100),
  truck: z.string().optional(),
  trailer: z.string().optional(),
  startTime: z.string().optional(),
  endTime: z.string().optional(),
  proofImage: z.string().url().optional(),
  notes: z.string().optional(),
});

export async function POST(req: Request) {
  const session = await auth();
  if (!session?.user) return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
  const body = await req.json();
  const parsed = schema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Invalid input" }, { status: 400 });

  const user = await prisma.user.findFirst({ where: { discordId: (session.user as any).sub! } });
  if (!user) return NextResponse.json({ error: "User not found" }, { status: 404 });

  const j = await prisma.job.create({
    data: {
      userId: user.id,
      ...parsed.data,
      startTime: parsed.data.startTime ? new Date(parsed.data.startTime) : null,
      endTime: parsed.data.endTime ? new Date(parsed.data.endTime) : null
    }
  });

  await postDiscordWebhook(`📝 New job submitted by **${user.discordName||"Member"}** — ${j.game} ${j.startCity} → ${j.destination} (${j.drivenKm} km)`);
  return NextResponse.json({ ok: true, id: j.id });
}
