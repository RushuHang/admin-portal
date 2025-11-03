import {createApi, fetchBaseQuery} from "@reduxjs/toolkit/query/react";

export const sessionApi = createApi({
  reducerPath: "sessionApi",
  baseQuery: fetchBaseQuery({
  baseUrl:import.meta.env.VITE_API_URL_AUTH,
  prepareHeaders:(headers,{getState})=>{
    const token = (getState() as any ).auth.token;
    if(token) headers.set("Authorization", `Bearer ${token}`);
    return headers;
  }
  }),
  endpoints:(builder)=>({
    listSessions: builder.mutation({
      query:(body)=>({
        url: "/sessions/list",
        method: "POST",
        body,
      })
    })
  })
})

export const {useListSessionsMutation} = sessionApi;