import {configureStore,createSlice,PayloadAction} from '@reduxjs/toolkit';
import {modules} from './modules';
export type RecordItem={id:string;values:string[];status:string};
export const statuses=['Active','Pending','Completed','Approved','Rejected'];
import seed from './mock-db.json';
import {api} from './api';
import {liveApi} from '@fieldsphere/api-client';
type State={db:Record<string,RecordItem[]>;role:string;dark:boolean};
let initial:State={db:seed,role:'admin',dark:false};try{const saved=localStorage.getItem('fieldsphere-v2');if(saved)initial={...initial,...JSON.parse(saved)};else{const old=localStorage.getItem('bio-db');if(old)initial.db={...seed,...JSON.parse(old)}}}catch{}
const slice=createSlice({name:'workspace',initialState:initial,reducers:{role:(s,a:PayloadAction<string>)=>{s.role=a.payload},theme:s=>{s.dark=!s.dark},save:(s,a:PayloadAction<{module:string;record:RecordItem}>)=>{const {module,record}=a.payload;const i=s.db[module].findIndex(r=>r.id===record.id);if(i<0)s.db[module].unshift(record);else s.db[module][i]=record},remove:(s,a:PayloadAction<{module:string;id:string}>)=>{s.db[a.payload.module]=s.db[a.payload.module].filter(r=>r.id!==a.payload.id)},punch:(s,a:PayloadAction<{id:string;date:string;time:string}>)=>{const r=s.db.Attendance.find(r=>r.values[0]==='Demo employee'&&r.status==='Active');if(r){r.status='Completed';r.values[2]+=' / Ended '+a.payload.time}else s.db.Attendance.unshift({id:a.payload.id,values:['Demo employee',a.payload.date,'Started '+a.payload.time],status:'Active'})}}});
export const actions=slice.actions;export const store=configureStore({reducer:{workspace:slice.reducer,[api.reducerPath]:api.reducer,[liveApi.reducerPath]:liveApi.reducer},middleware:g=>g().concat(api.middleware,liveApi.middleware)});export type RootState=ReturnType<typeof store.getState>;store.subscribe(()=>{try{localStorage.setItem('fieldsphere-v2',JSON.stringify(store.getState().workspace))}catch{}});
