import api from "../lib/api";
import type { BankResponse } from "../types/bank";

export async function getBanks(): Promise<BankResponse> {
  const res = await api.get<BankResponse>("/bank");
  return res.data;
}

export async function getBankByCode(bankCode: string): Promise<{ data: Bank | null }> {
  try {
    const res = await getBanks();
    const bank = res.data.find(b => b.bankCode === bankCode);
    return { data: bank || null };
  } catch (error) {
    console.error('Failed to fetch bank by code:', error);
    return { data: null };
  }
}