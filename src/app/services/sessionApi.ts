import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

type ListArgs = {
  page: number;
  size: number;
  filters?: Record<string, unknown>;
};

export const sessionApi = createApi({
  reducerPath: "sessionApi",
  baseQuery: fetchBaseQuery({
    baseUrl: import.meta.env.VITE_API_URL,
    prepareHeaders: (headers, { getState }) => {
      const token = (getState() as any).auth.token;
      if (token) headers.set("Authorization", `Bearer ${token}`);
      return headers;
    },
  }),
  endpoints: (builder) => ({
    listSessions: builder.mutation<any, ListArgs>({
      query: ({ page, size, filters }) => {
        const fullUrl = `${import.meta.env.VITE_API_URL}/sessions/list?page=${page}&size=${size}`;
        console.log("📡 Fetching sessions from:", fullUrl);
        return {
          url: `/sessions/list?page=${page}&size=${size}`,
          method: "POST",
          body: filters ?? {},
        };
      },
    }),
  }),
});

export const { useListSessionsMutation } = sessionApi;
