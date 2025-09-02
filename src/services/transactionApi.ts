import api from "../lib/api";
import type { TransactionResponse } from "../types/transaction";
import type { TransactionFilter } from "../types/transactionFilter";
import { toTxnQuery } from "../types/transactionFilter";


export async function getTransactionsFilter(
  page?: number,
  pageSize?: number,
  filters: TransactionFilter = {}
): Promise<TransactionResponse> {
  const payload = {
    ...(page !== undefined && { page }),
    ...(pageSize !== undefined && { pageSize }),
    ...toTxnQuery(filters), 
  };

  const res = await api.post<TransactionResponse>("/transaction/filter", payload);
  return res.data;
}
export async function getTransactionById(id:number): Promise<TransactionResponse> {
  const res = await api.get<TransactionResponse>(`/transaction/${id}`);
  return res.data;
}


export async function getTransactions(
): Promise<TransactionResponse> {

  const res = await api.get<TransactionResponse>("/transaction");
  return res.data;
}