// src/app/services/sessionApi.ts
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

type ListArgs = {
  page: number;
  size: number;
  filters?: {
    sessionId?: string[];
    sessionDate?: string;
    status?: "ACTIVE" | "CALCULATED" | "PREPARED" | string;
  };
};

export const sessionApi = createApi({
  reducerPath: "sessionApi",
  baseQuery: fetchBaseQuery({
    baseUrl: import.meta.env.VITE_API_URL, // e.g. http://10.0.50.25:8002/api/v1
    prepareHeaders: (headers, { getState }) => {
      const token = (getState() as any).auth?.token;
      if (token) headers.set("Authorization", `Bearer ${token}`);
      return headers;
    },
  }),
  tagTypes: ["Sessions", "Settlement"],
  endpoints: (builder) => ({
    // POST: list sessions (kept as mutation because you manually fetch)
    listSessions: builder.mutation<any, ListArgs>({
      query: ({ page, size, filters }) => ({
        url: `/sessions/list?page=${page}&size=${size}`,
        method: "POST",
        body: filters ?? {},
      }),
      // optional: provide a list tag so other mutations can invalidate it
      // providesTags: [{ type: "Sessions", id: "LIST" }],
    }),

    // GET: settlement by id (used by your sub-table)
    getSettlementById: builder.query<any, string | number>({
      query: (id) => ({
        url: `/settlements/view/${id}`,
        method: "GET",
      }),
      providesTags: (_res, _err, id) => [{ type: "Settlement", id: String(id) }],
    }),

    //  NEW: MUTATION (even though backend uses GET) so we can invalidate caches
    calculateSettlementById: builder.mutation<any, string | number>({
      query: (id) => ({
        url: `/settlements/calculate/${id}`,
        method: "GET",
      }),
      // optional: invalidate to auto-refetch list and detail
      invalidatesTags: (_res, _err, id) => [
        { type: "Sessions", id: "LIST" },
        { type: "Settlement", id: String(id) },
      ],
    }),
  }),
});

export const {
  useListSessionsMutation,
  useGetSettlementByIdQuery,
  useCalculateSettlementByIdMutation, // ← make sure this is exported
} = sessionApi;
