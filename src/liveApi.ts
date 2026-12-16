import {createApi,fetchBaseQuery} from '@reduxjs/toolkit/query/react';
export const baseURL=(import.meta.env.VITE_API_BASE_URL||'https://recolor-camping-crisping.ngrok-free.dev/api/v1').replace(/\/$/,'');
let token='';
export function setToken(value:string){token=value;}
const raw=fetchBaseQuery({baseUrl:baseURL,prepareHeaders:h=>{h.set('Accept','application/json');h.set('ngrok-skip-browser-warning','true');if(token)h.set('Authorization',`Bearer ${token}`);return h;}});
export const liveApi=createApi({reducerPath:'liveApi',baseQuery:async(args,api,extra)=>{const r=await raw(args,api,extra);if(r.error?.status===401&&token){setToken('');window.dispatchEvent(new Event('live-expired'));}return r;},tagTypes:['Live'],endpoints:b=>({read:b.query<unknown,string>({query:p=>p,providesTags:['Live']}),write:b.mutation<unknown,{path:string;method:'POST'|'PATCH';body?:Record<string,unknown>}>({query:({path,method,body})=>({url:path,method,body}),invalidatesTags:['Live']})})});
export const {useReadQuery,useWriteMutation}=liveApi;
