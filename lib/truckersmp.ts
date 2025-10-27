const BASE = process.env.TRUCKERSMP_API || "https://api.truckersmp.com/v2";
export async function getTruckersMPPlayer(id: string) {
  const res = await fetch(`${BASE}/player/${id}`, { cache: "no-store" });
  if (!res.ok) throw new Error("TruckersMP API error");
  return res.json();
}
