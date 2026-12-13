(()=>{'use strict';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const words=["تفاحة","موزة","برتقالة","فراولة","عنب","بطيخ","أناناس","كمثرى","خوخ","كرز","ليمونة","مانجو","رمان","جوز الهند","تين","تمر","مشمش","كيوي","توت","شمام","جزرة","خيار","طماطم","بطاطس","بصل","ثوم","فلفل","باذنجان","ذرة","خس","ملفوف","قرنبيط","بروكلي","فطر","يقطين","فجل","لفت","بازلاء","فاصولياء","زيتون","خبز","كعكة","بسكويت","فطيرة","بيتزا","شطيرة","جبن","بيضة","عسل","آيس كريم","قطة","كلب","حصان","حمار","بقرة","خروف","ماعز","جمل","فيل","زرافة","أسد","نمر","دب","ذئب","ثعلب","قرد","غوريلا","كنغر","باندا","أرنب","فأر","سنجاب","قنفذ","خفاش","غزال","حمار وحشي","وحيد القرن","فرس النهر","تمساح","سلحفاة","ثعبان","ضفدع","سمكة","قرش","دلفين","حوت","أخطبوط","سلطعون","قنديل البحر","نجم البحر","نسر","ببغاء","بومة","بطريق","نعامة","طاووس","بطة","دجاجة","ديك","فراشة","شجرة","زهرة","وردة","عباد الشمس","نخلة","صبار","عشب","ورقة شجر","غصن","جذر","فطر بري","جبل","تل","واد","نهر","شلال","بحيرة","بحر","محيط","جزيرة","شاطئ","صحراء","واحة","كهف","بركان","جرف","سهل","غابة","غيمة","مطر","ثلج","برق","رعد","قوس قزح","شمس","قمر","نجمة","كوكب","مذنب","زحل","الأرض","سحابة","إعصار","دوامة","نافورة","ينبوع","صخرة","حجر كريم","صدفة بحرية","مرجان","بيت","قلعة","قصر","مدرسة","مستشفى","مكتبة","مسجد","كنيسة","متحف","مسرح","ملعب","حديقة","مزرعة","مصنع","مخبز","مطعم","مقهى","متجر","سوق","محطة قطار","مطار","ميناء","منارة","برج","جسر","نفق","شارع","إشارة مرور","موقف سيارات","خيمة","كوخ","منزل شجرة","عمارة","ناطحة سحاب","فندق","محطة وقود","محطة إطفاء","مركز شرطة","محكمة","سجن","منجم","قارب","سفينة","غواصة","طائرة","مروحية","قطار","حافلة","سيارة","دراجة","كرسي","طاولة","سرير","أريكة","خزانة","رف","مرآة","مصباح","شمعة","ساعة","منبه","هاتف","حاسوب","لوحة مفاتيح","فأرة حاسوب","شاشة","كاميرا","تلفاز","سماعة","ميكروفون","كتاب","دفتر","قلم","قلم رصاص","ممحاة","مسطرة","مقص","فرشاة رسم","ألوان","لوحة رسم","حقيبة","محفظة","مفتاح","قفل","مظلة","نظارة","قبعة","حذاء","جورب","قميص","معطف","فستان","بنطال","حزام","خاتم","قلادة","سوار","مشط","فرشاة أسنان","صابون","ملعقة","شوكة","سكين","صحن","كوب","زجاجة","إبريق","قدر","مقلاة","فرن","ثلاجة","غسالة","مكنسة","مروحة","مكيف","مكواة","مصباح يدوي","بطارية","شاحن","ساعة رملية","سلة","صندوق","علبة","كيس","حبل","سلم","مطرقة","مسمار","مفك","منشار","كماشة","دلو","إسفنجة","منشفة","وسادة","بطانية","ستارة","سجادة","مزهرية","إطار صورة","جرس","صفارة","بوصلة","منظار","عدسة مكبرة","ميزان","مقياس حرارة","مظروف","طابع بريدي","مروحة ورقية","طبيب","ممرضة","معلم","طالب","طباخ","خباز","شرطي","رجل إطفاء","طيار","بحار","سائق","مزارع","بستاني","نجار","حداد","رسام","نحات","مصور","موسيقي","عازف طبول","مغنٍ","راقص","ممثل","مخرج","كاتب","صحفي","عالم","رائد فضاء","مهندس","عامل بناء","كهربائي","سباك","خياط","حلاق","بائع","ساعي بريد","حارس","صياد","مدرب","حكم رياضي","لاعب كرة قدم","لاعب تنس","متسلق","غواص","ساحر","مهرج","خبير آثار","عالم فلك","مخترع","ملك","كرة قدم","كرة سلة","كرة طائرة","كرة تنس","مضرب","شبكة","مرمى","صافرة","كأس","ميدالية","دراجة سباق","لوح تزلج","زلاجة","زلاجات جليد","خوذة","قفاز ملاكمة","حبل قفز","طوق","دمية","دب محشو","مكعبات بناء","طائرة ورقية","فقاعة صابون","بالون","طبل","غيتار","كمان","بيانو","ناي","بوق","جرس يدوي","قناع","تاج","عصا سحرية","سيف خشبي","درع","ترس","قوس وسهم","منطاد","صاروخ","قمر صناعي","روبوت","ديناصور","وحش","تنين","حورية بحر","شبح","رجل ثلج","فزاعة","تمثال","سفينة فضاء","آلة زمن","مصباح سحري","كنز","صندوق كنز","خريطة","مفتاح ذهبي","باب سري","سجادة طائرة","قلعة رملية","بيت مسكون","برج ساعة","جسر معلق","عجلة دوارة","أفعوانية","دوامة هوائية","بالون هواء ساخن","قارب نجاة","لوح ركوب الأمواج","رافعة بناء","جرار زراعي","شاحنة","سيارة إسعاف","سيارة شرطة","سيارة سباق","عربة أطفال","عربة تسوق","عربة يد","عربة قطار","ترام","دراجة نارية","سكوتر","مصعد","سلم متحرك","بوابة","نافذة","مدخنة","بئر","ساعة شمسية","مذياع","آلة تصوير","آلة بيع","آلة حاسبة","طابعة","روبوت تنظيف","ذراع آلية","طابعة ثلاثية الأبعاد","مظلة شاطئ","نظارة شمسية","كرة شاطئ","دلو رمل","مجرفة","قالب رمل","صدفة","نظارة غوص","زعانف سباحة","سترة نجاة","لوح سباحة","منشفة شاطئ","قبعة شتوية","قفازات","وشاح","حذاء مطر","معطف مطر","مروحة سقف","مدفأة","كيس نوم","حقيبة ظهر","خيمة تخييم","مصباح تخييم","موقد صغير","قدر طبخ","شبكة صيد","صنارة","طُعم صيد","قفص طيور","بيت كلب","وعاء طعام","حوض سمك","عجلة هامستر","بيت نحل","خلية نحل","سلة فاكهة","سلة خبز","مرطبان","فنجان","صينية","مبشرة","مصفاة","لوح تقطيع","مريلة","قفاز فرن","فتاحة علب","مطحنة قهوة","إبريق شاي","كوب قياس","قالب كعك","مقياس ضغط","قارب شراعي","منصة غوص"];
let mode='guess',chosenMode='guess',room=null,players=[],score=0,seconds=120,timerId=null,timerDeadline=0,turn=0,secret='',selectedVote=null,socket=null,playerId=null,isHost=false,drawerId=null,roundEnded=false,mySubmitted=false,creativeGallery=[];
const canvas=$('#drawingCanvas'),ctx=canvas.getContext('2d'),shell=$('.canvas-shell');let drawing=false,color='#28263b',tool='pen',size=8,history=[],redoStack=[],last=null,shapeStart=null,preview=null,zoom=1;
const activePointers=new Map();let pinchStart=null,panStart=null;
function save(){try{history.push(canvas.toDataURL());if(history.length>50)history.shift();redoStack=[]}catch(e){}}
function restore(src){const im=new Image();im.onload=()=>{ctx.clearRect(0,0,canvas.width,canvas.height);ctx.drawImage(im,0,0,canvas.width,canvas.height)};im.src=src}
function snapshot(){if(history.length)restore(history[history.length-1])}
function point(e){const r=canvas.getBoundingClientRect();return{x:(e.clientX-r.left)*canvas.width/r.width,y:(e.clientY-r.top)*canvas.height/r.height}}
function sendStroke(a,b){if(mode==='guess'&&socket&&socket.readyState===WebSocket.OPEN)socket.send(JSON.stringify({type:'stroke',x1:a.x,y1:a.y,x2:b.x,y2:b.y,color,width:tool==='marker'?size*2.4:size,tool}))}
function strokeStyle(){ctx.strokeStyle=tool==='eraser'?'#fff':color;ctx.fillStyle=color;ctx.lineWidth=tool==='marker'?size*2.4:size;ctx.lineCap='round';ctx.lineJoin='round'}
function drawShape(a,b,kind){const dx=b.x-a.x,dy=b.y-a.y,cx=a.x+dx/2,cy=a.y+dy/2,rx=Math.abs(dx/2),ry=Math.abs(dy/2);ctx.beginPath();if(kind==='line'){ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y)}else if(kind==='rect'){ctx.rect(a.x,a.y,dx,dy)}else if(kind==='roundRect'){ctx.roundRect(a.x,a.y,dx,dy,Math.min(24,Math.abs(dx)/5,Math.abs(dy)/5))}else if(kind==='circle'||kind==='ellipse'){ctx.ellipse(cx,cy,rx,kind==='circle'?Math.max(rx,ry):ry,0,0,Math.PI*2)}else if(kind==='triangle'||kind==='diamond'||kind==='pentagon'||kind==='hexagon'||kind==='star'){const n=kind==='triangle'?3:kind==='diamond'?4:kind==='pentagon'?5:kind==='hexagon'?6:10,rot=kind==='diamond'?0:-Math.PI/2;for(let i=0;i<n;i++){let r=kind==='star'&&i%2?0.42:1,ang=rot+i*Math.PI*2/n,x=cx+Math.cos(ang)*rx*r,y=cy+Math.sin(ang)*ry*r;i?ctx.lineTo(x,y):ctx.moveTo(x,y)}ctx.closePath()}else if(kind==='heart'){ctx.moveTo(cx,cy+ry*.85);ctx.bezierCurveTo(cx-rx*1.35,cy+ry*.1,cx-rx*.8,cy-ry*.85,cx,cy-ry*.25);ctx.bezierCurveTo(cx+rx*.8,cy-ry*.85,cx+rx*1.35,cy+ry*.1,cx,cy+ry*.85);ctx.closePath()}else if(kind==='arrow'){const angle=Math.atan2(dy,dx),head=Math.max(16,size*3);ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.moveTo(b.x,b.y);ctx.lineTo(b.x-head*Math.cos(angle-.45),b.y-head*Math.sin(angle-.45));ctx.moveTo(b.x,b.y);ctx.lineTo(b.x-head*Math.cos(angle+.45),b.y-head*Math.sin(angle+.45))}ctx.stroke()}
function floodFill(x,y){const img=ctx.getImageData(0,0,canvas.width,canvas.height),d=img.data,w=canvas.width,h=canvas.height,idx=(Math.floor(y)*w+Math.floor(x))*4,target=[d[idx],d[idx+1],d[idx+2],d[idx+3]],hex=color.match(/[\da-f]{2}/gi).map(v=>parseInt(v,16));if(target[0]===hex[0]&&target[1]===hex[1]&&target[2]===hex[2])return;const stack=[[Math.floor(x),Math.floor(y)]],seen=new Uint8Array(w*h);let count=0;while(stack.length&&count<250000){const [px,py]=stack.pop();if(px<0||py<0||px>=w||py>=h)continue;const p=py*w+px;if(seen[p])continue;seen[p]=1;const k=p*4;if(Math.abs(d[k]-target[0])+Math.abs(d[k+1]-target[1])+Math.abs(d[k+2]-target[2])>24)continue;d[k]=hex[0];d[k+1]=hex[1];d[k+2]=hex[2];d[k+3]=255;count++;stack.push([px+1,py],[px-1,py],[px,py+1],[px,py-1])}ctx.putImageData(img,0,0);save()}
function start(e){if(!canDraw())return;activePointers.set(e.pointerId,{x:e.clientX,y:e.clientY});if(activePointers.size>=2){drawing=false;pinchStart={distance:pointerDistance(),zoom,scrollLeft:shell.scrollLeft,scrollTop:shell.scrollTop,mid:pointerMid()};return}if(tool==='pan'){panStart={x:e.clientX,y:e.clientY,left:shell.scrollLeft,top:shell.scrollTop};canvas.setPointerCapture?.(e.pointerId);return}if(['fill'].includes(tool)){const p=point(e);save();floodFill(p.x,p.y);return}if(tool==='text'){const p=point(e),txt=prompt('اكتب النص الذي تريد إضافته:');if(txt){save();ctx.fillStyle=color;ctx.font='bold '+Math.max(20,size*4)+'px sans-serif';ctx.fillText(txt,p.x,p.y);save()}return}drawing=true;last=point(e);shapeStart=last;canvas.setPointerCapture?.(e.pointerId);strokeStyle();if(['line','rect','roundRect','circle','ellipse','triangle','diamond','pentagon','hexagon','star','heart','arrow'].includes(tool)){preview=ctx.getImageData(0,0,canvas.width,canvas.height);return}ctx.beginPath();ctx.moveTo(last.x,last.y);ctx.lineTo(last.x+.01,last.y);ctx.stroke();sendStroke(last,{x:last.x+.01,y:last.y})}
function move(e){if(activePointers.has(e.pointerId))activePointers.set(e.pointerId,{x:e.clientX,y:e.clientY});if(activePointers.size>=2&&pinchStart){const dist=pointerDistance(),mid=pointerMid(),factor=dist/Math.max(1,pinchStart.distance);setZoom(pinchStart.zoom*factor);shell.scrollLeft=pinchStart.scrollLeft-(mid.x-pinchStart.mid.x);shell.scrollTop=pinchStart.scrollTop-(mid.y-pinchStart.mid.y);drawing=false;panStart=null;return}if(panStart){shell.scrollLeft=panStart.left-(e.clientX-panStart.x);shell.scrollTop=panStart.top-(e.clientY-panStart.y);return}if(!drawing)return;const p=point(e);strokeStyle();if(preview){ctx.putImageData(preview,0,0);drawShape(shapeStart,p,tool);return}ctx.beginPath();ctx.moveTo(last.x,last.y);ctx.lineTo(p.x,p.y);ctx.stroke();sendStroke(last,p);last=p}
function end(e){activePointers.delete(e.pointerId);if(activePointers.size<2)pinchStart=null;panStart=null;if(drawing){if(preview){const p=point(e);ctx.putImageData(preview,0,0);strokeStyle();drawShape(shapeStart,p,tool);preview=null}drawing=false;save()}}
function pointerDistance(){const p=[...activePointers.values()];return Math.hypot(p[0].x-p[1].x,p[0].y-p[1].y)}
function pointerMid(){const p=[...activePointers.values()];return{x:(p[0].x+p[1].x)/2,y:(p[0].y+p[1].y)/2}}
canvas.addEventListener('pointerdown',start);canvas.addEventListener('pointermove',move);canvas.addEventListener('pointerup',end);canvas.addEventListener('pointercancel',end);
shell.addEventListener('pointerdown',e=>{if(e.target===shell){activePointers.set(e.pointerId,{x:e.clientX,y:e.clientY});if(activePointers.size>=2)pinchStart={distance:pointerDistance(),zoom,scrollLeft:shell.scrollLeft,scrollTop:shell.scrollTop,mid:pointerMid()}}});shell.addEventListener('pointermove',e=>{if(activePointers.size>=2&&activePointers.has(e.pointerId)){activePointers.set(e.pointerId,{x:e.clientX,y:e.clientY});const dist=pointerDistance(),mid=pointerMid();setZoom(pinchStart.zoom*dist/Math.max(1,pinchStart.distance));shell.scrollLeft=pinchStart.scrollLeft-(mid.x-pinchStart.mid.x);shell.scrollTop=pinchStart.scrollTop-(mid.y-pinchStart.mid.y)}});shell.addEventListener('pointerup',e=>{activePointers.delete(e.pointerId);if(activePointers.size<2)pinchStart=null});
$('#shapeMenuBtn').onclick=()=>{const menu=$('#shapeMenu'),open=menu.classList.contains('hidden');menu.classList.toggle('hidden',!open);$('#shapeMenuBtn').setAttribute('aria-expanded',String(open))};$$('[data-shape]').forEach(b=>b.onclick=()=>{tool=b.dataset.shape;$$('[data-shape]').forEach(x=>x.classList.toggle('active',x===b));$('#shapeMenu').classList.add('hidden');$('#shapeMenuBtn').classList.add('active');$('#shapeMenuBtn').setAttribute('aria-expanded','false');canvas.style.cursor='crosshair'});document.addEventListener('pointerdown',e=>{if(!e.target.closest('.shape-picker')){$('#shapeMenu').classList.add('hidden');$('#shapeMenuBtn').setAttribute('aria-expanded','false')}});
save();$$('[data-tool]').forEach(b=>b.onclick=()=>{tool=b.dataset.tool;$$('[data-tool]').forEach(x=>x.classList.toggle('active',x===b));canvas.style.cursor=tool==='pan'?'grab':tool==='text'?'text':'crosshair'});
$$('.swatch').forEach(b=>b.onclick=()=>{color=b.dataset.color;$$('.swatch').forEach(x=>x.classList.toggle('active',x===b))});$('#customColor').oninput=e=>{color=e.target.value;$$('.swatch').forEach(x=>x.classList.remove('active'))};
$('#brushSize').oninput=e=>{size=+e.target.value;$('#sizeValue').textContent=size.toLocaleString('ar-SA')};
$('#undo').onclick=()=>{if(!canDraw())return;if(history.length>1){redoStack.push(history.pop());snapshot()}};
$('#redo').onclick=()=>{if(!canDraw())return;if(redoStack.length){const s=redoStack.pop();history.push(s);restore(s)}};
$('#clearCanvas').onclick=()=>{if(!canDraw())return;save();ctx.clearRect(0,0,canvas.width,canvas.height);save();if(mode==='guess'&&socket&&socket.readyState===WebSocket.OPEN)socket.send(JSON.stringify({type:'clear'}))};
function setZoom(value){zoom=Math.max(.5,Math.min(2.5,value));canvas.style.width=(100*zoom)+'%';$('#zoomRange').value=Math.round(zoom*100);$('#zoomValue').textContent=Math.round(zoom*100).toLocaleString('ar-SA')+'٪'}
$('#zoomIn').onclick=()=>setZoom(zoom+.1);$('#zoomOut').onclick=()=>setZoom(zoom-.1);$('#zoomRange').oninput=e=>setZoom(+e.target.value/100);$('#resetZoom').onclick=()=>{setZoom(1);shell.scrollTo({left:0,top:0,behavior:'smooth'})};
shell.addEventListener('wheel',e=>{if(e.ctrlKey||e.metaKey){e.preventDefault();setZoom(zoom+(e.deltaY<0?.1:-.1))}},{passive:false});
function name(){return $('#playerName').value.trim()||'رسّام';}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function renderPlayers(){const el=$('#playersList');el.innerHTML=players.map((p,i)=>'<span class="player-chip">'+(p.id===roomHostId?'👑 ':'🎨 ')+escapeHtml(p.name||'رسّام')+'</span>').join('')}
let roomHostId=null;
function setStatus(t){$('#roomStatus').textContent=t}
function updateRoomView(){document.body.classList.add('in-room');document.body.classList.toggle('host-room',isHost);document.body.classList.remove('in-game');}
function activateGameView(){document.body.classList.add('in-game');}
function send(data){if(socket&&socket.readyState===WebSocket.OPEN)socket.send(JSON.stringify(data))}
function clearBoard(){ctx.clearRect(0,0,canvas.width,canvas.height);history=[];redoStack=[];save();}
function canDraw(){if(roundEnded)return false;if(mode==='guess')return !!playerId&&playerId===drawerId;if(mode==='create')return !mySubmitted;return false;}
function updateTurnUI(){
 const drawer=players.find(p=>p.id===drawerId);
 document.body.classList.toggle('is-drawer',(mode==='guess'&&playerId===drawerId)||(mode==='create'&&!mySubmitted));
 $('#turnTitle').textContent=mode==='guess'?(playerId===drawerId?'دورك ترسم!':'جاري الرسم بواسطة '+(drawer?.name||'الرسّام')):'ارسم وطبّق — لوحتك الخاصة';
 $('#promptBox').classList.toggle('hidden',mode!=='guess'||playerId!==drawerId||!secret);
 $('#prompt').textContent=playerId===drawerId?secret:'';
 $('#promptCaption').textContent='الكلمة السرية';
 $('#canvasHint').textContent=mode==='guess'?(playerId===drawerId?'أنت الرسّام — البقية يخمّنون':'شاهد الرسم واكتب تخمينك'):(mySubmitted?'تم تسليم رسمتك — بانتظار البقية':'هذه لوحتك الخاصة، لا تتداخل مع رسومات الآخرين');
 $('#guessInput').classList.toggle('hidden',mode!=='guess'||playerId===drawerId||roundEnded);
 $('#sendGuess').classList.toggle('hidden',mode!=='guess'||playerId===drawerId||roundEnded);
 $('#finishTurn').classList.toggle('hidden',roundEnded||!(mode==='guess'?isHost&&playerId===drawerId:!mySubmitted));
 $('#finishTurn').textContent=mode==='guess'?'إنهاء الدور والانتقال':'تسليم الرسم';
 $('#score').textContent=String(score).toLocaleString('ar-SA');
}
function formatTime(total){const m=Math.floor(total/60),s=total%60;return m.toLocaleString('ar-SA')+':'+String(s).padStart(2,'0').replace(/[0-9]/g,d=>'٠١٢٣٤٥٦٧٨٩'[+d])}
function startTimer(duration){
 clearInterval(timerId);
 seconds=Math.max(1,Number(duration)||120);
 timerDeadline=Date.now()+seconds*1000;
 const tick=()=>{
  seconds=Math.max(0,Math.ceil((timerDeadline-Date.now())/1000));
  $('#timer').textContent=formatTime(seconds);
  if(seconds<=0){
   clearInterval(timerId);timerId=null;
   if(mode==='guess'){if(isHost)send({type:'end-round'});}
   else if(!mySubmitted)submitArtwork();
  }
 };
 tick();
 timerId=setInterval(tick,250);
}
function beginGuessRound(data){
 mode='guess';$('#restartGameBtn').classList.add('hidden');$('#guessChat').classList.remove('hidden');$('#guessChatList').innerHTML='';$('#guessInput').disabled=false;$('#sendGuess').disabled=false;turn=data.turn;drawerId=data.drawerId;secret=data.secret||'';roundEnded=false;mySubmitted=false;
 $('#gamePanel').classList.remove('hidden');$('#votePanel').classList.add('hidden');$('#modeLabel').textContent='ارسم وخمّن';$('#feedback').textContent='';$('#guessInput').value='';clearBoard();
 if(data.scores){score=data.scores[playerId]||0;}
 updateTurnUI();startTimer(data.duration);
 $$$('.mode-card').forEach(x=>x.classList.toggle('selected',x.dataset.mode==='guess'));
}
function beginCreative(data){
 mode='create';document.body.classList.add('is-drawer');$('#restartGameBtn').classList.add('hidden');$('#guessChat').classList.add('hidden');roundEnded=false;mySubmitted=false;secret='';creativeGallery=[];selectedVote=null;score=data.scores?.[playerId]||0;$('#score').textContent=score.toLocaleString('ar-SA');
 $('#gamePanel').classList.remove('hidden');$('#votePanel').classList.add('hidden');$('#modeLabel').textContent='ارسم وطبّق';$('#feedback').textContent='كل لاعب يرسم في لوحته الخاصة، وبعدها تظهر الرسومات للجميع للتقييم.';$('#promptBox').classList.remove('hidden');$('#promptCaption').textContent='موضوع الجولة';$('#prompt').textContent=data.prompt||'ارسموا نفس الفكرة';clearBoard();
 $('#turnTitle').textContent='ارسم وطبّق — لوحتك الخاصة';$('#guessInput').classList.add('hidden');$('#sendGuess').classList.add('hidden');$('#finishTurn').classList.remove('hidden');$('#finishTurn').textContent='تسليم الرسم';$('#finishTurn').disabled=false;$('#canvasHint').textContent='ارسم في مساحتك الخاصة ✨';
 $$$('.mode-card').forEach(x=>x.classList.toggle('selected',x.dataset.mode==='create'));startTimer(data.duration);
}
function showGallery(gallery){
 clearInterval(timerId);roundEnded=true;$('#finishTurn').classList.add('hidden');creativeGallery=gallery||[];$('#votePanel').classList.remove('hidden');$('#artGrid').innerHTML='';
 $('#voteResult').classList.add('hidden');$('#voteResult').textContent='';$('#submitVote').disabled=true;selectedVote=null;
 $('#votePanel .vote-intro').textContent='شاهدوا كل الرسومات. اختر رسمة واحدة للتصويت، ولا يمكنك التصويت لرسومتك.';
 creativeGallery.forEach(item=>{
  const card=document.createElement('button');card.className='art-option';card.dataset.id=item.id;
  const img=document.createElement('img');img.src=item.image;img.alt='رسمة مجهولة';img.style.cssText='width:100%;display:block;border-radius:9px;background:#fff';
  const label=document.createElement('span');label.textContent=item.id===playerId?'رسمتك':'رسمة '+(creativeGallery.indexOf(item)+1).toLocaleString('ar-SA');
  card.append(img,label);
  if(item.id===playerId){card.disabled=true;card.style.opacity='.65';}
  else card.onclick=()=>{selectedVote=item.id;$$$('.art-option').forEach(x=>x.classList.toggle('chosen',x===card));$('#submitVote').disabled=false;};
  $('#artGrid').append(card);
 });
 $('#votePanel').scrollIntoView({behavior:'smooth',block:'start'});
}
function renderGuessTyping(data){
 const list=$('#guessChatList');if(!list)return;
 const id=String(data.playerId||'');
 let row=list.querySelector('[data-typing-player="'+id+'"]');
 if(!data.text){if(row)row.remove();return;}
 if(!row){row=document.createElement('div');row.className='guess-chat-row typing';row.dataset.typingPlayer=id;const name=document.createElement('b');name.className='guess-chat-name';const msg=document.createElement('span');msg.className='guess-chat-text';row.append(name,msg);list.append(row);}
 row.querySelector('.guess-chat-name').textContent=(data.name||'لاعب')+' :';
 row.querySelector('.guess-chat-text').textContent=data.text;
 list.scrollTop=list.scrollHeight;
}
function showCorrectGuess(data){$('#correctGuessPlayer').textContent=data.player||'لاعب';$('#correctGuessWord').textContent=data.answer||'—';const dialog=$('#correctGuessDialog');if(!dialog.open)dialog.showModal();setTimeout(()=>{if(dialog.open)dialog.close();},5000);}
function addGuessMessage(data){
 const list=$('#guessChatList');if(!list)return;
 const pending=list.querySelector('[data-typing-player="'+String(data.playerId||'')+'"]');if(pending)pending.remove();
 const row=document.createElement('div');row.className='guess-chat-row';
 const name=document.createElement('b');name.className='guess-chat-name';name.textContent=(data.name||'لاعب')+' :';
 const msg=document.createElement('span');msg.className='guess-chat-text';msg.textContent=data.text||'';
 row.append(name,msg);list.append(row);list.scrollTop=list.scrollHeight;
}
function connectRoom(code){
 if(socket)socket.close();
 const scheme=location.protocol==='https:'?'wss:':'ws:';
 socket=new WebSocket(scheme+'//'+location.host+'/api/rooms/'+encodeURIComponent(code)+'/ws?name='+encodeURIComponent(name()));
 socket.addEventListener('open',()=>{setStatus('اتصلت بالغرفة، ننتظر تأكيد الدخول...');$('#joinRoom').disabled=false;});
 socket.addEventListener('message',event=>{
  let d;try{d=JSON.parse(event.data)}catch{return}
  if(d.type==='welcome'){room=d.code;playerId=d.playerId;isHost=!!d.isHost;score=d.scores?.[playerId]||0;$('#score').textContent=score.toLocaleString('ar-SA');players=d.players||[];roomHostId=players[0]?.id||null;$('#roomCard').classList.remove('hidden');$('#roomCodeDisplay').textContent=room;renderPlayers();updateRoomView();setStatus(isHost?'الغرفة جاهزة. اختر نمط اللعب بعد اكتمال اللاعبين.':'انضممت للغرفة. انتظر المضيف ليختار النمط ويبدأ.');}
  if(d.type==='players'){players=d.players||[];roomHostId=d.hostId||roomHostId;isHost=roomHostId===playerId;renderPlayers();updateRoomView();setStatus('اللاعبون في الغرفة: '+players.length+' / 4');}
  if(d.type==='guess-typing')renderGuessTyping(d);
  if(d.type==='guess-message')addGuessMessage(d);
  if(d.type==='stroke'){ctx.save();ctx.strokeStyle=d.tool==='eraser'?'#fff':d.color;ctx.lineWidth=d.width;ctx.lineCap='round';ctx.lineJoin='round';ctx.beginPath();ctx.moveTo(d.x1,d.y1);ctx.lineTo(d.x2,d.y2);ctx.stroke();ctx.restore();}
  if(d.type==='clear'){ctx.clearRect(0,0,canvas.width,canvas.height);save();}
  if(d.type==='round'){players=d.players||players;activateGameView();mode='guess';beginGuessRound(d);$('#gamePanel').scrollIntoView({behavior:'smooth',block:'start'});}
  if(d.type==='creative-start'){players=d.players||players;activateGameView();beginCreative(d);$('#gamePanel').scrollIntoView({behavior:'smooth',block:'start'});}
  if(d.type==='start-error'){setStatus(d.message||'تعذر بدء الجولة.');$('#startGameBtn').disabled=false;}
  if(d.type==='start-accepted'){setStatus('تم تأكيد البدء من الخادم.');$('#startGameBtn').disabled=false;}
  if(d.type==='creative-state'){players=d.players||players;activateGameView();beginCreative(d);mySubmitted=(d.submitted||[]).includes(playerId);document.body.classList.toggle('is-drawer',!mySubmitted);if(mySubmitted){$('#finishTurn').classList.add('hidden');$('#feedback').textContent='تم تسليم رسمتك — ننتظر بقية اللاعبين.';}}
  if(d.type==='creative-progress'){$('#feedback').textContent='تم تسليم '+d.submitted+' من '+d.total+' رسومات.';}
  if(d.type==='gallery')showGallery(d.gallery);
  if(d.type==='correct-guess'){clearInterval(timerId);roundEnded=true;score=d.scores?.[playerId]||score;$('#feedback').textContent='🎉 '+d.player+' عرف الكلمة أولًا وحصل على '+d.earned+' نقاط!';$('#score').textContent=score.toLocaleString('ar-SA');$('#guessInput').disabled=true;$('#sendGuess').disabled=true;showCorrectGuess(d);$('#finishTurn').classList.toggle('hidden',!isHost);$('#finishTurn').textContent='الدور التالي';$('#restartGameBtn').classList.toggle('hidden',!isHost);}
  if(d.type==='wrong-guess')$('#feedback').textContent='مو هي! جرّب مرة ثانية 😄';
  if(d.type==='round-ended'){clearInterval(timerId);roundEnded=true;$('#guessInput').disabled=true;$('#sendGuess').disabled=true;$('#feedback').textContent='انتهى الوقت!';$('#finishTurn').classList.toggle('hidden',!isHost);$('#finishTurn').textContent='الدور التالي';$('#restartGameBtn').classList.toggle('hidden',!isHost);}
  if(d.type==='vote-recorded'){$('#voteResult').textContent='تم تسجيل تصويتك! ننتظر بقية اللاعبين.';$('#voteResult').classList.remove('hidden');$('#submitVote').disabled=true;}
  if(d.type==='vote-results'){$('#finishTurn').classList.toggle('hidden',!isHost);$('#restartGameBtn').classList.toggle('hidden',!isHost);const entries=Object.entries(d.counts||{}).sort((a,b)=>b[1]-a[1]);const best=entries.length?entries[0][1]:0;const winners=entries.filter(x=>x[1]===best).map(([id])=>players.find(p=>p.id===id)?.name||'لاعب');$('#voteResult').textContent='انتهى التصويت! الفائز: '+(winners.join(' و ')||'لا يوجد')+' — '+best+' أصوات. '+entries.map(([id,n])=>(players.find(p=>p.id===id)?.name||'لاعب')+': '+n+' صوت').join(' · ')+' | النقاط: '+players.map(p=>p.name+' '+(d.scores?.[p.id]||0)).join(' · ');$('#voteResult').classList.remove('hidden');$('#submitVote').disabled=true;$$('.art-option').forEach(card=>{const p=players.find(x=>x.id===card.dataset.id),n=d.counts?.[card.dataset.id]||0;const label=card.querySelector('span');if(label)label.textContent=(p?.name||'لاعب')+' — '+n+' أصوات';});score=d.scores?.[playerId]||score;$('#score').textContent=score.toLocaleString('ar-SA');$('#finishTurn').textContent='جولة إبداع جديدة';$('#finishTurn').disabled=false;}
 });
 socket.addEventListener('close',()=>{setStatus('انقطع الاتصال بالغرفة. تأكد من الرمز وحاول مجددًا.');$('#joinRoom').disabled=false;});
 socket.addEventListener('error',()=>{setStatus('فشل الاتصال بالغرفة. تأكد أن الغرفة موجودة وأن النشر اكتمل.');$('#joinRoom').disabled=false;});
}
$('#createRoom').onclick=async()=>{if(socket&&socket.readyState===WebSocket.OPEN){setStatus('أنت بالفعل داخل غرفة.');return}setStatus('جاري إنشاء الغرفة...');try{const response=await fetch('/api/rooms',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({name:name()})});const data=await response.json();if(!response.ok||!data.ok)throw new Error(data.error||'تعذر إنشاء الغرفة');room=data.code;$('#roomCode').value=room;connectRoom(room);}catch(error){setStatus(error.message||'تعذر الاتصال بالخادم.');}};
$('#joinRoom').onclick=()=>{const code=$('#roomCode').value.trim().toUpperCase();if(!code){setStatus('اكتب رمز الغرفة أولاً.');$('#roomCode').focus();return}if(!/^[A-Z0-9]{6}$/.test(code)){setStatus('رمز الغرفة لازم يكون ٦ أحرف أو أرقام إنجليزية.');$('#roomCode').focus();return}setStatus('جاري البحث عن الغرفة '+code+'...');$('#joinRoom').disabled=true;try{connectRoom(code)}catch(error){setStatus('تعذر بدء الاتصال: '+(error.message||'خطأ غير معروف'));$('#joinRoom').disabled=false}};
$('#copyRoom').onclick=async()=>{try{await navigator.clipboard.writeText(room);$('#copyRoom').textContent='تم النسخ ✓'}catch(e){$('#copyRoom').textContent=room}};
$$('.mode-card').forEach(b=>b.onclick=()=>{
 if(!socket||socket.readyState!==WebSocket.OPEN){setStatus('أنشئ غرفة أو انضم لغرفة أولاً.');return}
 if(!isHost){setStatus('المضيف هو من يختار نمط اللعب.');return}
 chosenMode=b.dataset.mode;
 $$('.mode-card').forEach(x=>x.classList.toggle('selected',x===b));
 setStatus('تم اختيار نمط: '+(chosenMode==='guess'?'ارسم وخمّن':'ارسم وطبّق')+' — اضغط زر ابدأ اللعبة.');
});
$('#startGameBtn').onclick=()=>{
 if(!socket||socket.readyState!==WebSocket.OPEN){setStatus('أنشئ غرفة أو انضم لغرفة أولاً.');return}
 if(!isHost){setStatus('انتظر المضيف ليضغط زر ابدأ اللعبة.');return}
 if(players.length<2){setStatus('لازم يدخل لاعب ثانٍ على الأقل قبل البدء.');return}
 const duration=Number($('#roundDuration').value)||120;
 $('#startGameBtn').disabled=true;setStatus('جاري إرسال أمر بدء اللعبة لجميع اللاعبين...');
 send({type:'start-game',mode:chosenMode,duration,words});
 setTimeout(()=>{if($('#startGameBtn'))$('#startGameBtn').disabled=false;},5000);
};
function submitArtwork(){
 if(mode!=='create'||mySubmitted||!canDraw())return;
 mySubmitted=true;document.body.classList.remove('is-drawer');clearInterval(timerId);$('#finishTurn').disabled=true;$('#finishTurn').classList.add('hidden');$('#feedback').textContent='جاري تسليم رسمتك...';
 try{send({type:'creative-submit',image:canvas.toDataURL('image/png')});}catch(e){mySubmitted=false;$('#feedback').textContent='تعذر تسليم الرسمة. حاول مرة أخرى.';}
}
$('#restartGameBtn').onclick=()=>{if(isHost&&roundEnded){$('#restartGameBtn').disabled=true;send({type:'restart-game',words});setTimeout(()=>$('#restartGameBtn').disabled=false,4000);}};
$('#finishTurn').onclick=()=>{
 if(mode==='create'&&!roundEnded){submitArtwork();return;}
 if(mode==='create'&&roundEnded){if(isHost)send({type:'start-game',mode:'create',duration:Number($('#roundDuration').value)||120,words});return;}
 if(mode==='guess'&&isHost&&roundEnded){$('#guessInput').disabled=false;$('#sendGuess').disabled=false;send({type:'next-turn',words});}
};
$('#guessInput').addEventListener('input',()=>{if(mode==='guess'&&!roundEnded&&playerId!==drawerId)send({type:'guess-typing',text:$('#guessInput').value});});
$('#sendGuess').onclick=()=>{const val=$('#guessInput').value.trim();if(!val)return;send({type:'guess',text:val});$('#guessInput').value='';};
$('#guessInput').addEventListener('keydown',e=>{if(e.key==='Enter')$('#sendGuess').click()});
$('#submitVote').onclick=()=>{if(!selectedVote)return;send({type:'vote',targetId:selectedVote});$('#submitVote').disabled=true;$('#voteResult').textContent='تم إرسال تصويتك بسرية.';$('#voteResult').classList.remove('hidden');};
$('#closeCorrectGuess').onclick=()=>$('#correctGuessDialog').close();$('#helpBtn').onclick=()=>$('#helpDialog').showModal();$('#closeHelp').onclick=()=>$('#helpDialog').close();
})();