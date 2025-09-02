
import api from "../lib/api";
import type { TransactionResponse } from "../types/transaction";


export async function getTransactionsResponse(
  page: number,
  pageSize: number,
  // categoryCode?: string
): Promise<TransactionResponse> {
  const url = `/transaction?page=${page}&pageSize=${pageSize}`;
  // const body = categoryCode ? { categoryCode } : {};s
  const body = {};
  const res = await api.post<TransactionResponse>(url, body);
  return res.data; 
}


// export async function getTransactionsOnly(
//   page: number,
//   pageSize: number,
//   categoryCode?: string
// ): Promise<{ rows: TransactionResponse["data"]; total: number }> {
//   const env = await getTransactionsResponse(page, pageSize, categoryCode);
//   return { rows: env.data, total: env.total ?? env.data.length };
// }
