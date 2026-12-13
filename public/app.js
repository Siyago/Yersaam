(()=>{'use strict';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const words=['تفاحة','قطة','مظلة','سيارة','قمر','بيت','سمكة','طائرة','شجرة','ساعة','نظارة','فراشة','بيتزا','كرة','كتاب','كرسي','مفتاح','شمس','بحر','روبوت','فيل','بالون','مصباح','جزرة','تاج','هاتف','حذاء','ثلج','قوس قزح','ديناصور'];
let mode='guess',room=null,players=[],score=0,seconds=80,timerId=null,turn=0,secret='',zoom=1,selectedVote=-1,socket=null,playerId=null;
const canvas=$('#drawingCanvas'),ctx=canvas.getContext('2d');let drawing=false,color='#28263b',tool='pen',size=8,history=[],redoStack=[],last=null;
function save(){try{history.push(canvas.toDataURL());if(history.length>40)history.shift();redoStack=[]}catch(e){}}
function restore(src){const im=new Image();im.onload=()=>{ctx.clearRect(0,0,canvas.width,canvas.height);ctx.drawImage(im,0,0,canvas.width,canvas.height)};im.src=src}
function snapshot(){if(history.length)restore(history[history.length-1])}
function point(e){const r=canvas.getBoundingClientRect();return{x:(e.clientX-r.left)*canvas.width/r.width,y:(e.clientY-r.top)*canvas.height/r.height}}
function sendStroke(a,b){if(socket&&socket.readyState===WebSocket.OPEN)socket.send(JSON.stringify({type:'stroke',x1:a.x,y1:a.y,x2:b.x,y2:b.y,color,width:tool==='marker'?size*2.4:size,tool}))}
function start(e){drawing=true;last=point(e);canvas.setPointerCapture?.(e.pointerId);ctx.beginPath();ctx.moveTo(last.x,last.y);ctx.lineCap='round';ctx.lineJoin='round';ctx.strokeStyle=tool==='eraser'?'#fff':color;ctx.lineWidth=tool==='marker'?size*2.4:size;ctx.lineTo(last.x+.01,last.y);ctx.stroke();sendStroke(last,{x:last.x+.01,y:last.y})}
function move(e){if(!drawing)return;const p=point(e);ctx.strokeStyle=tool==='eraser'?'#fff':color;ctx.lineWidth=tool==='marker'?size*2.4:size;ctx.beginPath();ctx.moveTo(last.x,last.y);ctx.lineTo(p.x,p.y);ctx.stroke();sendStroke(last,p);last=p}
function end(){if(drawing){drawing=false;save()}}
canvas.addEventListener('pointerdown',start);canvas.addEventListener('pointermove',move);canvas.addEventListener('pointerup',end);canvas.addEventListener('pointercancel',end);
save();$$('[data-tool]').forEach(b=>b.onclick=()=>{tool=b.dataset.tool;$$('[data-tool]').forEach(x=>x.classList.toggle('active',x===b))});
$$('.swatch').forEach(b=>b.onclick=()=>{color=b.dataset.color;$$('.swatch').forEach(x=>x.classList.toggle('active',x===b))});$('#customColor').oninput=e=>{color=e.target.value;$$('.swatch').forEach(x=>x.classList.remove('active'))};
$('#brushSize').oninput=e=>{size=+e.target.value;$('#sizeValue').textContent=size.toLocaleString('ar-SA')};
$('#undo').onclick=()=>{if(history.length>1){redoStack.push(history.pop());snapshot()}};
$('#redo').onclick=()=>{if(redoStack.length){const s=redoStack.pop();history.push(s);restore(s)}};
$('#clearCanvas').onclick=()=>{save();ctx.clearRect(0,0,canvas.width,canvas.height);save();if(socket&&socket.readyState===WebSocket.OPEN)socket.send(JSON.stringify({type:'clear'}))};
function updateZoom(){canvas.style.width=(100*zoom)+'%';$('#zoomValue').textContent=Math.round(zoom*100).toLocaleString('ar-SA')+'٪'}$('#zoomIn').onclick=()=>{zoom=Math.min(2,zoom+.1);updateZoom()};$('#zoomOut').onclick=()=>{zoom=Math.max(.6,zoom-.1);updateZoom()};$('#resetZoom').onclick=()=>{zoom=1;canvas.style.width='100%';$('#zoomValue').textContent='١٠٠٪'};
function name(){return $('#playerName').value.trim()||'رسّام';}
function renderPlayers(){const el=$('#playersList');el.innerHTML=players.map((p,i)=>'<span class="player-chip">'+(i===0?'👑 ':'🎨 ')+escapeHtml(typeof p==='string'?p:p.name||'رسّام')+'</span>').join('')}
function escapeHtml(s){return s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function setStatus(t){$('#roomStatus').textContent=t}
function connectRoom(code){
 if(socket)socket.close();
 const scheme=location.protocol==='https:'?'wss:':'ws:';
 socket=new WebSocket(scheme+'//'+location.host+'/api/rooms/'+encodeURIComponent(code)+'/ws?name='+encodeURIComponent(name()));
 socket.addEventListener('open',()=>setStatus('اتصلت بالغرفة، ننتظر تأكيد الدخول...'));
 socket.addEventListener('message',event=>{
  let data;try{data=JSON.parse(event.data)}catch{return}
  if(data.type==='welcome'){room=data.code;playerId=data.playerId;players=data.players||[];$('#roomCard').classList.remove('hidden');$('#roomCodeDisplay').textContent=room;renderPlayers();setStatus('متصل الآن! شارك الرمز مع أصحابك.');}
  if(data.type==='players'){players=data.players||[];renderPlayers();setStatus('اللاعبون في الغرفة: '+players.length+' / 4');}
  if(data.type==='stroke'){ctx.save();ctx.strokeStyle=data.tool==='eraser'?'#fff':data.color;ctx.lineWidth=data.width;ctx.lineCap='round';ctx.lineJoin='round';ctx.beginPath();ctx.moveTo(data.x1,data.y1);ctx.lineTo(data.x2,data.y2);ctx.stroke();ctx.restore();}
  if(data.type==='clear'){ctx.clearRect(0,0,canvas.width,canvas.height);save();}
  if(data.type==='guess')$('#feedback').textContent=data.player+': '+data.text;
  if(data.type==='mode'){mode=data.mode;$$('.mode-card').forEach(x=>x.classList.toggle('selected',x.dataset.mode===mode));}
 });
 socket.addEventListener('close',()=>{setStatus('انقطع الاتصال بالغرفة. حاول إعادة الانضمام.');});
 socket.addEventListener('error',()=>setStatus('تعذر الاتصال. تأكد من رمز الغرفة وأن الخادم منشور.'));
}
$('#createRoom').onclick=async()=>{
 if(socket&&socket.readyState===WebSocket.OPEN){setStatus('أنت بالفعل داخل غرفة.');return}
 setStatus('جاري إنشاء الغرفة...');
 try{const response=await fetch('/api/rooms',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({name:name()})});const data=await response.json();if(!response.ok||!data.ok)throw new Error(data.error||'تعذر إنشاء الغرفة');room=data.code;$('#roomCode').value=room;connectRoom(room);}
 catch(error){setStatus(error.message||'تعذر الاتصال بالخادم.');}
};
$('#joinRoom').onclick=()=>{const code=$('#roomCode').value.trim().toUpperCase();if(!code){setStatus('اكتب رمز الغرفة أولاً.');return}if(!/^[A-Z0-9]{6}$/.test(code)){setStatus('رمز الغرفة يتكون من ٦ أحرف أو أرقام.');return}connectRoom(code);};
$('#copyRoom').onclick=async()=>{try{await navigator.clipboard.writeText(room);$('#copyRoom').textContent='تم النسخ ✓'}catch(e){$('#copyRoom').textContent=room}};
$$('.mode-card').forEach(b=>b.onclick=()=>{mode=b.dataset.mode;if(socket&&socket.readyState===WebSocket.OPEN)socket.send(JSON.stringify({type:'mode',mode}));$('.mode-card').forEach(x=>x.classList.toggle('selected',x===b));$('#gamePanel').classList.remove('hidden');$('#votePanel').classList.toggle('hidden',mode!=='create');startGame();$('#gamePanel').scrollIntoView({behavior:'smooth',block:'start'})});
function startGame(){clearInterval(timerId);seconds=80;$('#timer').textContent=seconds.toLocaleString('ar-SA');$('#feedback').textContent='';$('#score').textContent=score.toLocaleString('ar-SA');$('#modeLabel').textContent=mode==='guess'?'ارسم وخمّن':'الإبداع';$('#turnTitle').textContent=mode==='guess'?'دورك ترسم!':'ارسم فكرتك بطريقتك!';secret=words[Math.floor(Math.random()*words.length)];$('#promptCaption').textContent=mode==='guess'?'الكلمة السرية':'فكرة الجولة';$('#prompt').textContent=secret;$('#promptBox').classList.remove('hidden');$('#guessInput').classList.toggle('hidden',mode!=='guess');$('#sendGuess').classList.toggle('hidden',mode!=='guess');$('#finishTurn').classList.toggle('hidden',mode!=='create');$('#canvasHint').textContent='ابدأ الرسم هنا ✨';timerId=setInterval(()=>{seconds--;$('#timer').textContent=Math.max(0,seconds).toLocaleString('ar-SA');if(seconds<=0){clearInterval(timerId);endRound()}},1000)}
$('#sendGuess').onclick=()=>{const val=$('#guessInput').value.trim();if(!val)return;if(socket&&socket.readyState===WebSocket.OPEN)socket.send(JSON.stringify({type:'guess',text:val}));if(val===secret){score+=10;$('#score').textContent=score.toLocaleString('ar-SA');$('#feedback').textContent='صح عليك! 🎉 (احتساب محلي مؤقت)';clearInterval(timerId);endRound()}else $('#feedback').textContent='مو هي... جرّب مرة ثانية 😄';$('#guessInput').value=''};$('#guessInput').addEventListener('keydown',e=>{if(e.key==='Enter')$('#sendGuess').click()});
function endRound(){ $('#feedback').textContent='انتهت الجولة!';$('#finishTurn').classList.remove('hidden');}
$('#finishTurn').onclick=()=>{if(mode==='create'){showVote()}else{turn++;startGame()}};
function showVote(){clearInterval(timerId);$('#votePanel').classList.remove('hidden');const grid=$('#artGrid');grid.innerHTML='';const samples=players.length>=2?players.length:2;for(let i=0;i<samples;i++){const card=document.createElement('button');card.className='art-option';card.innerHTML='<canvas width="480" height="300"></canvas><span>رسمة '+(i+1).toLocaleString('ar-SA')+'</span>';card.onclick=()=>{selectedVote=i;$$('.art-option').forEach((x,j)=>x.classList.toggle('chosen',j===i))};const c=card.querySelector('canvas'),cx=c.getContext('2d');cx.fillStyle=['#fff0f3','#f0edff','#effcf7','#fff8e8'][i%4];cx.fillRect(0,0,480,300);cx.strokeStyle=['#ff637d','#8b70ed','#51c99a','#f0b34e'][i%4];cx.lineWidth=13;cx.lineCap='round';cx.beginPath();cx.arc(240,145,65+i*10,0,Math.PI*1.7);cx.stroke();grid.append(card)}$('#voteResult').classList.add('hidden');$('#submitVote').disabled=false;}
$('#submitVote').onclick=()=>{if(selectedVote<0){$('#voteResult').textContent='اختر رسمة أولاً.';$('#voteResult').classList.remove('hidden');return}$('#voteResult').textContent='تم تسجيل اختيارك السري في هذه المعاينة. سيتم ربط التصويت المجهول بنتائج اللاعبين عند تفعيل الغرف.';$('#voteResult').classList.remove('hidden');$('#submitVote').disabled=true};
$('#helpBtn').onclick=()=>$('#helpDialog').showModal();$('#closeHelp').onclick=()=>$('#helpDialog').close();
})();