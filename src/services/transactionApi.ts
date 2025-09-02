import api from "../lib/api";
import type { TransactionResponse } from "../types/transaction";
import type { TransactionFilter } from "../types/transactionFilter";
import { toTxnQuery } from "../types/transactionFilter";

export async function getTransactionsFilter(
  page?: number,
  pageSize?: number,
  filters: TransactionFilter = {}
): Promise<TransactionResponse> {
  const query = toTxnQuery(filters);

  const params =
    page !== undefined || pageSize !== undefined || Object.keys(query).length > 0
      ? {
          ...(page !== undefined && { page }),      
          ...(pageSize !== undefined && { pageSize }), 
          ...query,
        }
      : undefined;

  const res = await api.post<TransactionResponse>("/transaction/filter", { params });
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