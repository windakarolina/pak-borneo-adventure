/* Illustrated character polish. Motion is driven by joints and small natural idle gestures. */
(()=>{
 const original=Cartoon.avatar;
 let serial=0;
 function polish(girl,boat){
  let markup=original(girl,boat);
  const id='illustration'+(++serial);
  const gradients=`<defs><linearGradient id="${id}-skin" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#ffd4a4"/><stop offset="1" stop-color="#db926d"/></linearGradient><linearGradient id="${id}-hair" x1="0" y1="0" x2=".8" y2="1"><stop stop-color="#5b4145"/><stop offset=".55" stop-color="#3a2c32"/><stop offset="1" stop-color="#2c252b"/></linearGradient><linearGradient id="${id}-uniform" x1="0" y1="0" x2=".65" y2="1"><stop stop-color="#fffcf5"/><stop offset="1" stop-color="#e0e9df"/></linearGradient><linearGradient id="${id}-red" x1="0" y1="0" x2=".85" y2="1"><stop stop-color="#f16b70"/><stop offset="1" stop-color="#bb3f51"/></linearGradient></defs>`;
  markup=markup.replace(/<svg[^>]*>/,m=>m+gradients)
    .replaceAll('fill="#eeb788"',`fill="url(#${id}-skin)"`)
    .replaceAll('fill="#f0bb8b"',`fill="url(#${id}-skin)"`)
    .replaceAll('fill="#413138"',`fill="url(#${id}-hair)"`)
    .replaceAll('fill="#402f34"',`fill="url(#${id}-hair)"`)
    .replaceAll('fill="#422d34"',`fill="url(#${id}-hair)"`)
    .replaceAll('fill="#3d2932"',`fill="url(#${id}-hair)"`)
    .replaceAll('fill="#fffaf0"',`fill="url(#${id}-uniform)"`)
    .replaceAll('fill="#fff9ec"',`fill="url(#${id}-uniform)"`)
    .replaceAll('fill="#db5358"',`fill="url(#${id}-red)"`)
    .replaceAll('fill="#da5357"',`fill="url(#${id}-red)"`)
    .replaceAll('fill="#dc5055"',`fill="url(#${id}-red)"`);
  markup=markup.replace(/(<ellipse cx="82" cy="50"[^>]*\/><ellipse cx="108" cy="50"[^>]*\/><circle cx="83" cy="48"[^>]*\/><circle cx="109" cy="48"[^>]*\/>)/,'<g class="expressive-eyes">$1</g>')
     .replace(/(<ellipse cx="83" cy="55"[^>]*\/><ellipse cx="117" cy="55"[^>]*\/><circle cx="84" cy="52"[^>]*\/><circle cx="118" cy="52"[^>]*\/>)/,'<g class="expressive-eyes">$1</g>');
  return markup;
 }
 Cartoon.avatar=polish;
 Cartoon.dashboardAvatar=(girl,boat,pose='idle')=>{
  let markup=polish(girl,boat);
  if(pose==='wave'&&!boat&&markup.includes('school-child')){
   markup=markup.replace(/<g class="arm right">[\s\S]*?<\/g>/,
    '<g class="greeting-arm"><path d="M122 94Q135 99 141 113" stroke="#ca906b" stroke-width="13" stroke-linecap="round" fill="none"/><path d="M122 94L131 102" stroke="#fffbed" stroke-width="17" stroke-linecap="round"/><g class="greeting-forearm"><path d="M141 113Q150 102 153 85" fill="none" stroke="#ca906b" stroke-width="12" stroke-linecap="round"/><path d="M153 85q-5-6-4-15l4 5 2-13 4 1 1 10 6-7 3 3-5 11q-5 9-11 5Z" fill="#eab282" stroke="#b77b60" stroke-width="1.5" stroke-linejoin="round"/></g></g>');
  }
  return markup;
 };
 Cartoon.ambient=(world,hero=false)=>{
  const bird=`<svg viewBox="0 0 110 62" aria-hidden="true"><path d="M37 30Q56 17 77 32L96 31 77 42Q50 52 31 39L12 45 24 29Z" fill="#263c38" stroke="#183b35" stroke-width="2"/><path d="M68 25Q80 12 88 26L102 28 87 37 71 35Z" fill="#ffd37b" stroke="#804c32" stroke-width="2"/><path d="M73 23Q82 11 90 22" stroke="#e6a444" stroke-width="5" stroke-linecap="round"/><path d="M53 35Q68 27 78 34L68 43Z" fill="#fff5d1"/><g class="bird-wing"><path d="M40 34Q28 4 7 5Q19 31 39 42Z" fill="#426051" stroke="#193c35" stroke-width="2"/><path d="M13 10Q27 17 36 33" stroke="#a6c2a5" stroke-width="2" fill="none"/></g><circle cx="80" cy="27" r="2" fill="#192d2c"/></svg>`;
  const butterfly=`<svg viewBox="0 0 64 56" aria-hidden="true"><g class="flutter-wing"><path d="M31 30Q3 1 3 25Q0 42 31 35Z" fill="#f5ae5c" stroke="#784b43" stroke-width="2"/><path d="M33 30Q61 1 61 25Q64 42 33 35Z" fill="#f5ae5c" stroke="#784b43" stroke-width="2"/></g><path d="M32 22v19M31 22l-6-8m8 8 6-8" stroke="#443b3d" stroke-width="2" fill="none" stroke-linecap="round"/></svg>`;
  const river=world===1?'<div class="ambient-wave aw-one"></div><div class="ambient-wave aw-two"></div><div class="ambient-wave aw-three"></div>':'';
  return `<div class="living-landscape" aria-hidden="true">${world===5?'':`<div class="forest-bird">${bird}</div>`}${river}${world===0||world===2||hero?`<div class="forest-butterfly">${butterfly}</div>`:''}<div class="dust-mote dm1"></div><div class="dust-mote dm2"></div><div class="dust-mote dm3"></div></div>`;
 };
})();
