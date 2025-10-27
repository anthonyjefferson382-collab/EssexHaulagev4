import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import Link from "next/link";

export default async function ProfilePage() {
  const session = await auth();
  if (!session?.user) return <div className="card">Please <a className="link" href="/api/auth/signin">sign in</a>.</div>;
  const user = await prisma.user.findFirst({ where: { discordId: (session.user as any).sub! } });
  if (!user) return <div className="card">User not found</div>;
  return (
    <div className="grid gap-4">
      <section className="card">
        <h1 className="text-xl font-semibold">Your profile</h1>
        <p className="text-gray-600 dark:text-gray-300">Signed in as {user.discordName}</p>
        <div className="grid grid-cols-2 gap-3 mt-3">
          <div>TruckersMP ID: {user.truckersmpId || <Link className="link" href="/profile/link">link now</Link>}</div>
          <div>Steam ID: {user.steamId || "—"}</div>
          <div>Role: <span className="badge">{user.role}</span></div>
          <div>Total jobs: {await prisma.job.count({ where: { userId: user.id } })}</div>
        </div>
      </section>
    </div>
  );
}
