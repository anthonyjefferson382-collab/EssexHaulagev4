import { prisma } from "@/lib/prisma";
export default async function LeaderboardsPage() {
  const byJobs = await prisma.user.findMany({ include: { _count: { select: { jobs: { where: { status: "APPROVED" } } } } }, orderBy: { jobs: { _count: "desc" } }, take: 20 });
  const byKm = await prisma.user.findMany({ select: { id: true, discordName: true, jobs: { where: { status: "APPROVED" }, select: { drivenKm: true } } }, take: 100 });
  const kmAgg = byKm.map(u => ({ id: u.id, name: u.discordName || "Member", totalKm: u.jobs.reduce((a,b)=>a+(b.drivenKm||0),0) })).sort((a,b)=>b.totalKm-a.totalKm).slice(0,20);
  const byIncome = await prisma.user.findMany({ select: { id: true, discordName: true, jobs: { where: { status: "APPROVED" }, select: { income: true } } }, take: 100 });
  const incomeAgg = byIncome.map(u => ({ id: u.id, name: u.discordName || "Member", total: u.jobs.reduce((a,b)=>a+(b.income||0),0) })).sort((a,b)=>b.total-a.total).slice(0,20);
  return (
    <div className="grid gap-6">
      <h1 className="text-xl font-semibold">Leaderboards</h1>
      <section className="card overflow-x-auto">
        <h2 className="font-semibold mb-2">Most Jobs</h2>
        <table className="table"><thead><tr><th>#</th><th>Driver</th><th>Approved jobs</th></tr></thead><tbody>
          {byJobs.map((u,i)=>(<tr key={u.id}><td>{i+1}</td><td>{u.discordName || "Member"}</td><td>{(u as any)._count.jobs}</td></tr>))}
        </tbody></table>
      </section>
      <section className="card overflow-x-auto">
        <h2 className="font-semibold mb-2">Total Kilometres</h2>
        <table className="table"><thead><tr><th>#</th><th>Driver</th><th>KM</th></tr></thead><tbody>
          {kmAgg.map((u,i)=>(<tr key={u.id}><td>{i+1}</td><td>{u.name}</td><td>{u.totalKm.toLocaleString()}</td></tr>))}
        </tbody></table>
      </section>
      <section className="card overflow-x-auto">
        <h2 className="font-semibold mb-2">Total Income</h2>
        <table className="table"><thead><tr><th>#</th><th>Driver</th><th>€</th></tr></thead><tbody>
          {incomeAgg.map((u,i)=>(<tr key={u.id}><td>{i+1}</td><td>{u.name}</td><td>€{u.total.toLocaleString()}</td></tr>))}
        </tbody></table>
      </section>
    </div>
  );
}
