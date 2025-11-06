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
    baseUrl: import.meta.env.VITE_API_URL,
    prepareHeaders: (headers, { getState }) => {
      const token = (getState() as any).auth?.token;
      if (token) headers.set("Authorization", `Bearer ${token}`);
      return headers;
    },
  }),
  endpoints: (builder) => ({
    // 🔹 POST: list sessions with filters + pagination
    listSessions: builder.mutation<any, ListArgs>({
      query: ({ page, size, filters }) => ({
        url: `/sessions/list?page=${page}&size=${size}`,
        method: "POST",
        body: filters ?? {},
      }),
    }),

    // 🔹 GET: fetch settlement details by ID
   getSettlementById: builder.query<any, string | number>({
  query: (id) => {
    const fullUrl = `${import.meta.env.VITE_API_URL}/settlements/view/${id}`;
    console.log("Fetching settlement from:", fullUrl);
    return {
      url: `/settlements/view/${id}`,
      method: "GET",
    };
  },
}),

  }),
});

export const { useListSessionsMutation, useGetSettlementByIdQuery } = sessionApi;
