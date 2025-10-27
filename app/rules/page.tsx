export const metadata = { title: "Rules • Essex Haulage VTC" };
export default function RulesPage() {
  return (
    <div className="grid gap-4">
      <h1 className="text-xl font-semibold">Essex Haulage VTC Rules</h1>
      <div className="card">
        <ol className="list-decimal ml-6 space-y-2">
          <li>Be respectful to all members across Discord, TruckersMP, and in-game voice.</li>
          <li>Follow TruckersMP rules and convoy/event staff instructions.</li>
          <li>Use your VTC tag and keep your in-game name appropriate.</li>
          <li>No reckless driving or ramming; maintain safe convoy spacing.</li>
          <li>Jobs submitted must be genuine. No cheating/edited screenshots.</li>
          <li>Report issues to staff; avoid public arguments.</li>
          <li>Keep radio/voice comms clear during convoys and events.</li>
          <li>No VTC poaching or advertising other VTCs.</li>
        </ol>
      </div>
    </div>
  );
}
