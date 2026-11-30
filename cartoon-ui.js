/* Convert every game screen to original flat, articulated cartoon artwork. */
(()=>{
const originalHome=home;
const titles=['Kebun Buah Borneo','Arung Barito','Penjaga Rimba Kalimantan','Jembatan Kasih Rumah Betang','Puncak Hikmat Meratus','Misteri Rumah Betang'];
const copy=['Panen rambutan, durian dan manggis','Kemudikan jukung di Sungai Barito','Temukan orangutan, enggang dan bekantan','Gotong royong membangun jembatan','Daki kawasan Meratus dan temukan hikmat','Cari sandi dalam rumah betang'];
function art(i,hero=false){return `<div class="cartoon-scene scene" data-zone="${i}" style="--art:${Cartoon.url(i)}"><div class="artland"></div>${Cartoon.ambient(i,hero)}<div class="cloud cloud-one"></div><div class="cloud cloud-two"></div><div class="flutter">✦</div><div class="hero-toon hero-a">${Cartoon.dashboardAvatar(true,i===1,hero?"wave":"idle")}</div>${hero?'<div class="hero-toon hero-b">'+Cartoon.dashboardAvatar(false,false,"idle")+'</div>':''}<div class="scene-label">DUNIA ${i+1}</div></div>`}
home=function(){
 originalHome();
 const app=$('app');
 app.innerHTML=`<section class="cartoon-hero">${art(0,true)}<div class="hero-copy"><span class="edition">PETUALANGAN IMAN • KALIMANTAN</span><h1>PAK BORNEO<br><em>ADVENTURE</em></h1><p>Belajar, bermain, dan bertumbuh dalam iman.</p><button id="explore">Mulai petualangan</button><div class="hero-kpis"><span>6 dunia</span><span>18 misi</span><span>Kelas 1–6</span></div></div></section><section class="creator-card" aria-label="Pembuat aplikasi"><img class="creator-portrait" src="winda-karolina.webp" alt="Foto Winda Karolina, S.Pd.K" width="106" height="106"><div><span class="creator-label">PEMBUAT &amp; PENGEMBANG APLIKASI</span><h2>Winda Karolina, S.Pd.K</h2><p>Guru Pendidikan Agama Kristen &amp; Budi Pekerti</p><p><strong>SD Negeri 1 Tapen Raya</strong> • Kalimantan Tengah</p></div><div class="creator-seal" aria-hidden="true">✦</div></section><div class="map-title" id="map"><div><span class="edition">PETA EKSPEDISI</span><h2>Pilih dunia petualanganmu</h2></div><p>Setiap dunia punya tantangan tersendiri.</p></div><div class="character-select"><label for="character-choice">Pilih penjelajah</label><select id="character-choice"><option value="short">Perempuan • rambut pendek</option><option value="long">Perempuan • rambut panjang</option><option value="boy">Laki-laki • rambut pendek</option></select></div><div class="cartoon-cards">${titles.map((t,i)=>`<article class="toon-card">${art(i)}<div class="toon-card-body"><span class="grade-tag">KELAS ${i+1}</span><h3>${t}</h3><p>${copy[i]}</p><div class="card-meta">3 Misi • ${worlds[i][2]}</div><button data-world="${i}">Masuk dunia</button></div></article>`).join('')}</div>`;
 $('explore').onclick=()=>$('map').scrollIntoView({behavior:'smooth'}); $('character-choice').value=Cartoon.character();$('character-choice').onchange=e=>{Cartoon.selectCharacter(e.target.value);home();$('map').scrollIntoView({behavior:'instant'})};
 app.querySelectorAll('[data-world]').forEach(b=>b.onclick=()=>start(+b.dataset.world));
 window.scrollTo(0,0);
};
let currentArena;
function decorate(){
 const arena=$('arena');if(!arena||arena===currentArena)return;currentArena=arena;
 const m=document.querySelector('.expedition-top .badge')?.textContent.match(/KELAS (\d)/);if(!m)return;
 const g=+m[1]-1;
 arena.style.setProperty('--world',Cartoon.url(g));arena.classList.add('toon-arena','zone-'+g);
 const avatar=$('avatar');if(avatar){avatar.innerHTML=Cartoon.avatar(true,g===1);avatar.style.setProperty('--pic','none')} if(g===5){const child=document.createElement('div');child.className='room-child';child.innerHTML=Cartoon.avatar(true);arena.append(child)}
 const kid=$('bridgekid');if(kid){kid.innerHTML=Cartoon.avatar(true);kid.style.background='none'}
 const fx=document.createElement('div');fx.className='arena-effects';
 fx.innerHTML=g===1?'<i></i><i></i><i></i><i></i><i></i>':g===2?'<span>✦</span><span>✦</span><span>✦</span>':'<span>✦</span><span>✦</span>';
 arena.prepend(fx);
 if(g===4){const trail=document.createElement('div');trail.className='climb-trail';trail.innerHTML='<svg viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M10 80L27 78L57 56L87 34" stroke-dasharray="3 3" fill="none" stroke="#fff2b0" stroke-width="1.5" stroke-linecap="round"/></svg>';arena.prepend(trail)}
 if(g===0){const label=document.createElement('div');label.className='mission-emblem';label.textContent='PANEN BUAH';arena.append(label)}
 if(g===1){const label=document.createElement('div');label.className='mission-emblem';label.textContent='ARUS SUNGAI BARITO';arena.append(label)}
 if(g===2){const label=document.createElement('div');label.className='mission-emblem';label.textContent='JAGA HABITAT SATWA';arena.append(label)}
}
new MutationObserver(decorate).observe($('app'),{childList:true,subtree:true});
home();
})();
