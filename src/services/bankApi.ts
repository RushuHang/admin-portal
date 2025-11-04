import api from "../lib/api";
import type {
  ApiEnvelope,
  Bank,
  BankAccount,
  BankNarration,
  BankResponse,
} from "../types/bank";
import type { FilterBank } from "../types/FilterBank";

function removeFields<T, K extends keyof T>(obj: T, fields: K[]): Omit<T, K> {
  const copy = { ...obj };
  fields.forEach((field) => delete copy[field]);
  return copy;
}

export async function getBanks(): Promise<BankResponse> {
  const res = await api.get<BankResponse>("/smartpay/bank");
  return res.data;
}

export async function filterBanks(filters: FilterBank): Promise<BankResponse> {
  const res = await api.post<BankResponse>("/smartpay/bank/filter", filters);
  return res.data;
}

export async function getBankByCode(
  bankCode: string
): Promise<{ data: Bank | null }> {
  try {
    // const res = await getBanks();
    // const bank = res.data.find((b) => b.bankCode === bankCode);
    const res = await api.get<ApiEnvelope<Bank>>(`/smartpay/bank/${bankCode}`);
    const bank = res.data.data;

    if (!bank) {
      return { data: null };
    }

    // 🔹 remove bankId from accounts
    const accountsRes = await api.get<ApiEnvelope<BankAccount[]>>(
      `/smartpay/bank/${bankCode}/accounts`
    );
    bank.accounts = (accountsRes.data.data ?? []).map((item) =>
      removeFields(item, ["bankId"])
    );

    const narrationsRes = await api.get<ApiEnvelope<BankNarration[]>>(
      `/smartpay/bank/${bankCode}/narrations`
    );
    // bank.narrations = narrationsRes.data.data;
    bank.narrations = (narrationsRes.data.data ?? []).map((item) =>
      removeFields(item, ["bankId"])
    );

    return { data: bank };
  } catch (error) {
    console.error("Failed to fetch bank by code:", error);
    return { data: null };
  }
}
