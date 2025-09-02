
import api from "../lib/api";
import type { TransactionResponse } from "../types/transaction";


export async function getTransactionsResponse(

): Promise<TransactionResponse> {
  const url = `/transaction`;
  const res = await api.get<TransactionResponse>(url);
  return res.data;
}


export async function getTransactionsOnly(
  page: number,
  pageSize: number,
  categoryCode?: string
): Promise<{ rows: TransactionResponse["data"]; total: number }> {
  const env = await getTransactionsResponse(page, pageSize, categoryCode);
  return { rows: env.data, total: env.total ?? env.data.length };
}
