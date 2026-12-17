import {readFileSync,existsSync} from 'node:fs';
import {join} from 'node:path';
const root=process.cwd();
const api=readFileSync(join(root,'packages/api-client/src/index.ts'),'utf8');
const live=readFileSync(join(root,'apps/web/src/Live.tsx'),'utf8');
const explicit=['/login','/me','/logout','/attendance/check-in','/attendance/check-out','/locations/latest','/locations'];
const dynamic=['attendance','locations','tasks','clients','visits','expenses','leaves'];
const missing=[...explicit.filter(path=>!live.includes(path)),...dynamic.filter(path=>!live.includes("'"+path+"'"))];
const required=['createApi','fetchBaseQuery','Authorization','Bearer','VITE_API_BASE_URL'];
const missingApi=required.filter(word=>!api.includes(word));
const needed=['apps/web/package.json','packages/api-client/package.json','packages/ui/package.json','docs/INTEGRATION_AUDIT.md'];
const missingFiles=needed.filter(path=>!existsSync(join(root,path)));
console.log('Documented API path families wired in Live.tsx:',explicit.length+dynamic.length-missing.length,'/',explicit.length+dynamic.length);
if(missing.length||missingApi.length||missingFiles.length){console.error({missing,missingApi,missingFiles});process.exitCode=1;}
else console.log('PASS: static contract references present. NOTE: this is NOT live endpoint or e2e verification.');
