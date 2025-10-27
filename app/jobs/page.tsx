import { prisma } from "@/lib/prisma";
import Link from "next/link";

export default async function JobsPage() {
  const jobs = await prisma.job.findMany({ orderBy: { createdAt: "desc" }, include: { user: true }, take: 50 });
  return (
    <div className="grid gap-4">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold">Recent jobs</h1>
        <Link href="/jobs/new" className="btn btn-primary">Log a job</Link>
      </div>
      <div className="card overflow-x-auto">
        <table className="table">
          <thead><tr>
            <th>Date</th><th>Driver</th><th>Game</th><th>Route</th><th>Cargo</th><th>KM</th><th>Income</th><th>Status</th>
          </tr></thead>
          <tbody>
            {jobs.map(j => (
              <tr key={j.id}>
                <td>{j.createdAt.toLocaleString()}</td>
                <td>{j.user?.discordName || "Member"}</td>
                <td>{j.game}</td>
                <td>{j.startCity} → {j.destination}</td>
                <td>{j.cargo}</td>
                <td>{j.drivenKm}</td>
                <td>€{j.income.toLocaleString()}</td>
                <td><span className={"badge " + (j.status === "PENDING" ? "status-pending" : j.status === "APPROVED" ? "status-approved" : "status-rejected")}>{j.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
