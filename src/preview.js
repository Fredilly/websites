import s01 from './sealed-01.json' with {type:'json'};
import s02 from './sealed-02.json' with {type:'json'};
import s03 from './sealed-03.json' with {type:'json'};
import s04 from './sealed-04.json' with {type:'json'};
import s05 from './sealed-05.json' with {type:'json'};
import s06 from './sealed-06.json' with {type:'json'};
import s07 from './sealed-07.json' with {type:'json'};
import s08 from './sealed-08.json' with {type:'json'};
import s09 from './sealed-09.json' with {type:'json'};
const slots=new Map([['01',s01],['02',s02],['03',s03],['04',s04],['05',s05],['06',s06],['07',s07],['08',s08],['09',s09]]);

export function preview(request,id){
  const headers={
    'content-type':'text/html; charset=utf-8',
    'cache-control':'private, no-store',
    'x-robots-tag':'noindex, nofollow',
    'referrer-policy':'no-referrer',
    'content-security-policy':"default-src 'none'; img-src data:; script-src 'unsafe-inline'; style-src 'unsafe-inline'; frame-src 'self' about:; connect-src 'none'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'"
  };
  if(request.method!=='GET'||!slots.has(id))return new Response(null,{status:404,headers});
  return new Response(`<!doctype html><html lang="en"><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Article6 Studio | Private concept</title>
<style>body{margin:0;font:18px system-ui}p{padding:5vw}iframe{border:0;width:100%;height:100dvh;display:block}iframe[hidden]{display:none}</style>
<body><p>Open the complete private preview link to view this design.</p>
<iframe title="Website concept" sandbox="allow-scripts" hidden></iframe>
<script>
(async()=>{
  const fragment=location.hash.slice(1);
  history.replaceState(null,'',location.pathname);
  if(!/^[a-f0-9]{64}$/.test(fragment))throw Error();
  const bytes=Uint8Array.from(fragment.match(/../g),s=>parseInt(s,16));
  const key=await crypto.subtle.importKey('raw',bytes,'AES-GCM',false,['decrypt']);
  const packet=Uint8Array.from(atob('${slots.get(id).blob}'),s=>s.charCodeAt(0));
  const plain=await crypto.subtle.decrypt({name:'AES-GCM',iv:packet.slice(0,12),additionalData:new TextEncoder().encode('${id}')},key,packet.slice(12));
  const frame=document.querySelector('iframe');
  frame.srcdoc=new TextDecoder().decode(plain);
  frame.hidden=false;
  document.querySelector('p').remove();
  document.body.dataset.state='open';
})().catch(()=>{document.body.dataset.state='locked'});
</script></body></html>`,{headers});
}
