const CODE_CHARS="ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
function makeCode(){const b=new Uint8Array(6);crypto.getRandomValues(b);return [...b].map(x=>CODE_CHARS[x%CODE_CHARS.length]).join("");}
function json(data,status=200){return new Response(JSON.stringify(data),{status,headers:{"content-type":"application/json; charset=utf-8","cache-control":"no-store"}});}
export default {async fetch(request,env){
 const url=new URL(request.url);
 if(url.pathname==="/api/health")return json({ok:true,service:"yersaam-realtime"});
 if(url.pathname==="/api/rooms"&&request.method==="POST"){
  let body={};try{body=await request.json()}catch{}
  const name=String(body.name||"رسّام").trim().slice(0,18)||"رسّام";
  for(let i=0;i<5;i++){const code=makeCode(),stub=env.ROOMS.get(env.ROOMS.idFromName(code));const r=await stub.fetch("https://room.internal/init",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({code,hostName:name})});if(r.status===201)return json({ok:true,code});}
  return json({ok:false,error:"تعذر إنشاء الغرفة، حاول مرة ثانية."},503);
 }
 const m=url.pathname.match(/^\/api\/rooms\/([A-Z0-9]{6})\/ws$/i);
 if(m)return env.ROOMS.get(env.ROOMS.idFromName(m[1].toUpperCase())).fetch(request);
 return env.ASSETS.fetch(request);
}};
export class Room{
 constructor(ctx,env){this.ctx=ctx;this.env=env;}
 async read(){return await this.ctx.storage.get("room");}
 send(ws,data){try{ws.send(JSON.stringify(data));}catch{}}
 broadcast(data,except=null){for(const ws of this.ctx.getWebSockets())if(ws!==except)this.send(ws,data);}
 galleryFor(room){const items=room.players.filter(p=>room.artworks[p.id]).map(p=>({id:p.id,image:room.artworks[p.id]}));for(let i=items.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[items[i],items[j]]=[items[j],items[i]];}return items;} async sendRound(room,only=null){
  const drawer=room.players[room.turn]||null;
  for(const ws of this.ctx.getWebSockets()){if(only&&ws!==only)continue;const a=ws.deserializeAttachment()||{};this.send(ws,{type:"round",mode:room.mode,round:room.round,turn:room.turn,drawerId:drawer?.id,drawerName:drawer?.name,secret:a.playerId===drawer?.id?room.secret:null,scores:room.scores,players:room.players,duration:room.duration});}
 }
 async fetch(request){
  const url=new URL(request.url);
  if(url.pathname==="/init"&&request.method==="POST"){if(await this.read())return json({ok:false},409);const b=await request.json();await this.ctx.storage.put("room",{code:b.code,players:[],hostId:null,mode:"guess",turn:0,round:0,secret:"",scores:{},duration:120,artworks:{},votes:{},gallery:[],voteClosed:false,roundEnded:false});return json({ok:true},201);}
  if(request.headers.get("Upgrade")!=="websocket")return json({ok:false,error:"WebSocket مطلوب"},426);
  const room=await this.read();if(!room)return json({ok:false,error:"الغرفة غير موجودة"},404);room.scores||={};room.artworks||={};room.votes||={};room.turn??=0;room.round??=0;room.duration??=120;room.roundEnded??=false;
  const name=(url.searchParams.get("name")||"رسّام").trim().slice(0,18)||"رسّام";
  if(this.ctx.getWebSockets().length>=4)return json({ok:false,error:"الغرفة مكتملة (٤ لاعبين)."},409);
  const pair=new WebSocketPair(),client=pair[0],server=pair[1],playerId=crypto.randomUUID();
  server.serializeAttachment({playerId,name});this.ctx.acceptWebSocket(server);
  room.players.push({id:playerId,name});if(!room.hostId)room.hostId=playerId;
  if(room.scores[playerId]===undefined)room.scores[playerId]=0;
  await this.ctx.storage.put("room",room);
  this.send(server,{type:"welcome",code:room.code,playerId,isHost:room.hostId===playerId,players:room.players,mode:room.mode,started:room.round>0,scores:room.scores});
  this.broadcast({type:"players",players:room.players,hostId:room.hostId});
  if(room.round>0){if(room.mode==="guess"){await this.sendRound(room,server);if(room.roundEnded)this.send(server,{type:"round-ended",reason:"ended"});}else if(room.roundEnded){const gallery=room.gallery?.length?room.gallery:this.galleryFor(room);this.send(server,{type:"gallery",gallery});if(room.voteClosed)this.send(server,{type:"vote-results",counts:room.voteCounts||{},scores:room.scores,players:room.players});}else this.send(server,{type:"creative-state",submitted:Object.keys(room.artworks||{}),players:room.players,duration:room.duration,prompt:room.prompt,scores:room.scores});}
  return new Response(null,{status:101,webSocket:client});
 }
 async webSocketMessage(ws,message){
  let d;try{d=JSON.parse(message);}catch{return;}
  const a=ws.deserializeAttachment()||{},room=await this.read();if(!room)return;room.scores||={};room.artworks||={};room.votes||={};room.turn??=0;room.round??=0;room.duration??=120;room.roundEnded??=false;
  const host=a.playerId===room.hostId,player=room.players.find(p=>p.id===a.playerId);
  const norm=s=>String(s||"").normalize("NFKD").replace(/[\u064B-\u065F\u0670\u0640]/g,"").replace(/[أإآٱ]/g,"ا").replace(/ة/g,"ه").replace(/ى/g,"ي").replace(/\s+/g,"").toLowerCase();
  if(d.type==="start-game"&&host&&["guess","create"].includes(d.mode)){
   if(room.players.length<2){this.send(ws,{type:"start-error",message:"لازم يدخل لاعب ثانٍ على الأقل قبل بدء اللعبة.",players:room.players.length});return;}
   const pool=Array.isArray(d.words)?d.words.map(x=>String(x).slice(0,60)).filter(Boolean):[];
   if(!pool.length){this.send(ws,{type:"start-error",message:"قائمة الكلمات غير متاحة. حدّث الصفحة وحاول مجددًا."});return;}
   const continueCreative=d.mode==="create"&&room.mode==="create"&&room.round>0&&room.voteClosed;room.mode=d.mode;room.round=continueCreative?room.round+1:1;room.turn=0;room.duration=Math.max(60,Math.min(1800,Number(d.duration)||120));room.roundEnded=false;room.voteClosed=false;if(!continueCreative){room.scores={};room.players.forEach(p=>room.scores[p.id]=0);}room.artworks={};room.votes={};room.gallery=[];room.voteCounts={};
   if(d.mode==="guess")room.secret=pool[Math.floor(Math.random()*pool.length)];else room.prompt=pool[Math.floor(Math.random()*pool.length)];
   await this.ctx.storage.put("room",room);
   if(d.mode==="guess")await this.sendRound(room);else this.broadcast({type:"creative-start",round:room.round,duration:room.duration,players:room.players,prompt:room.prompt,scores:room.scores});
   this.send(ws,{type:"start-accepted",mode:d.mode,round:room.round});
   return;
  }
  if(d.type==="restart-game"&&host&&room.roundEnded&&(room.mode==="guess"||room.voteClosed)){
   const pool=Array.isArray(d.words)?d.words.map(x=>String(x).slice(0,60)).filter(Boolean):[];
   if(!pool.length){this.send(ws,{type:"start-error",message:"قائمة الكلمات غير متاحة."});return;}
   room.round++;room.turn=0;room.roundEnded=false;room.voteClosed=false;room.scores={};room.players.forEach(p=>room.scores[p.id]=0);room.artworks={};room.votes={};room.gallery=[];room.voteCounts={};
   if(room.mode==="guess"){room.secret=pool[Math.floor(Math.random()*pool.length)];await this.ctx.storage.put("room",room);await this.sendRound(room);}
   else{room.prompt=pool[Math.floor(Math.random()*pool.length)];await this.ctx.storage.put("room",room);this.broadcast({type:"creative-start",round:room.round,duration:room.duration,players:room.players,prompt:room.prompt,scores:room.scores});}
   return;
  }
  if(d.type==="next-turn"&&host&&room.mode==="guess"&&room.roundEnded){
   room.turn=(room.turn+1)%room.players.length;room.round++;room.roundEnded=false;
   const pool=Array.isArray(d.words)?d.words.map(x=>String(x).slice(0,60)).filter(Boolean):[];if(!pool.length)return;
   room.secret=pool[Math.floor(Math.random()*pool.length)];await this.ctx.storage.put("room",room);await this.sendRound(room);return;
  }
  if(d.type==="end-round"&&host&&room.mode==="guess"&&!room.roundEnded){room.roundEnded=true;await this.ctx.storage.put("room",room);this.broadcast({type:"round-ended",reason:"time"});return;}
  if(d.type==="stroke"&&room.round>0&&!room.roundEnded){
   if(room.mode!=="guess"||room.players[room.turn]?.id!==a.playerId)return;
   const clean={type:"stroke",x1:Number(d.x1),y1:Number(d.y1),x2:Number(d.x2),y2:Number(d.y2),color:String(d.color||"#28263b").slice(0,20),width:Math.max(1,Math.min(120,Number(d.width)||4)),tool:d.tool==="eraser"?"eraser":d.tool==="marker"?"marker":"pen"};
   if(Object.values(clean).some(v=>typeof v==="number"&&!Number.isFinite(v)))return;this.broadcast(clean,ws);return;
  }
  if(d.type==="clear"&&room.mode==="guess"&&room.players[room.turn]?.id===a.playerId&&!room.roundEnded){this.broadcast({type:"clear"},ws);return;}
  if(d.type==="guess-typing"&&room.mode==="guess"&&room.players[room.turn]?.id!==a.playerId&&!room.roundEnded){
   const text=String(d.text||"").slice(0,50);
   this.broadcast({type:"guess-typing",playerId:a.playerId,name:player?.name||"لاعب",text});return;
  }
  if(d.type==="guess"&&room.mode==="guess"&&room.players[room.turn]?.id!==a.playerId&&!room.roundEnded){
   const guess=String(d.text||"").trim().slice(0,50);if(!guess)return;
   this.broadcast({type:"guess-message",playerId:a.playerId,name:player?.name||"لاعب",text:guess});
   if(norm(guess)===norm(room.secret)){room.roundEnded=true;room.scores[a.playerId]=(room.scores[a.playerId]||0)+10;await this.ctx.storage.put("room",room);this.broadcast({type:"correct-guess",playerId:a.playerId,player:player?.name||"لاعب",answer:room.secret,earned:10,scores:room.scores,round:room.round});}
   else this.send(ws,{type:"wrong-guess"});return;
  }
  if(d.type==="creative-submit"&&room.mode==="create"&&!room.roundEnded&&!room.artworks[a.playerId]){
   const data=String(d.image||"");if(!data.startsWith("data:image/png;base64,")||data.length>1800000)return;
   room.artworks[a.playerId]=data;await this.ctx.storage.put("room",room);
   this.broadcast({type:"creative-progress",submitted:Object.keys(room.artworks).length,total:room.players.length});
   if(room.players.every(p=>room.artworks[p.id])){room.roundEnded=true;room.gallery=this.galleryFor(room);await this.ctx.storage.put("room",room);this.broadcast({type:"gallery",gallery:room.gallery});}
   return;
  }
  if(d.type==="vote"&&room.mode==="create"&&room.roundEnded&&!room.voteClosed&&room.artworks[d.targetId]&&d.targetId!==a.playerId&&!room.votes[a.playerId]){
   room.votes[a.playerId]=d.targetId;await this.ctx.storage.put("room",room);
   if(room.players.every(p=>room.votes[p.id])){const counts={};Object.values(room.votes).forEach(id=>counts[id]=(counts[id]||0)+1);for(const [id,n] of Object.entries(counts))room.scores[id]=(room.scores[id]||0)+n*5;room.voteClosed=true;room.voteCounts=counts;await this.ctx.storage.put("room",room);this.broadcast({type:"vote-results",counts,scores:room.scores,players:room.players});}
   else this.send(ws,{type:"vote-recorded"});return;
  }
 }
 async remove(ws){const a=ws.deserializeAttachment()||{},room=await this.read();if(!room)return;const oldIndex=room.players.findIndex(p=>p.id===a.playerId);room.players=room.players.filter(p=>p.id!==a.playerId);if(oldIndex>=0&&oldIndex<room.turn)room.turn--;if(room.players.length)room.turn=Math.min(room.turn,room.players.length-1);if(room.hostId===a.playerId)room.hostId=room.players[0]?.id||null;delete room.artworks?.[a.playerId];delete room.votes?.[a.playerId];await this.ctx.storage.put("room",room);this.broadcast({type:"players",players:room.players,hostId:room.hostId});if(room.mode==="create"&&room.players.length&& !room.roundEnded&&room.players.every(p=>room.artworks[p.id])){room.roundEnded=true;room.gallery=this.galleryFor(room);await this.ctx.storage.put("room",room);this.broadcast({type:"gallery",gallery:room.gallery});}if(room.mode==="create"&&room.roundEnded&&!room.voteClosed&&room.players.length&&room.players.every(p=>room.votes[p.id])){const counts={};Object.values(room.votes).forEach(id=>counts[id]=(counts[id]||0)+1);for(const [id,n] of Object.entries(counts))room.scores[id]=(room.scores[id]||0)+n*5;room.voteClosed=true;await this.ctx.storage.put("room",room);this.broadcast({type:"vote-results",counts,scores:room.scores,players:room.players});}if(!room.players.length)await this.ctx.storage.delete("room");}
 async webSocketClose(ws){await this.remove(ws);}
 async webSocketError(ws){await this.remove(ws);}
}