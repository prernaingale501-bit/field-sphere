import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=p=>JSON.parse(readFileSync(p,'utf8'));
const catalog=new Map(read('apps/web/src/api-catalog.json').map(o=>[o.id,o]));
const examples=read('tests/postman-contracts.json');
for(const e of examples){assert.ok(catalog.has(e.id),e.id);for(const q of e.query){if(q==='page')continue;assert.ok(catalog.get(e.id).query.some(f=>f.key===q),`${e.id}: ${q}`)}}
console.log(`PASS: ${examples.length} Postman examples matched by endpoint and query parameter.`);
