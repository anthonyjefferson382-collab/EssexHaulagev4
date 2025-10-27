export default function Brand() {
  return (
    <div className="card">
      <h1 className="text-xl font-semibold mb-2">Essex brand tokens</h1>
      <div className="grid grid-cols-3 gap-4">
        <div className="p-4 rounded-lg border bg-white"><div className="h-12 w-full rounded" style={{background:'#1f4acc'}}></div><p className="mt-2 text-sm">Blue #1f4acc</p></div>
        <div className="p-4 rounded-lg border bg-white"><div className="h-12 w-full rounded" style={{background:'#e5383b'}}></div><p className="mt-2 text-sm">Red #e5383b</p></div>
        <div className="p-4 rounded-lg border bg-white"><div className="h-12 w-full rounded" style={{background:'#ffffff', border:'1px solid #e5e7eb'}}></div><p className="mt-2 text-sm">White #ffffff</p></div>
      </div>
    </div>
  );
}
