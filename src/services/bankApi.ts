import api from "../lib/api";
import type { BankResponse } from "../types/bank";

export async function getBanks(): Promise<BankResponse> {
  const res = await api.get<BankResponse>("/bank");
  return res.data;
}
