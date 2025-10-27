"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function NewJobPage() {
  const [form, setForm] = useState({ game: "ETS2", startCity: "", destination: "", cargo: "", distanceKm: 0, drivenKm: 0, income: 0, damagePct: 0, trailerDamagePct: 0, truck: "", trailer: "", startTime: "", endTime: "", proofImage: "", notes: "" });
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();
  function update(k, v){ setForm(p => ({...p, [k]: v})); }
  async function submit(e){ e.preventDefault(); setError(null);
    const res = await fetch("/api/jobs", { method:"POST", headers:{ "Content-Type":"application/json" }, body: JSON.stringify(form) });
    if (!res.ok) { const data = await res.json().catch(()=>({error:"Failed"})); setError(data.error || "Failed to submit"); return; }
    router.push("/jobs");
  }
  return (
    <div className="max-w-2xl mx-auto card">
      <h1 className="text-xl font-semibold mb-4">Log a job</h1>
      {error && <p className="text-red-600 mb-2">{error}</p>}
      <form onSubmit={submit} className="grid gap-3">
        <div className="grid grid-cols-2 gap-3">
          <div><label className="label">Game</label><select className="input" value={form.game} onChange={e=>update("game", e.target.value)}><option>ETS2</option><option>ATS</option></select></div>
          <div><label className="label">Cargo</label><input className="input" value={form.cargo} onChange={e=>update("cargo", e.target.value)} /></div>
          <div><label className="label">Start city</label><input className="input" value={form.startCity} onChange={e=>update("startCity", e.target.value)} /></div>
          <div><label className="label">Destination</label><input className="input" value={form.destination} onChange={e=>update("destination", e.target.value)} /></div>
          <div><label className="label">Planned distance (km)</label><input type="number" className="input" value={form.distanceKm} onChange={e=>update("distanceKm", Number(e.target.value))} /></div>
          <div><label className="label">Driven distance (km)</label><input type="number" className="input" value={form.drivenKm} onChange={e=>update("drivenKm", Number(e.target.value))} /></div>
          <div><label className="label">Income (€)</label><input type="number" className="input" value={form.income} onChange={e=>update("income", Number(e.target.value))} /></div>
          <div><label className="label">Truck</label><input className="input" value={form.truck} onChange={e=>update("truck", e.target.value)} /></div>
          <div><label className="label">Trailer</label><input className="input" value={form.trailer} onChange={e=>update("trailer", e.target.value)} /></div>
          <div><label className="label">Truck damage %</label><input type="number" className="input" value={form.damagePct} onChange={e=>update("damagePct", Number(e.target.value))} /></div>
          <div><label className="label">Trailer damage %</label><input type="number" className="input" value={form.trailerDamagePct} onChange={e=>update("trailerDamagePct", Number(e.target.value))} /></div>
          <div><label className="label">Start time</label><input type="datetime-local" className="input" value={form.startTime} onChange={e=>update("startTime", e.target.value)} /></div>
          <div><label className="label">End time</label><input type="datetime-local" className="input" value={form.endTime} onChange={e=>update("endTime", e.target.value)} /></div>
          <div className="col-span-2"><label className="label">Proof image URL</label><input className="input" value={form.proofImage} onChange={e=>update("proofImage", e.target.value)} /></div>
          <div className="col-span-2"><label className="label">Notes</label><textarea className="input" rows={4} value={form.notes} onChange={e=>update("notes", e.target.value)} /></div>
        </div>
        <button className="btn btn-primary w-max mt-2">Submit job</button>
      </form>
    </div>
  );
}
