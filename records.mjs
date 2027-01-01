import { getStore } from '@netlify/blobs';
export default async (request)=>{
  if(request.method!=='GET')return new Response(JSON.stringify({error:'Use GET.'}),{status:405,headers:{'Content-Type':'application/json'}});
  try{const store=getStore('leafwise-checks');const listed=await store.list({});const records=[];for(const item of listed.blobs.slice(-20)){const record=await store.get(item.key,{type:'json'});if(record)records.push(record)}records.sort((a,b)=>b.createdAt.localeCompare(a.createdAt));return new Response(JSON.stringify({records:records.slice(0,10)}),{headers:{'Content-Type':'application/json','Cache-Control':'no-store'}})}catch(error){console.error('Record list unavailable:',error?.message);return new Response(JSON.stringify({records:[]}),{headers:{'Content-Type':'application/json'}})}
};
