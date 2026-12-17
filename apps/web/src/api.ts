import {createApi,fakeBaseQuery} from '@reduxjs/toolkit/query/react';
import type {RecordItem} from './store';
export const api=createApi({reducerPath:'fieldApi',baseQuery:fakeBaseQuery<{message:string}>(),tagTypes:['Records'],endpoints:b=>({records:b.query<RecordItem[],string>({queryFn:(module,ctx)=>({data:(ctx.getState() as {workspace:{db:Record<string,RecordItem[]>}}).workspace.db[module]||[]}),providesTags:(_r,_e,m)=>[{type:'Records',id:m}]}),saveRecord:b.mutation<RecordItem,{module:string;record:RecordItem}>({queryFn:({module,record},ctx)=>{ctx.dispatch({type:'workspace/save',payload:{module,record}});return {data:record}},invalidatesTags:(_r,_e,a)=>[{type:'Records',id:a.module}]})})});
export const {useRecordsQuery,useSaveRecordMutation}=api;
