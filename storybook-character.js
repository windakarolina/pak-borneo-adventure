/* Original 2D school illustrations, with a jointed character rig.
   Silhouettes, linework and uniform details are inspired by Indonesian school
   illustration conventions; no third-party image is embedded. */
(()=>{
 let sequence=0;
 const current=()=>Cartoon.character();
 const avatar=(girl=true,boat=false,pose='idle')=>{
  const kind=girl?current():'boy', isGirl=kind!=='boy', long=kind==='long';
  const uid='sb'+(++sequence), shade=(s)=>'url(#'+uid+'-'+s+')';
  const outline='#493c3a', skin=shade('skin'), hair=shade('hair'), shirt=shade('shirt'), red=shade('red');
  const face=`<g class="sb-head">
    ${isGirl?`<path d="${long?'M48 56Q42 16 85 9Q137 1 148 47L153 97Q161 127 143 141L122 127 105 133 72 127Q47 143 38 126Z':'M50 54Q39 16 82 9Q139-1 151 48L153 93Q150 113 135 117L117 106H85L62 116Q44 107 45 90Z'}" fill="${hair}" stroke="${outline}" stroke-width="2.7" stroke-linejoin="round"/>
    <path d="M57 64Q48 91 60 104M141 60Q150 91 138 105" fill="none" stroke="#77615b" stroke-width="2.7" stroke-linecap="round"/>`:`<path d="M53 55Q35 35 49 20L44 15Q62 15 67 8Q105-4 131 12L135 4 142 19Q155 23 159 36L152 34Q160 47 147 62L137 84 61 82Z" fill="${hair}" stroke="${outline}" stroke-width="2.7" stroke-linejoin="round"/>`}
    <path d="M59 63Q46 58 45 70Q44 84 61 85M140 64Q154 58 156 70Q156 83 139 86" fill="${skin}" stroke="#9f6d56" stroke-width="2.3"/>
    <path d="M51 70q6-4 8 7m91-7q-6-4-8 7" stroke="#c3886b" stroke-width="1.8" fill="none" stroke-linecap="round"/>
    <path d="M58 37Q69 17 100 17Q131 17 142 38L145 66Q145 88 126 101Q99 115 74 101Q55 88 55 66Z" fill="${skin}" stroke="${outline}" stroke-width="2.5"/>
    ${isGirl?`<path d="M54 60Q43 28 67 15Q90 1 118 13Q140 21 150 43L142 67Q134 55 128 44Q125 57 115 60Q106 53 101 37Q98 56 89 60Q74 54 75 39Q67 52 54 60Z" fill="${hair}" stroke="${outline}" stroke-width="2.7" stroke-linejoin="round"/>
    <path d="M69 22Q84 13 96 16M107 15Q130 21 139 40" stroke="#90756a" stroke-width="3.8" stroke-linecap="round" opacity=".65" fill="none"/>`:`<path d="M54 62Q39 34 56 19Q66 6 88 8Q105 2 122 13L129 10 140 20 151 28Q154 44 142 61L133 43Q122 56 107 58L115 46Q101 59 84 58L94 47Q77 59 61 60Z" fill="${hair}" stroke="${outline}" stroke-width="2.7" stroke-linejoin="round"/><path d="M61 26Q80 13 97 14M106 14Q132 19 142 35" fill="none" stroke="#90756a" stroke-width="3.8" stroke-linecap="round" opacity=".6"/>`}
    ${isGirl?`<g transform="translate(127 21) rotate(13)"><path d="M0 0Q9-11 17-7L16 9Q8 11 0 0Q-9 11-17 8L-16-8Q-6-11 0 0Z" fill="#6ab889" stroke="#365e48" stroke-width="2"/><ellipse rx="4" ry="5" fill="#86ca9c" stroke="#365e48" stroke-width="1.7"/></g>`:''}
    <path d="M67 63Q75 57 83 62M116 62Q124 57 132 63" stroke="#60413b" stroke-width="2.6" fill="none" stroke-linecap="round"/>
    <g class="sb-eyes">
     <path d="M68 73Q75 64 85 71Q87 79 77 83Q68 84 68 73Z M115 71Q125 64 132 73Q132 84 123 83Q113 79 115 71Z" fill="#fffbf3" stroke="#6c4a3d" stroke-width="1.6"/>
     <ellipse cx="78" cy="75" rx="6.1" ry="7.3" fill="#50342f"/><ellipse cx="122" cy="75" rx="6.1" ry="7.3" fill="#50342f"/>
     <ellipse cx="79.5" cy="72.2" rx="2" ry="2.5" fill="#fff9ef"/><ellipse cx="123.5" cy="72.2" rx="2" ry="2.5" fill="#fff9ef"/>
     <path d="M69 71l-4-2m66 2 4-2" stroke="#6c4a3d" stroke-width="${isGirl?1.8:0}" stroke-linecap="round"/>
    </g>
    <ellipse cx="65" cy="85" rx="8" ry="3.7" fill="#ed9888" opacity=".54"/><ellipse cx="135" cy="85" rx="8" ry="3.7" fill="#ed9888" opacity=".54"/>
    <path d="M97 82q4 3 6 0" stroke="#bb856b" stroke-width="1.8" fill="none" stroke-linecap="round"/>
    <path d="M87 91Q100 101 113 91" stroke="#854e48" stroke-width="2.4" fill="none" stroke-linecap="round"/>
    </g>`;
  const leg=(side)=>{
   const x=side==='left'?79:121;
   return `<g class="sb-leg sb-${side}" style="--joint-x:${x}px;--joint-y:177px">
    <path d="M${x-10} 173L${x+10} 173Q${x+11} 186 ${x+8} 208L${x+8} 218H${x-9}L${x-10} 199Z" fill="${skin}" stroke="${outline}" stroke-width="2.1" stroke-linejoin="round"/>
    <path d="M${x-9} 202Q${x} 205 ${x+8} 202L${x+8} 221H${x-10}Z" fill="#fff9eb" stroke="${outline}" stroke-width="2"/>
    <path d="M${x-9} 207h18" stroke="#c4d0c2" stroke-width="1.6"/>
    <path d="M${x-10} 219Q${x-10} 214 ${x} 214Q${x+9} 214 ${x+10} 224L${x+16} 232Q${x+20} 242 ${x+1} 244Q${x-18} 244 ${x-20} 236Q${x-21} 229 ${x-10} 219Z" fill="#3d4444" stroke="#373635" stroke-width="2.6"/>
    <path d="M${x-17} 237Q${x} 243 ${x+17} 235" stroke="#f0e2cf" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M${x-6} 221h12m-13 4h14m-14 4h14" stroke="#e8e2d3" stroke-width="2.1" stroke-linecap="round"/>
    </g>`;
  };
  const arm=(side)=>{
    const left=side==='left',shoulder=left?70:130, elbow=left?57:143, hand=left?58:142, d=left?-1:1, waving=pose==='wave'&&!left&&!boat;
    return `<g class="sb-arm sb-${side} ${waving?'sb-wave':''}" style="--joint-x:${shoulder}px;--joint-y:120px">
     <path d="M${shoulder} 119Q${elbow} 120 ${elbow-5*d} 145L${elbow+6*d} 148Q${elbow+12*d} 133 ${shoulder+8*d} 128Z" fill="${skin}" stroke="${outline}" stroke-width="2.1" stroke-linejoin="round"/>
     <g class="sb-forearm" style="--joint-x:${elbow}px;--joint-y:142px">
     <path d="M${elbow-5*d} 141Q${elbow-6*d} 155 ${hand-6*d} 164L${hand-8*d} 171Q${hand-9*d} 176 ${hand-5*d} 177L${hand-2*d} 171Q${hand-3*d} 181 ${hand+1*d} 181Q${hand+4*d} 180 ${hand+4*d} 173L${hand+7*d} 178Q${hand+11*d} 176 ${hand+9*d} 169Q${hand+12*d} 164 ${hand+7*d} 157L${elbow+6*d} 141Z" fill="${skin}" stroke="${outline}" stroke-width="2" stroke-linejoin="round"/>
     <path d="M${hand+4*d} 166l${3*d} 6 M${hand-1*d} 165l${3*d} 8" stroke="#bd7f66" stroke-width="1.2" fill="none" stroke-linecap="round"/>
     </g>
     <path d="M${shoulder} 113Q${elbow} 112 ${elbow-8*d} 131L${elbow+10*d} 139L${shoulder+11*d} 124Z" fill="${shirt}" stroke="${outline}" stroke-width="2.4" stroke-linejoin="round"/>
     <path d="M${elbow-6*d} 131l${15*d} 6" stroke="#c8cfc4" stroke-width="1.6" fill="none"/>
    </g>`;
  };
  return `<svg class="toon storybook-child ${boat?'sb-boat':''} ${pose==='wave'?'sb-greeting':''}" viewBox="0 0 200 256" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
   <defs><linearGradient id="${uid}-skin" x1=".1" y1="0" x2=".8" y2="1"><stop stop-color="#ffdbb7"/><stop offset="1" stop-color="#efb18c"/></linearGradient><linearGradient id="${uid}-hair" x1="0" y1="0" x2=".8" y2="1"><stop stop-color="#6a483d"/><stop offset="1" stop-color="#463330"/></linearGradient><linearGradient id="${uid}-shirt" x1="0" y1="0" x2=".8" y2="1"><stop stop-color="#fffefa"/><stop offset="1" stop-color="#e7ece4"/></linearGradient><linearGradient id="${uid}-red" x1="0" y1="0" x2=".9" y2="1"><stop stop-color="#f16e73"/><stop offset="1" stop-color="#c64b56"/></linearGradient></defs>
   <ellipse cx="100" cy="247" rx="57" ry="6" fill="#17392c" opacity=".18"/>
   ${boat?'<g class="sb-hull"><path d="M7 199Q99 231 193 199L169 239Q100 249 31 239Z" fill="#a8764f" stroke="#5f4537" stroke-width="3.6" stroke-linejoin="round"/><path d="M17 210Q100 237 183 210" stroke="#f3d198" stroke-width="5" fill="none"/><path d="M38 231Q100 240 162 231" stroke="#75513c" stroke-width="3" fill="none"/></g>':''}
   <g transform="${boat?'translate(25 58) scale(.75)':'translate(0 0)'}">
    <g class="sb-figure">
     ${boat?'':leg('left')+leg('right')}
     <g class="sb-upper">
      <path d="M76 111Q52 106 48 134L51 167Q56 177 77 168L124 168Q145 177 151 165L151 133Q147 104 123 111Z" fill="#4aafa4" stroke="#365e58" stroke-width="3"/>
      <path d="M53 145q-1 19 5 23m89-23q0 19-5 23" fill="none" stroke="#95d5bd" stroke-width="3" stroke-linecap="round"/>
      <path d="M88 99L87 111 100 121 113 111 112 99Z" fill="${skin}" stroke="#9f6d56" stroke-width="2.1"/>
      ${arm('left')}${arm('right')}
      <path d="M73 112Q85 106 91 109L100 120 109 109Q117 106 129 112L133 165Q101 175 67 165Z" fill="${shirt}" stroke="${outline}" stroke-width="2.7" stroke-linejoin="round"/>
      <path d="M100 120V164" stroke="#c7d4ca" stroke-width="1.6"/>
      <path d="M89 109l11 11-9 11-12-16m32-6-11 11 9 11 12-16" fill="#fffefa" stroke="${outline}" stroke-width="1.8" stroke-linejoin="round"/>
      <path d="M96 120l4-3 4 3-1 7 2 26-5 7-5-7 2-26Z" fill="${red}" stroke="#923c42" stroke-width="1.7" stroke-linejoin="round"/>
      <path d="M77 110Q70 119 71 137L74 146M123 110Q130 120 129 137L127 146" stroke="#326e69" stroke-width="11" fill="none" stroke-linecap="round"/>
      <path d="M77 110Q70 119 71 137L74 146M123 110Q130 120 129 137L127 146" stroke="#7ad0bd" stroke-width="6" fill="none" stroke-linecap="round"/>
      <rect x="113" y="137" width="10" height="9" rx="2" fill="#f4eddc" stroke="#9c7f64" stroke-width="1.2"/><path d="M116 140h4m-3 2h2" stroke="#b96262" stroke-width="1.1"/>
      ${isGirl?`<path d="M70 164Q100 171 130 164L144 193Q100 207 56 193Z" fill="${red}" stroke="${outline}" stroke-width="2.7" stroke-linejoin="round"/><path d="M81 169l-8 29m18-27-3 31m17-31 3 31m12-33 8 29" stroke="#a74450" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M67 190Q100 202 133 190" stroke="#f39291" stroke-width="1.8" fill="none"/>`:`<path d="M69 164Q100 172 131 164L135 193Q124 199 105 196L100 180 95 196Q77 199 65 193Z" fill="${red}" stroke="${outline}" stroke-width="2.7" stroke-linejoin="round"/><path d="M100 173v9M71 176q8 2 14-5m44 5q-8 2-14-5" stroke="#a74450" stroke-width="2" fill="none" stroke-linecap="round"/>`}
      <path d="M70 164Q100 170 130 164L130 169Q100 175 70 169Z" fill="#51413b" stroke="#493c36" stroke-width="1.4"/><rect x="96" y="165" width="8" height="6" rx="1" fill="#bfc2b0" stroke="#645b4c" stroke-width="1"/>
      ${face}
     </g>
    </g>
   </g>
   ${boat?`<g class="sb-oar"><path d="M151 125L49 237" stroke="#75503b" stroke-width="7" stroke-linecap="round"/><path d="M50 222L27 244Q22 251 32 253L67 230Z" fill="#eec17b" stroke="#75503b" stroke-width="2.9" stroke-linejoin="round"/></g>`:''}
  </svg>`;
 };
 Cartoon.avatar=(girl=true,boat=false)=>avatar(girl,boat,'idle');
 Cartoon.dashboardAvatar=(girl,boat,pose='idle')=>avatar(girl,boat,pose);
})();
