"use client";
import { useState } from "react";
export default function ApplyPage() {
  const [loading, setLoading] = useState(false);
  const [ok, setOk] = useState<string | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const [form, setForm] = useState({ discordName:"", truckersmpId:"", region:"", experience:"", availability:"", whyJoin:"", notes:"" });
  function update(k, v){ setForm(p=>({...p, [k]:v})); }
  async function submit(e){ e.preventDefault(); setErr(null); setOk(null); setLoading(true);
    const res = await fetch("/api/apply", { method:"POST", headers:{ "Content-Type":"application/json" }, body: JSON.stringify(form) });
    setLoading(false);
    if(!res.ok){ const data = await res.json().catch(()=>({error:"Application failed"})); setErr(data.error || "Application failed"); return; }
    setOk("Thanks! Your application has been received. A staff member will review it soon.");
    setForm({ discordName:"", truckersmpId:"", region:"", experience:"", availability:"", whyJoin:"", notes:"" });
  }
  return (
    <div className="max-w-2xl mx-auto grid gap-4">
      <h1 className="text-xl font-semibold">Apply to join Essex Haulage VTC</h1>
      <div className="card">
        {ok && <p className="text-green-700 mb-3">{ok}</p>}
        {err && <p className="text-red-600 mb-3">{err}</p>}
        <form onSubmit={submit} className="grid gap-3">
          <div><label className="label">Discord name</label><input className="input" value={form.discordName} onChange={e=>update("discordName", e.target.value)} required /></div>
          <div className="grid grid-cols-2 gap-3">
            <div><label className="label">TruckersMP ID</label><input className="input" value={form.truckersmpId} onChange={e=>update("truckersmpId", e.target.value)} /></div>
            <div><label className="label">Region / Timezone</label><input className="input" value={form.region} onChange={e=>update("region", e.target.value)} placeholder="e.g., UK / GMT" /></div>
          </div>
          <div><label className="label">Experience</label><input className="input" value={form.experience} onChange={e=>update("experience", e.target.value)} /></div>
          <div><label className="label">Availability</label><input className="input" value={form.availability} onChange={e=>update("availability", e.target.value)} /></div>
          <div><label className="label">Why do you want to join?</label><textarea className="input" rows={5} value={form.whyJoin} onChange={e=>update("whyJoin", e.target.value)} required /></div>
          <div><label className="label">Anything else (optional)</label><textarea className="input" rows={3} value={form.notes} onChange={e=>update("notes", e.target.value)} /></div>
          <button className="btn btn-primary w-max" disabled={loading}>{loading ? "Submitting..." : "Submit application"}</button>
        </form>
      </div>
    </div>
  );
}
