import type { Billionaire, BillionaireDetail } from "./types";

const BASE_URL = "https://billions-api.nomadcoders.workers.dev";

export async function getBillionaires(): Promise<Billionaire[]> {
  const res = await fetch(`${BASE_URL}/`, {
    next: { revalidate: 60 * 60 },
  });

  if (!res.ok) throw new Error("Failed to fetch billionaires");
  const data = await res.json();
  return data;
}

export async function getBillionaire(id: string): Promise<BillionaireDetail> {
  const res = await fetch(`${BASE_URL}/person/${id}`, {
    next: { revalidate: 60 * 60 },
  });

  if (!res.ok) throw new Error("Failed to fetch billionaire");
  return res.json();
}
