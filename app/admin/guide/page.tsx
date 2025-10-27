import { auth } from "@/auth";
function hasStaffRole(role?: string) { return role === "ADMIN" || role === "MODERATOR"; }
export default async function StaffGuidePage() {
  const session = await auth();
  const role = (session?.user as any)?.role as string | undefined;
  if (!hasStaffRole(role)) return <div className="card">Access denied. Staff only.</div>;
  return (
    <div className="grid gap-4">
      <h1 className="text-xl font-semibold">Staff Guide</h1>
      <div className="card">
        <h2 className="font-semibold">Workflow</h2>
        <ol className="list-decimal ml-6 space-y-2 mt-2">
          <li>Check <strong>Pending</strong> applications in the Admin → Applications dashboard.</li>
          <li>Open <strong>View</strong> to read the applicant’s full details.</li>
          <li><strong>Approve</strong> if they meet standards; otherwise <strong>Reject</strong>.</li>
          <li>Discord webhook announces outcomes in your staff channel automatically.</li>
        </ol>
        <h3 className="font-semibold mt-4">Guidelines</h3>
        <ul className="list-disc ml-6 space-y-1">
          <li>Be respectful in all communications.</li>
          <li>Consider TruckersMP history and convoy etiquette.</li>
          <li>Encourage new members to read <code>/rules</code> and join the next convoy.</li>
        </ul>
      </div>
    </div>
  );
}
