const CODE_CHARS = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
function makeCode(){const bytes=new Uint8Array(6);crypto.getRandomValues(bytes);return [...bytes].map(b=>CODE_CHARS[b%CODE_CHARS.length]).join("");}
function json(data,status=200){return new Response(JSON.stringify(data),{status,headers:{"content-type":"application/json; charset=utf-8","cache-control":"no-store"}});}
export default {
 async fetch(request,env){
  const url=new URL(request.url);
  if(url.pathname==="/api/health") return json({ok:true,service:"yersaam-realtime"});
  if(url.pathname==="/api/rooms" && request.method==="POST"){
   let body={};try{body=await request.json()}catch{}
   const name=String(body.name||"رسّام").trim().slice(0,18)||"رسّام";
   for(let i=0;i<5;i++){
    const code=makeCode(),id=env.ROOMS.idFromName(code),stub=env.ROOMS.get(id);
    const r=await stub.fetch("https://room.internal/init",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({code,hostName:name})});
    if(r.status===201)return json({ok:true,code});
   }
   return json({ok:false,error:"تعذر إنشاء الغرفة، حاول مرة ثانية."},503);
  }
  const match=url.pathname.match(/^\/api\/rooms\/([A-Z0-9]{6})\/ws$/i);
  if(match){
   const code=match[1].toUpperCase(),id=env.ROOMS.idFromName(code),stub=env.ROOMS.get(id);
   return stub.fetch(request);
  }
  return env.ASSETS.fetch(request);
 }
};
export class Room {
 constructor(ctx,env){this.ctx=ctx;this.env=env;}
 async read(){return await this.ctx.storage.get("room");}
 async fetch(request){
  const url=new URL(request.url);
  if(url.pathname==="/init" && request.method==="POST"){
   const old=await this.read();if(old)return json({ok:false},409);
   const body=await request.json();
   await this.ctx.storage.put("room",{code:body.code,players:[],mode:"guess",createdAt:Date.now()});
   return json({ok:true},201);
  }
  if(request.headers.get("Upgrade")!=="websocket")return json({ok:false,error:"WebSocket مطلوب"},426);
  const room=await this.read();if(!room)return json({ok:false,error:"الغرفة غير موجودة"},404);
  const name=(url.searchParams.get("name")||"رسّام").trim().slice(0,18)||"رسّام";
  const sockets=this.ctx.getWebSockets();
  if(sockets.length>=4)return json({ok:false,error:"الغرفة مكتملة (٤ لاعبين)."},409);
  const pair=new WebSocketPair(),client=pair[0],server=pair[1],playerId=crypto.randomUUID();
  server.serializeAttachment({playerId,name});
  this.ctx.acceptWebSocket(server);
  room.players.push({id:playerId,name});
  await this.ctx.storage.put("room",room);
  server.send(JSON.stringify({type:"welcome",code:room.code,playerId,players:room.players,mode:room.mode}));
  this.broadcast({type:"players",players:room.players},server);
  return new Response(null,{status:101,webSocket:client});
 }
 broadcast(data,except=null){const msg=JSON.stringify(data);for(const ws of this.ctx.getWebSockets()){if(ws!==except){try{ws.send(msg)}catch{}}}}
 async webSocketMessage(ws,message){
  let data;try{data=JSON.parse(message)}catch{return}
  const attachment=ws.deserializeAttachment()||{};
  if(data.type==="stroke"){
   const clean={type:"stroke",x1:Number(data.x1),y1:Number(data.y1),x2:Number(data.x2),y2:Number(data.y2),color:String(data.color||"#28263b").slice(0,20),width:Math.max(1,Math.min(120,Number(data.width)||4)),tool:data.tool==="eraser"?"eraser":data.tool==="marker"?"marker":"pen"};
   if(Object.values(clean).some(v=>typeof v==="number"&&!Number.isFinite(v)))return;
   this.broadcast(clean,ws);return;
  }
  if(data.type==="clear"){this.broadcast({type:"clear",by:attachment.playerId},ws);return;}
  if(data.type==="guess"){const text=String(data.text||"").trim().slice(0,80);if(text)this.broadcast({type:"guess",player:attachment.name,text},ws);return;}
  if(data.type==="mode" && (data.mode==="guess"||data.mode==="create")){
   const room=await this.read();if(room){room.mode=data.mode;await this.ctx.storage.put("room",room);this.broadcast({type:"mode",mode:room.mode});}return;
  }
 }
 async remove(ws){
  const a=ws.deserializeAttachment()||{},room=await this.read();if(!room)return;
  room.players=room.players.filter(p=>p.id!==a.playerId);await this.ctx.storage.put("room",room);
  this.broadcast({type:"players",players:room.players});
  if(room.players.length===0)await this.ctx.storage.delete("room");
 }
 async webSocketClose(ws){await this.remove(ws);}
 async webSocketError(ws){await this.remove(ws);}
}