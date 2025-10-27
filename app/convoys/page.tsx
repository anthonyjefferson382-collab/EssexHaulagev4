import { prisma } from "@/lib/prisma";
export default async function ConvoysPage() {
  const convoys = await prisma.convoy.findMany({ orderBy: { startAt: "asc" }, include: { createdBy: true } });
  return (
    <div className="grid gap-4">
      <h1 className="text-xl font-semibold">Convoys</h1>
      <div className="card">
        <table className="table">
          <thead><tr><th>When</th><th>Game</th><th>Route</th><th>Title</th><th>Host</th></tr></thead>
          <tbody>
            {convoys.map(c => (
              <tr key={c.id}>
                <td>{c.startAt.toLocaleString()}</td>
                <td>{c.game}</td>
                <td>{c.startCity} → {c.destination}</td>
                <td>{c.title}</td>
                <td>{c.createdBy.discordName || "Member"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
