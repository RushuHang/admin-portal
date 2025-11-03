import api from "../lib/api";
import type { BankStatement, FilterBankStatement } from "../types/BankStatement";

export async function getBankStatements(filters: FilterBankStatement): Promise<BankStatement[]> {
  const payload = {
    accountNumber: Number(filters.accountNumber),
    fromDate: filters.fromDate,
    toDate: filters.toDate,
    bankCode: Number(filters.bank),
    branchCode: "011",
    accountName: "",
    currency: "NPR",
  };

  const res = await api.post("/statements/recon", payload);
  return res.data?.data ?? [];
}
