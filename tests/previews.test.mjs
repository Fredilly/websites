import test from 'node:test';
import assert from 'node:assert/strict';
import worker from '../src/index.js';
const request=(path,method='GET')=>worker.fetch(new Request('https://websites.article6.org/preview/'+path,{method}),{ASSETS:{fetch:()=>new Response('fallback')}});
for (const id of ['01','02','03','04','05','06','07','08','09']) test(`sealed preview ${id}`,async()=>{
 const res=await request(id);
 assert.equal(res.status,200);
 assert.match(res.headers.get('cache-control')||'',/no-store/);
 assert.match(res.headers.get('content-security-policy')||'',/connect-src 'none'/);
 const policy=res.headers.get('content-security-policy');
 assert.match(policy,/img-src data:;/);
 assert.match(policy,/form-action 'none'/);
 const html=await res.text();
 assert.match(html,/sandbox="allow-scripts"/);
 assert.doesNotMatch(html,/allow-same-origin|<svg|tel:|mailto:/i);
});
test('no listing, unknown slot or submission',async()=>{
 for(const path of ['', '99','01/','constructor'])assert.equal((await request(path)).status,404);
 assert.equal((await request('01','POST')).status,404);
});
