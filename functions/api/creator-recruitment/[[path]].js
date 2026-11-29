export async function onRequest({request,env,params}) {
 const path=Array.isArray(params.path)?params.path.join('/'):params.path;
 const headers={'content-type':'application/json; charset=utf-8','cache-control':'no-store','x-content-type-options':'nosniff','x-robots-tag':'noindex, nofollow'};
 const error=(status,message)=>new Response(JSON.stringify({ok:false,...(path==='config'?{enabled:false}:{}),message}),{status,headers});
 if(!((path==='config'&&request.method==='GET')||(path==='submit'&&request.method==='POST')))return error(405,'不支援的招募表單請求。');
 if(!env.CREATOR_RECRUITMENT)return error(503,'招募表單尚未開放。');
 try{
  const forwarded=new Headers();for(const key of ['origin','content-type','content-length','CF-Connecting-IP'])if(request.headers.has(key))forwarded.set(key,request.headers.get(key));
  const response=await env.CREATOR_RECRUITMENT.fetch(new Request('https://recruitment.internal/public/'+path,{method:request.method,headers:forwarded,body:request.method==='POST'?request.body:undefined,duplex:'half'}));
  const body=await response.json();
  const valid=response.ok
   ? body?.ok===true&&(path!=='config'||body.enabled===true)
   : body?.ok===false&&typeof body.message==='string'&&body.message.trim();
  if(!valid)return error(502,'招募表單服務暫時無法連線，請稍後再試。');
  if(!response.ok&&path==='config')return error(response.status,body.message);
  return new Response(JSON.stringify(body),{status:response.status,headers});
 }catch{return error(502,'招募表單服務暫時無法連線，請稍後再試。');}
}
