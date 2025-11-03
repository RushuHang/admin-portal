import {createApi, fetchBaseQuery} from "@reduxjs/toolkit/query/react";

type ListArgs = {
  page:number,
  size:number,
  filters?: Record<string,unknown>;
}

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
    listSessions:builder.mutation<any,ListArgs>({
      query:({page,size,filters})=>({
        url:"/sessions/list",
        method:"POST",
        params:{page,size},
        body: filters??{}
      })
    })
  })
})

export const {useListSessionsMutation} = sessionApi;