import { prisma } from "@/lib/prisma";
export const metadata = { title: "Drivers • Essex Haulage Tracker" };
export default async function DriversPage() {
  const users = await prisma.user.findMany({
    select: { id: true, discordName: true, role: true, jobs: { where: { status: "APPROVED" }, select: { drivenKm: true, income: true } } },
    orderBy: { discordName: "asc" }
  });
  const rows = users.map(u => ({ id: u.id, name: u.discordName || "Member", role: u.role, jobs: u.jobs.length, km: u.jobs.reduce((a,b)=>a+(b.drivenKm||0),0), income: u.jobs.reduce((a,b)=>a+(b.income||0),0) }));
  return (
    <div className="grid gap-4">
      <h1 className="text-xl font-semibold">Drivers</h1>
      <div className="card overflow-x-auto">
        <table className="table">
          <thead><tr><th>Driver</th><th>Role</th><th>Approved jobs</th><th>Total KM</th><th>Total €</th></tr></thead>
          <tbody>{rows.map(r => (<tr key={r.id}><td>{r.name}</td><td><span className="badge">{r.role}</span></td><td>{r.jobs}</td><td>{r.km.toLocaleString()}</td><td>€{r.income.toLocaleString()}</td></tr>))}</tbody>
        </table>
      </div>
    </div>
  );
}
