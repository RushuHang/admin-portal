import api from "../lib/api";
import type { ApiEnvelope, Bank, BankAccount, BankNarration, BankResponse } from "../types/bank";
import type { FilterBank } from "../types/FilterBank";

export async function getBanks(): Promise<BankResponse> {
  const res = await api.get<BankResponse>("/bank");
  return res.data;
}

export async function filterBanks(filters: FilterBank): Promise<BankResponse> {
  const res = await api.post<BankResponse>("/bank/filter", filters);
  return res.data;
}

export async function getBankByCode(bankCode: string): Promise<{ data: Bank | null }> {
 try {
    const res = await getBanks();
    const bank = res.data.find((b) => b.bankCode === bankCode);

    if (!bank) {
      return { data: null };
    }

    const accountsRes = await api.get<ApiEnvelope<BankAccount[]>>(
      `/bank/${bankCode}/accounts`
    );
    bank.accounts = accountsRes.data.data;

    const narrationsRes = await api.get<ApiEnvelope<BankNarration[]>>(
      `/bank/${bankCode}/narrations`
    );
    bank.narrations = narrationsRes.data.data;

    return { data: bank };
  } catch (error) {
    console.error("Failed to fetch bank by code:", error);
    return { data: null };
  }
}