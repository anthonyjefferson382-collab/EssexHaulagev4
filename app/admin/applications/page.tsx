import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import Link from "next/link";
function hasStaffRole(role?: string) { return role === "ADMIN" || role === "MODERATOR"; }
export const dynamic = "force-dynamic";
export default async function AdminApplicationsPage({ searchParams }: { searchParams: { status?: string } }) {
  const session = await auth();
  const role = (session?.user as any)?.role as string | undefined;
  if (!hasStaffRole(role)) return <div className="card">Access denied. Staff only.</div>;
  const status = (searchParams?.status || "PENDING").toUpperCase();
  const where = ["PENDING","APPROVED","REJECTED"].includes(status) ? { status } : {};
  const apps = await prisma.application.findMany({ where, orderBy: { createdAt: "desc" } });
  return (
    <div className="grid gap-4">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold">Applications</h1>
        <Link className="btn" href="/admin/guide">Staff guide</Link>
      </div>
      <div className="flex gap-2 text-sm">
        <Link href="/admin/applications?status=PENDING" className="btn">Pending</Link>
        <Link href="/admin/applications?status=APPROVED" className="btn">Approved</Link>
        <Link href="/admin/applications?status=REJECTED" className="btn">Rejected</Link>
      </div>
      <div className="card overflow-x-auto">
        <table className="table">
          <thead><tr><th>When</th><th>Applicant</th><th>TruckersMP</th><th>Region</th><th>Experience</th><th>Status</th><th>Actions</th></tr></thead>
          <tbody>
            {apps.map(app => (
              <tr key={app.id}>
                <td>{app.createdAt.toLocaleString()}</td>
                <td>{app.discordName}</td>
                <td>{app.truckersmpId || "—"}</td>
                <td>{app.region || "—"}</td>
                <td className="max-w-[240px] truncate" title={app.experience || ""}>{app.experience || "—"}</td>
                <td><span className={"badge " + (app.status === "PENDING" ? "status-pending" : app.status === "APPROVED" ? "status-approved" : "status-rejected")}>{app.status}</span></td>
                <td className="flex gap-2">
                  <details className="relative">
                    <summary className="btn">View</summary>
                    <div className="absolute z-10 w-[min(90vw,42rem)] right-0 mt-2 p-4 card">
                      <h3 className="font-semibold mb-2">{app.discordName}</h3>
                      <p className="text-sm text-gray-500 mb-3">Why join:</p>
                      <p className="whitespace-pre-wrap mb-3">{app.whyJoin}</p>
                      {app.notes && (<><p className="text-sm text-gray-500 mb-1">Notes:</p><p className="whitespace-pre-wrap">{app.notes}</p></>)}
                    </div>
                  </details>
                  {app.status === "PENDING" && (
                    <>
                      <form action={`/api/applications/${app.id}/status`} method="post">
                        <input type="hidden" name="status" value="APPROVED" />
                        <button className="btn" style={{background:"#1f4acc", color:"#fff", borderColor:"#1f4acc"}}>Approve</button>
                      </form>
                      <form action={`/api/applications/${app.id}/status`} method="post">
                        <input type="hidden" name="status" value="REJECTED" />
                        <button className="btn" style={{background:"#e5383b", color:"#fff", borderColor:"#e5383b"}}>Reject</button>
                      </form>
                    </>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
