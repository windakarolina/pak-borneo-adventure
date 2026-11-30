/* Twenty-four class activities, selected independently. */
(()=>{
 const basicHome=home, app=$('app'), names={catch:'Aksi & refleks',maze:'Navigasi labirin',memory:'Daya ingat',sort:'Pilihan sikap',sequence:'Strategi urutan',quiz:'Misteri firman',runner:'Aksi lompat'};
 const shuffle=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b};
 const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
 let grade=0,game=0,round=0,points=0,mistakes=0,session=0,frame=0,active=false,keyHandler=null,done=false;
 const cfg=()=>AdventureData[grade].games[game];
 const stop=()=>{session++;active=false;cancelAnimationFrame(frame);if(keyHandler)document.removeEventListener('keydown',keyHandler);keyHandler=null};
 const sound=(correct=true)=>{try{note(correct?660:150)}catch{}};
 function totalBest(g){let sum=0;for(let i=0;i<4;i++)sum+=best(g,i)>0?1:0;return sum}
 function best(g,i){try{return Number(localStorage.getItem('borneo-hub-'+g+'-'+i)||0)}catch{return 0}}
 function saveBest(){try{localStorage.setItem('borneo-hub-'+grade+'-'+game,Math.max(points,best(grade,game)))}catch{}}
 function picture(v){return /^[a-z]+$/.test(v)?Cartoon.item(v):esc(v)}
 function ambient(g,pose='idle'){return `<div class="hub-art" style="--art:${Cartoon.url(g)}"><div class="hub-ambient">${Cartoon.ambient(g,false)}</div><div class="hub-avatar">${Cartoon.dashboardAvatar(true,g===1,pose)}</div></div>`}
 function previewArt(a,g){
   const type=a[0];
   const icons=type==='catch'?(g===2?['sampah','hornbill','sampah']:['rambutan','manggis','durian']):type==='runner'?['⭐','kayu','💛']:type==='maze'?['🧭','⭐','🚪']:type==='memory'?['?','✦','?']:type==='sort'?['♡','◇','✓']:type==='sequence'?['1','2','3']:['📖','?','✓'];
   return `<div class="activity-illustration ${type}"><div class="preview-child">${Cartoon.dashboardAvatar(true,false,type==='runner'?'wave':'idle')}</div><div class="preview-symbols">${icons.map((x,i)=>`<span class="preview-symbol symbol-${i}">${picture(x)}</span>`).join('')}</div></div>`
 }
 home=function(){
   stop();basicHome();
   const hero=app.querySelector('.hero-kpis');if(hero)hero.innerHTML='<span>6 kelas</span><span>24 game</span><span>72 ronde</span>';
   const title=$('map');if(title)title.innerHTML='<div><span class="edition">PETA PETUALANGAN</span><h2>Pilih kelasmu</h2><p>Empat permainan berbeda di setiap kelas. Pilih kelas mana saja.</p></div>';
   const cards=app.querySelector('.cartoon-cards');
   if(cards)cards.innerHTML=AdventureData.map((d,g)=>`<button class="class-tile" data-class="${g}"><div class="class-image">${ambient(g)}<span class="class-number">${g+1}</span></div><div class="class-content"><strong>${d.name}</strong><span>${d.theme}</span><span class="class-count">4 game • ${totalBest(g)}/4 selesai</span><span class="class-open">Pilih ${d.name}</span></div></button>`).join('');
   app.querySelectorAll('[data-class]').forEach(b=>b.onclick=()=>showClass(+b.dataset.class));
 };
 function showClass(g){
  stop();grade=g;const d=AdventureData[g];
  app.innerHTML=`<div class="hub-nav"><button class="quiet" id="allclasses">Semua kelas</button><span class="badge">PAK • ${d.name.toUpperCase()}</span></div>
  <section class="class-hero" style="--art:${Cartoon.url(g)}"><div class="class-art">${ambient(g,'wave')}</div><div class="class-intro"><span class="edition">${esc(d.place)} • KALIMANTAN</span><h1>${d.name}</h1><h2>${d.theme}</h2><p>Pilih satu dari empat petualangan. Setiap game terdiri atas tiga ronde dengan tantangan yang meningkat.</p><div class="grade-tabs">${AdventureData.map((_,i)=>`<button class="${i===g?'selected':'quiet'}" data-grade="${i}">${i+1}</button>`).join('')}</div></div></section>
  <div class="menu-heading"><div><span class="edition">ARENA ${d.name.toUpperCase()}</span><h2>Pilih permainan</h2></div><span class="completion">${totalBest(g)} / 4 tuntas</span></div>
  <div class="activity-grid">${d.games.map((a,i)=>`<button class="activity-card type-${a[0]}" data-game="${i}"><div class="activity-picture" style="--art:${Cartoon.url(g)}">${previewArt(a,g)}<span class="type-label">${names[a[0]]}</span><span class="game-number">${String(i+1).padStart(2,'0')}</span></div><div class="activity-body"><h3>${a[1]}</h3><p>${a[3]}</p><div class="activity-meta"><span>3 ronde</span><span>${best(g,i)?'Skor '+best(g,i):'Siap dimainkan'}</span></div><span class="play-tag">Mainkan game</span></div></button>`).join('')}</div>
  <div class="class-credit">Winda Karolina, S.Pd.K • SD Negeri 1 Tapen Raya</div>`;
  $('allclasses').onclick=home;app.querySelectorAll('[data-grade]').forEach(b=>b.onclick=()=>showClass(+b.dataset.grade));app.querySelectorAll('[data-game]').forEach(b=>b.onclick=()=>begin(g,+b.dataset.game));window.scrollTo(0,0)
 }
 function begin(g,i){stop();grade=g;game=i;round=0;points=mistakes=0;render()}
 function render(){
  stop();done=false;const a=cfg();active=true;const stamp=session;
  app.innerHTML=`<div class="hub-nav"><button class="quiet" id="backclass">Menu ${AdventureData[grade].name}</button><span class="badge">${names[a[0]]}</span><button class="quiet" id="restartgame">Ulang game</button></div>
  <section class="new-game"><div class="new-game-head"><div><span class="edition">${AdventureData[grade].name} • RONDE ${round+1}/3</span><h2>${a[1]}</h2><div class="round-pills">${[0,1,2].map(n=>`<span class="${n===round?'current':n<round?'past':''}">Ronde ${n+1}</span>`).join('')}</div></div><div class="new-score"><span id="scoreval">⭐ ${points}</span><span id="progressval">0 / 0</span></div></div><div id="gamearea"></div><div class="game-status" id="gamefeedback" aria-live="polite">Bersiap! Selesaikan tantangan ronde ini.</div></section>`;
  $('backclass').onclick=()=>showClass(grade);$('restartgame').onclick=()=>begin(grade,game);
  ({memory:memory,maze:maze,sort:sortGame,sequence:sequenceGame,quiz:quiz,catch:action,runner:action}[a[0]])(a,stamp);
  window.scrollTo(0,0)
 }
 function feedback(t){if($('gamefeedback'))$('gamefeedback').textContent=t}
 function update(n,max){$('scoreval').textContent='⭐ '+points;$('progressval').textContent=n+' / '+max}
 function reward(n,max,t='Hebat! +10 poin'){points+=10;update(n,max);sound(true);feedback(t)}
 function miss(t='Belum tepat, coba lagi.'){mistakes++;sound(false);feedback(t)}
 function finishRound(){
  if(done)return;done=true;active=false;cancelAnimationFrame(frame);if(keyHandler){document.removeEventListener('keydown',keyHandler);keyHandler=null}points+=25;$('scoreval').textContent='⭐ '+points;feedback('Ronde selesai! Kamu memperoleh bonus 25 poin.');try{win()}catch{}
  $('gamearea').insertAdjacentHTML('beforeend',`<div class="round-finish"><div class="mini-award">⭐</div><h3>Ronde ${round+1} selesai!</h3><p>Bonus 25 poin. ${round<2?'Ronde berikutnya lebih menantang.':'Semua ronde telah berhasil diselesaikan.'}</p><button id="nextRound">${round<2?'Lanjut ronde berikutnya':'Lihat hasil akhir'}</button></div>`);
  $('nextRound').onclick=()=>{if(round<2){round++;render()}else result()};$('nextRound').scrollIntoView({behavior:'smooth',block:'nearest'})
 }
 function result(){
  stop();saveBest();const star=mistakes<=3?3:mistakes<=10?2:1;
  app.innerHTML=`<section class="new-result"><div class="result-illustration" style="--art:${Cartoon.url(grade)}">${ambient(grade,'wave')}</div><div class="new-result-body"><div class="award-stars">${'⭐'.repeat(star)}</div><span class="edition">MISI TUNTAS • ${AdventureData[grade].name}</span><h1>Hebat, Penjelajah!</h1><h2>${cfg()[1]}</h2><div class="big-points">${points} poin</div><p>Tiga ronde selesai. Teruslah melakukan kebaikan dan mengasihi ciptaan Tuhan.</p><div class="row"><button id="repeat">Main lagi</button><button id="chooseMore">Pilih game lain</button></div></div></section>`;
  $('repeat').onclick=()=>begin(grade,game);$('chooseMore').onclick=()=>showClass(grade);window.scrollTo(0,0)
 }
 function checkpoint(){
  if(!active||$('checkpoint'))return;
  const list=AdventureCheckpoints[grade][cfg()[0]];
  if(!list){finishRound();return}
  cancelAnimationFrame(frame);if(keyHandler){document.removeEventListener('keydown',keyHandler);keyHandler=null}
  const [question,right,wrong]=list[round];const options=shuffle([{v:right,ok:true},{v:wrong,ok:false}]);
  $('gamearea').insertAdjacentHTML('beforeend',`<div id="checkpoint" class="round-finish"><span class="edition">POS FIRMAN • KUNCI RONDE</span><h3>${question}</h3><div class="quiz-choices">${options.map(o=>`<button data-check="${o.ok}">${o.v}</button>`).join('')}</div></div>`);
  feedback('Misi aksi tuntas! Jawab pertanyaan iman untuk membuka ronde berikutnya.');
  const buttons=[...app.querySelectorAll('[data-check]')];buttons.forEach(b=>b.onclick=()=>{if(!active)return;if(b.dataset.check==='true'){buttons.forEach(x=>x.disabled=true);b.classList.add('true-answer');points+=15;finishRound()}else{b.disabled=true;miss('Pikirkan kembali nilai iman yang kita pelajari.')}});
  $('checkpoint').scrollIntoView({behavior:'smooth',block:'nearest'})
 }
 function memory(a,stamp){
  const pairs=a[4][round], cards=shuffle(pairs.flatMap((p,i)=>p.map((v,k)=>({i,k,v})))), n=pairs.length;let selected=null,flips=0,matched=0,lock=false;
  $('gamearea').innerHTML=`<div class="game-instruction"><strong>Temukan ${n} pasangan.</strong> Buka dua kartu dan temukan gambar, kata, atau makna yang berhubungan.</div><div class="memory-board" style="--cols:${n>6?4:Math.min(n,4)}">${cards.map((c,i)=>`<button class="memory-card" data-card="${i}" aria-label="Buka kartu ${i+1}"><span class="backface">✦</span><span class="frontface">${picture(c.v)}</span></button>`).join('')}</div>`;update(0,n);
  const buttons=[...app.querySelectorAll('[data-card]')];
  buttons.forEach((b,i)=>b.onclick=()=>{if(!active||lock||b.classList.contains('flipped')||b.disabled)return;b.classList.add('flipped');flips++;if(selected===null){selected=i;return}let j=selected;selected=null;lock=true;if(cards[j].i===cards[i].i){b.classList.add('matched');buttons[j].classList.add('matched');b.disabled=buttons[j].disabled=true;matched++;reward(matched,n,'Pasangan ditemukan!');lock=false;if(matched===n)finishRound()}else{miss('Belum cocok. Ingat posisi kartu!');setTimeout(()=>{if(session!==stamp)return;b.classList.remove('flipped');buttons[j].classList.remove('flipped');lock=false},850)}})
 }
 function sortGame(a,stamp){
  const {bins,rounds}=a[4],items=shuffle(rounds[round]);let current=0,locked=false;
  $('gamearea').innerHTML=`<div class="game-instruction"><strong>Kelompokkan ${items.length} situasi.</strong> Baca kartu, lalu ketuk tempat yang tepat. Bisa juga menyeret kartu ke tempat pilihan.</div><div class="sort-arena" style="--art:${Cartoon.url(grade)}"><div class="sort-child">${Cartoon.avatar(true)}</div><div class="sort-card" id="sortCard"></div><div class="sort-bins">${bins.map((b,i)=>`<button class="sort-bin bin-${i}" data-bin="${i}"><span>${i?'◇':'♡'}</span>${b}</button>`).join('')}</div></div>`;
  function draw(){if(current===items.length){finishRound();return}const c=$('sortCard');c.textContent=items[current][0];c.classList.remove('correct-card','wrong-card');locked=false;update(current,items.length)}draw();
  function choose(i){if(!active||locked||current>=items.length)return;if(i===items[current][1]){locked=true;$('sortCard').classList.add('correct-card');current++;reward(current,items.length,'Pilihan tepat!');setTimeout(()=>{if(session===stamp&&active&&$('sortCard'))draw()},330)}else{miss('Pikirkan akibat dari tindakan tersebut.');$('sortCard').classList.add('wrong-card');setTimeout(()=>{if(session===stamp)$('sortCard')?.classList.remove('wrong-card')},300)}}
  app.querySelectorAll('[data-bin]').forEach(b=>b.onclick=()=>choose(+b.dataset.bin));
  const card=$('sortCard');let p=null;card.onpointerdown=e=>{if(locked)return;p={x:e.clientX,y:e.clientY};card.setPointerCapture(e.pointerId)};card.onpointermove=e=>{if(!p)return;card.style.transform=`translate(${e.clientX-p.x}px,${e.clientY-p.y}px)`};card.onpointerup=e=>{if(!p)return;card.style.pointerEvents='none';const bin=document.elementFromPoint(e.clientX,e.clientY)?.closest('[data-bin]');card.style.pointerEvents='';card.style.transform='';if(bin)choose(+bin.dataset.bin);p=null};card.onpointercancel=()=>{p=null;card.style.transform=''}
 }
 function sequenceGame(a){
  const items=a[4][round], n=items.length,order=shuffle(items.map((_,i)=>i));let count=0;
  $('gamearea').innerHTML=`<div class="game-instruction"><strong>Susun ${n} langkah.</strong> Ketuk kartu sesuai urutan yang benar sampai seluruh jalur terbuka.</div><div class="sequence-stage" style="--art:${Cartoon.url(grade)}"><div class="sequence-child">${Cartoon.avatar(true)}</div><div class="sequence-track">${items.map((_,i)=>`<div class="seq-slot" id="seq${i}">${i+1}</div>`).join('')}</div></div><div class="sequence-choices">${order.map(i=>`<button data-seq="${i}">${items[i]}</button>`).join('')}</div>`;update(0,n);
  app.querySelectorAll('[data-seq]').forEach(b=>b.onclick=()=>{if(!active)return;const i=+b.dataset.seq;if(i!==count){miss('Perhatikan apa yang terjadi lebih dahulu.');return}b.disabled=true;const s=$('seq'+i);s.classList.add('solved');s.innerHTML='✓ <small>'+esc(items[i])+'</small>';count++;reward(count,n,'Langkah '+count+' benar!');if(count===n)finishRound()})
 }
 function quiz(a,stamp){
  const questions=a[4][round];let idx=0;
  $('gamearea').innerHTML=`<div class="quiz-scene" style="--art:${Cartoon.url(grade)}"><div class="quiz-child">${Cartoon.avatar(true)}</div><div id="question" class="question-box"></div></div><div id="quizchoices" class="quiz-choices"></div>`;
  function draw(){if(idx===questions.length){finishRound();return}const [ask,options,right]=questions[idx];$('question').innerHTML=`<span class="edition">POS ${idx+1} / ${questions.length}</span><h3>${ask}</h3>`;$('quizchoices').innerHTML=shuffle(options.map((t,i)=>({t,i}))).map(o=>`<button data-q="${o.i}">${o.t}</button>`).join('');update(idx,questions.length);
   app.querySelectorAll('[data-q]').forEach(b=>b.onclick=()=>{if(!active)return;if(+b.dataset.q===right){app.querySelectorAll('[data-q]').forEach(x=>x.disabled=true);b.classList.add('true-answer');idx++;reward(idx,questions.length,'Jawaban benar! '+options[right]);setTimeout(()=>{if(session===stamp&&active&&$('question'))draw()},550)}else{b.disabled=true;b.classList.add('false-answer');miss('Belum tepat. Pilih jawaban yang lebih bijaksana.')}})}
  draw()
 }
 function maze(a){
   const width=grade===0?7+round*2:grade===2?9+round*2:11+round*2,height=grade===0?5+round*2:grade===2?7+round*2:9+round*2,grid=Array.from({length:height},()=>Array(width).fill(1));
   const dirs=[[1,0],[-1,0],[0,1],[0,-1]],inside=(x,y)=>x>0&&y>0&&x<width-1&&y<height-1;
   function carve(x,y){grid[y][x]=0;shuffle(dirs).forEach(([dx,dy])=>{const X=x+dx*2,Y=y+dy*2;if(inside(X,Y)&&grid[Y][X]){grid[y+dy][x+dx]=0;carve(X,Y)}})}
   carve(1,1);const exit={x:width-2,y:height-2};let player={x:1,y:1},count=0;
   const open=[];for(let y=1;y<height-1;y++)for(let x=1;x<width-1;x++)if(grid[y][x]===0&&(x!==1||y!==1)&&(x!==exit.x||y!==exit.y))open.push({x,y});
   const items=a[4][round];const targets=shuffle(open).slice(0,items.length).map((p,i)=>({...p,icon:items[i],found:false}));
   $('gamearea').innerHTML=`<div class="game-instruction"><strong>Kumpulkan ${items.length} simbol, lalu capai pintu keluar.</strong> Sentuh kotak di sebelah karakter, usap, atau gunakan tombol arah.</div><div class="maze-wrap" style="--art:${Cartoon.url(grade)}"><div class="maze-board" style="--cw:${width};--ch:${height}" id="mazeBoard">${grid.flatMap((row,y)=>row.map((wall,x)=>`<button class="maze-cell ${wall?'wall':'path'}" data-x="${x}" data-y="${y}" tabindex="-1" ${wall?'disabled':''}></button>`)).join('')}</div></div><div class="maze-controls"><button data-dir="-1,0" aria-label="Kiri">◀</button><button data-dir="0,-1" aria-label="Atas">▲</button><button data-dir="0,1" aria-label="Bawah">▼</button><button data-dir="1,0" aria-label="Kanan">▶</button></div>`;
   const cells=[...app.querySelectorAll('.maze-cell')],cell=(x,y)=>cells[y*width+x];
   function redraw(){cells.forEach(c=>{if(!c.disabled){c.innerHTML='';c.classList.remove('player-cell','target-cell','exit-cell')}});targets.forEach(t=>{if(!t.found){const e=cell(t.x,t.y);e.innerHTML=picture(t.icon);e.classList.add('target-cell')}});let e=cell(exit.x,exit.y);e.innerHTML=count===targets.length?'🚪':'🔒';e.classList.add('exit-cell');e=cell(player.x,player.y);e.innerHTML=Cartoon.avatar(true);e.classList.add('player-cell')}
   redraw();update(0,targets.length);
   function move(dx,dy){if(!active||$('checkpoint'))return;const x=player.x+dx,y=player.y+dy;if(!inside(x,y)||grid[y][x]){feedback('Jalur tertutup, cari jalan lain.');return}player={x,y};const t=targets.find(z=>!z.found&&z.x===x&&z.y===y);if(t){t.found=true;count++;reward(count,targets.length,'Simbol ditemukan!')}redraw();if(x===exit.x&&y===exit.y){if(count===targets.length)checkpoint();else feedback('Temukan semua simbol dahulu.')}else if(count===targets.length)feedback('Semua simbol sudah ditemukan. Menuju pintu keluar!')}
   cells.forEach(c=>c.onclick=()=>{const dx=+c.dataset.x-player.x,dy=+c.dataset.y-player.y;if(Math.abs(dx)+Math.abs(dy)===1)move(dx,dy);else feedback('Pilih kotak di sebelah karaktermu.')});
   app.querySelectorAll('[data-dir]').forEach(b=>b.onclick=()=>move(...b.dataset.dir.split(',').map(Number)));
   const keyMap={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]};keyHandler=e=>{if(keyMap[e.key]){e.preventDefault();move(...keyMap[e.key])}};document.addEventListener('keydown',keyHandler);
   const board=$('mazeBoard');let first=null;board.addEventListener('pointerdown',e=>{first=[e.clientX,e.clientY]});board.addEventListener('pointerup',e=>{if(!first)return;let dx=e.clientX-first[0],dy=e.clientY-first[1];first=null;if(Math.hypot(dx,dy)>25){move(...(Math.abs(dx)>Math.abs(dy)?[Math.sign(dx),0]:[0,Math.sign(dy)]));board.dataset.swiped='1';setTimeout(()=>delete board.dataset.swiped,100)}});board.addEventListener('click',e=>{if(board.dataset.swiped)e.stopPropagation()},true)
 }
 function action(a,stamp){
  const isCatch=a[0]==='catch',quota=8+round*3+Math.floor(grade/2)*2,maxLives=grade===0?5:grade<3?4:3,limit=quota*6+45,startPoints=points,startMistakes=mistakes;
  let count=0,x=50,targetX=50,jump=0,elapsed=0,last=0,spawn=0,objs=[],num=0,lives=maxLives,violations=0,combo=0,mode='ready',countdown=3,invincible=0,held=0;
  const good=isCatch?a[4][round]:['⭐','💛','🎒','📖'],bad=isCatch?(grade===2?['hornbill','orangutan','proboscis']:['sampah','kayu']):['kayu','batu'];
  const goalText=isCatch?(grade===2?'Tangkap sampah, lindungi satwa!':'Tangkap buah, hindari sampah!'):'Lompati rintangan, raih simbol iman!';
  const basket='<svg viewBox="0 0 120 78"><path d="M9 17L25 70H95L111 17Z" fill="#bd8749" stroke="#6e4b33" stroke-width="5"/><path d="M19 28H102M23 45H97M30 62H91M40 18v50m20-50v50m20-50v50" stroke="#e8ba78" stroke-width="4"/><path d="M7 17Q60 1 113 17" stroke="#7d512f" stroke-width="7" fill="none"/></svg>';
  $('gamearea').innerHTML=`<div class="game-instruction"><strong>${goalText}</strong> ${isCatch?'Geser keranjang. Benda salah yang benar-benar tertangkap mengurangi nyawa.':'Sentuh arena untuk melompat. Hindari tabrakan dengan kayu dan batu.'} Target: ${quota} benda.</div><div class="pro-arcade-hud"><span id="lifehud" aria-label="Nyawa"></span><span id="violationhud">Pelanggaran: 0</span><span id="combohud">Combo ×0</span><button id="pausegame" class="quiet" disabled>Jeda</button></div><div class="arcade-arena pro-arcade ${isCatch?'catch-arena':'runner-arena'}" id="arcade" style="--art:${Cartoon.url(grade)}"><div class="arcade-track"><div class="track-flow"></div></div><div id="arcade-objects"></div><div class="arcade-player ${isCatch?'basket-player':'run-player'}" id="arcade-player">${isCatch?basket:Cartoon.avatar(true)}</div><div class="arcade-clock" id="arcade-clock"></div><div id="arcade-effects"></div><div class="arcade-overlay" id="arcade-overlay"><section class="arcade-dialog"><span class="edition">RONDE ${round+1} / 3</span><h2>Siap, Penjelajah?</h2><p>${quota} target • ${maxLives} nyawa • ${Math.floor(limit/60)} menit ${limit%60} detik</p><div class="arcade-rule"><span>✓ +10 poin</span><span>✕ −1 nyawa &amp; −10 poin</span></div><button id="startarcade">Mulai bermain</button></section></div></div><div class="arcade-controls">${isCatch?'<button id="slideleft" aria-label="Geser kiri">◀ Kiri</button><button id="slideright" aria-label="Geser kanan">Kanan ▶</button>':'<button id="jumpbutton">Lompati!</button>'}</div>`;
  const arena=$('arcade'),player=$('arcade-player'),layer=$('arcade-objects'),overlay=$('arcade-overlay'),pause=$('pausegame');update(0,quota);
  let hudCache='',clockCache=-1; function hud(){ const key=lives+'|'+violations+'|'+combo;if(key!==hudCache){hudCache=key; $('lifehud').innerHTML=Array.from({length:maxLives},(_,i)=>`<span class="life ${i<lives?'alive':'spent'}" aria-hidden="true">♥</span>`).join('');$('lifehud').setAttribute('aria-label',lives+' dari '+maxLives+' nyawa');$('violationhud').textContent='Pelanggaran: '+violations;$('combohud').textContent='Combo ×'+combo;}const n=Math.max(0,Math.ceil(limit-elapsed));if(n===clockCache)return;clockCache=n;$('arcade-clock').textContent='⏱ '+String(Math.floor(n/60)).padStart(2,'0')+':'+String(n%60).padStart(2,'0');$('arcade-clock').classList.toggle('urgent',n<=15)}
  hud();
  function setMode(m){mode=m;arena.classList.toggle('playing',m==='playing');pause.disabled=m!=='playing'&&m!=='paused';pause.textContent=m==='paused'?'Lanjut':'Jeda'}
  function beginCountdown(){setMode('countdown');countdown=3;last=0;overlay.classList.remove('hidden');overlay.innerHTML='<div class="countdown-number">3</div>';sound(true)}
  $('startarcade').onclick=beginCountdown;
  pause.onclick=()=>{if(mode==='playing'){setMode('paused');held=0;overlay.classList.remove('hidden');overlay.innerHTML='<section class="arcade-dialog"><h2>Permainan dijeda</h2><p>Waktu dan gerakan dihentikan.</p><button id="resumearcade">Lanjut bermain</button></section>';$('resumearcade').onclick=resume}else if(mode==='paused')resume()};
  function resume(){if(mode!=='paused')return;setMode('playing');last=0;overlay.classList.add('hidden')}
  function moveAt(e){const r=arena.getBoundingClientRect();targetX=Math.max(7,Math.min(93,(e.clientX-r.left)/r.width*100))}
  function doJump(){if(mode==='playing'&&jump===0){jump=.001;try{note(390,.09)}catch{}}}
  if(isCatch){let drag=null;arena.onpointerdown=e=>{if(mode!=='playing'||e.target.closest('button'))return;e.preventDefault();drag=e.pointerId;arena.setPointerCapture(e.pointerId);moveAt(e)};arena.onpointermove=e=>{if(e.pointerId===drag&&mode==='playing')moveAt(e)};arena.onpointerup=arena.onpointercancel=()=>drag=null;
    for(const [id,d] of [['slideleft',-1],['slideright',1]]){const b=$(id);b.onpointerdown=e=>{if(mode!=='playing')return;e.preventDefault();held=d;targetX=Math.max(7,Math.min(93,targetX+d*9));b.setPointerCapture(e.pointerId)};b.onpointerup=b.onpointercancel=b.onlostpointercapture=()=>held=0;b.onclick=e=>{if(!e.detail&&mode==='playing')targetX=Math.max(7,Math.min(93,targetX+d*12))}}
  }else{arena.onpointerdown=e=>{if(e.target.closest('button'))return;e.preventDefault();doJump()};$('jumpbutton').onclick=doJump}
  keyHandler=e=>{if(mode!=='playing')return;if(isCatch&&(e.key==='ArrowLeft'||e.key==='ArrowRight')){e.preventDefault();targetX=Math.max(7,Math.min(93,targetX+(e.key==='ArrowLeft'?-12:12)))}else if(!isCatch&&(e.key===' '||e.key==='ArrowUp')){e.preventDefault();doJump()}};document.addEventListener('keydown',keyHandler);
  function add(){const danger=isCatch?num%4===3:num%3===2,high=!isCatch&&!danger&&num%2===1,icon=(danger?bad:good)[Math.floor(Math.random()*(danger?bad:good).length)],o={x:isCatch?12+Math.random()*76:105,y:isCatch?-10:danger?80:high?42:67,danger,high,el:document.createElement('div')};num++;o.el.className='arcade-object '+(danger?'danger':'good');o.el.innerHTML=picture(icon);o.el.setAttribute('aria-label',icon);o.el.style.left=o.x+'%';o.el.style.top=o.y+'%';layer.append(o.el);o.size=o.el.offsetWidth||48;objs.push(o)}
  function burst(o,success,txt){const effect=document.createElement('div');effect.className='arcade-burst '+(success?'positive':'negative');effect.textContent=txt;effect.style.left=Math.max(9,Math.min(90,o.x))+'%';effect.style.top=Math.max(9,Math.min(85,o.y))+'%';$('arcade-effects').append(effect);setTimeout(()=>effect.remove(),900);for(let i=0;i<5;i++){const p=document.createElement('span');p.className='arcade-particle '+(success?'positive':'negative');p.style.left=o.x+'%';p.style.top=o.y+'%';p.style.setProperty('--px',Math.cos(i*Math.PI*2/5)*42+'px');p.style.setProperty('--py',Math.sin(i*Math.PI*2/5)*42+'px');$('arcade-effects').append(p);setTimeout(()=>p.remove(),650)}}
  function collect(o){count++;combo++;const bonus=combo%3===0?5:0;points+=bonus;reward(count,quota,bonus?'Combo '+combo+'! Bonus +5 poin':'Tepat! +10 poin');burst(o,true,bonus?'+15':'+10');hud()}
  function hit(o){if(!isCatch&&invincible>0)return;invincible=.7;combo=0;violations++;lives=Math.max(0,lives-1);count=Math.max(0,count-1);points=Math.max(0,points-10);update(count,quota);miss('Pelanggaran! −1 nyawa, −10 poin. Hindari benda yang salah.');burst(o,false,'−1 ♥');hud();arena.classList.remove('impact');void arena.offsetWidth;arena.classList.add('impact');player.classList.add('hit-player');setTimeout(()=>{if(session===stamp){player.classList.remove('hit-player');arena.classList.remove('impact')}},450);try{if(navigator.vibrate)navigator.vibrate(75)}catch{}}
  function gameOver(reason){if(mode==='gameover')return;setMode('gameover');active=false;held=0;cancelAnimationFrame(frame);if(keyHandler){document.removeEventListener('keydown',keyHandler);keyHandler=null}overlay.classList.remove('hidden');overlay.innerHTML=`<section class="arcade-dialog gameover"><span class="edition">RONDE BELUM TUNTAS</span><h2>Game Over</h2><p>${reason} • Target ${count}/${quota}</p><p>Skor ${points} • Pelanggaran ${violations}</p><div class="row"><button id="retryRound">Ulang ronde</button><button class="quiet" id="backMenu">Menu kelas</button></div></section>`;$('retryRound').onclick=()=>{points=startPoints;mistakes=startMistakes;render()};$('backMenu').onclick=()=>showClass(grade);feedback('Jangan menyerah! Coba lagi ronde ini.')}
  function clear(){if(mode!=='playing')return;setMode('cleared');held=0;cancelAnimationFrame(frame);layer.innerHTML='';const bonus=lives*5;points+=bonus;update(count,quota);feedback('Target tuntas! Bonus '+bonus+' poin untuk nyawa tersisa.');checkpoint()}
  function loop(t){if(session!==stamp||!active)return;let dt=last?Math.min(.16,(t-last)/1000):0;last=t;
   if(mode==='ready'||mode==='paused'){frame=requestAnimationFrame(loop);return}
   if(mode==='countdown'){let prior=Math.ceil(countdown);countdown-=dt;const n=Math.ceil(countdown);if(n!==prior){if(n>0){overlay.innerHTML='<div class="countdown-number">'+n+'</div>';sound(true)}else{setMode('playing');overlay.classList.add('hidden');feedback('Mulai! Capai target tanpa kehilangan nyawa.');spawn=2;sound(true)}}frame=requestAnimationFrame(loop);return}
   if(mode!=='playing')return;
   elapsed+=dt;invincible=Math.max(0,invincible-dt);spawn+=dt;const period=isCatch?Math.max(.58,1.25-round*.16-grade*.05):Math.max(.76,1.55-round*.20-grade*.06);if(spawn>=period){spawn=0;add()}hud();
   if(!isCatch){if(jump){jump+=dt;if(jump>.9)jump=0}let y=jump?Math.sin(jump/.9*Math.PI)*30:0;player.style.bottom=(12+y)+'%';player.classList.toggle('jumping',!!jump)}else{if(held)targetX=Math.max(7,Math.min(93,targetX+held*113*dt));x+=Math.sign(targetX-x)*Math.min(Math.abs(targetX-x),135*dt);player.style.left=x+'%'}
   const ar=arena.getBoundingClientRect(),pr=player.getBoundingClientRect(),W=ar.width,H=ar.height;
   const bx=pr.left-ar.left,by=pr.top-ar.top,bw=pr.width,bh=pr.height;
   objs=objs.filter(o=>{const previousY=o.y;if(isCatch)o.y+=dt*(22+round*6+grade*2);else o.x-=dt*(27+round*7+grade*2);o.el.style.left=o.x+'%';o.el.style.top=o.y+'%';
    const cx=o.x/100*W,cy=o.y/100*H,r=o.size*.35;
    const collision=isCatch?(previousY/100*H<=by+bh*.34&&cy>=by+bh*.16&&cy<=by+bh*.55&&cx>bx+bw*.10&&cx<bx+bw*.90):(cx+r>bx+bw*.30&&cx-r<bx+bw*.70&&cy+r>by+bh*.10&&cy-r<by+bh*.96);
    if(collision){if(o.danger)hit(o);else collect(o);o.el.remove();return false}
    if(o.y>107||o.x<-10){o.el.remove();return false}return true});
   if(lives===0){gameOver('Nyawa habis');return}if(elapsed>=limit){gameOver('Waktu habis');return}if(count>=quota){clear();return}frame=requestAnimationFrame(loop)
  }
  frame=requestAnimationFrame(loop)
 }
 home();
})();
