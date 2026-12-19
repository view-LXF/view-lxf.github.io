// A small, two-ink coastal print. All colours follow the current paper and ink.
(() => {
  'use strict';
  const scene=document.querySelector('.etch');
  let seed=1521;
  const random=()=>((seed=seed*16807%2147483647)-1)/2147483646;
  const round=n=>Math.round(10*n)/10;
  function sea(){
    let d='';
    for(let i=0;i<162;i++){
      const y=159+random()**1.75*44;
      const x=(y-154)*3.4+random()*(509-(y-154)*3);
      if(y>186 && x<245 && random()>.4)continue;
      const w=(2+random()**2*32)*(1+(y-159)/130);
      d+='M'+round(x)+' '+round(y)+'q'+round(.34*w)+' '+round(random()*2-1.3)+' '+round(w)+' '+round(random()-.5);
    }
    return d;
  }
  function trees(){
    let g='';
    for(const [x,y,h] of [[540,168,14],[532,164,22],[526,162,29],[519,158,41],[511,156,33],[504,154,35],[499,152,23],[491,150,30],[484,148,17],[476,146,20],[469,144,12],[351,150,15],[346,149,20],[341,151,13],[336,151,23],[329,153,13],[322,155,12],[313,157,9]]){
      let d='M'+x+' '+y+'l-1 -'+h+' ';
      for(let k=1;k<11;k++){
        const w=round(h*(.03+.015*k));
        const at=round(y-h+k*h/12);
        const r=round(h/12+random()*2);
        d+='M'+x+' '+at+'l-'+w+' '+r+' '+round(w*.72)+' -'+round(r*.4)+'L'+x+' '+round(at+2*r)+'l'+w+' -'+r+'Z';
      }
      g+='<path d="'+d+'"/>';
    }
    return g;
  }
  scene.innerHTML=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 610 218" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
    <defs>
      <pattern id="shade" patternUnits="userSpaceOnUse" width="2.8" height="3.3" patternTransform="rotate(29)">
        <path stroke-width=".85" d="M1 0v3.3"/>
      </pattern>
      <pattern id="strata" patternUnits="userSpaceOnUse" width="3" height="2.8" patternTransform="rotate(64)">
        <path stroke-width="1.25" d="M1 0v3"/>
      </pattern>
    </defs>
    <circle cx="342" cy="86" r="55" fill="var(--sun)" stroke="none"/>
    <g stroke="var(--bg)" stroke-width="1.6">
      <path d="M271 110h40m-30 4h47m-29 7h16m-5 0h31M300 130h29m-22 3h47m-38 3h19"/>
    </g>
    <g stroke-width="1.1" opacity=".73">
      <path d="M16 157.5h60m8 0h169m5 0h58m193 0h79"/>
      <path stroke-width=".65" d="M40 155h82m-56-1.5h28m59 1h15m13 .6h36M79 149l14-1 7 2 14-4 8 1 5-2 14 6 11 1 9 3m-52-2h37m83 0 19-4 8-5 9 1 17-7 6 2 8-3 8 4 9-1 28 8m-98 4h62m-43-3h39m-29-3h18m-4-3h7M535 152l15-.4 3-2 7 .5 9 3 12 1"/>
    </g>
    <g stroke-width=".9">
      <path opacity=".73" d="${sea()}"/>
      <path stroke-width="1.4" d="M103 168h53m-20 7h46m-6 9h58m-1 7h20m-65-1h26m44-5h17m-17 11h53m-16 5h21m7 3h32m47-2h68m-29-6h66m29-4h17m-3-7h33"/>
    </g>
    <g transform="translate(176 128)" stroke-width="1.1">
      <path fill="currentColor" d="M-12 28h32l-6 4H-7zM2 0v25h-13z"/>
      <path fill="var(--bg)" d="M5 5l12 19H5zM2.5-1v28M-6 35H9m-5 2h10"/>
    </g>
    <g fill="currentColor" stroke-width=".65">
      <path d="M169 77q8-2 14 2 5-7 15-7-10 2-14 10-5-5-15-5zm45-17q7-2 12 3 6-4 13-1-8-1-13 3-5-5-12-5zm28 26q4-1 8 1 2-4 8-5-6 3-7.5 7-4-3-8.5-3zM121 101q5-1 9 2 4-4 9-4-6 2-9 6-4-4-9-4z"/>
    </g>
    <g fill="currentColor" stroke-width=".95">${trees()}</g>
    <g stroke-width="1.35">
      <path fill="var(--bg)" d="M355 148v-26l22-16 31 3 16 13v24zm67-6v-17l15-11 20 1 12 12v18z"/>
      <path fill="currentColor" d="M349 123l27-19 32 1 18 18-35-1-14-13-22 14zm66 3 20-14h22l17 15h-25l-13-12-15 12z"/>
      <path fill="url(#shade)" d="M391 122h32v25h-32zm58 5h20v18h-20z"/>
      <path d="M362 121v22m-6-17h28m37 3h22m4-15v-7h5v8m-18 7v3"/>
      <path fill="currentColor" d="M366 131h5v9h-5zm12 0h5v12h-5zm52 2h5v8h-5zm25-1h4v6h-4z"/>
    </g>
    <!-- Lantern, gallery and tapered masonry -->
    <g stroke-width="1.5">
      <path fill="var(--bg)" d="M385 145l10-89h19l11 90z"/>
      <path fill="url(#shade)" d="M405 143l3-84h6l11 87z" stroke="none"/>
      <path fill="currentColor" d="M390 55h29l-4 8h-21zM392 38q0-4 12-10 11 4 13 10z"/>
      <path d="M404 28V17m-2 6h4m-17 16h31M397 40v11m14-11v11m-18 0V39h22v12m-29 2h36m-34 1v-7h33v7m-26 7h19m-20 4h21"/>
      <path d="M401 49v-7h6v7z" fill="var(--sun)" stroke="none"/>
      <path fill="currentColor" d="M392 80q11 2 25 0l2 14q-14 2-29 0zM389 112q15 2 32 0l2 13q-19 2-35 0zM399 69h3v6h-3zm-2 32h4v7h-4zm1 43v-11q3-5 7 0v11z"/>
      <path stroke-width=".8" d="M410 67l6 11m-7-4 4 5m-2 17 8 15m-9-10 6 10m-2-15 5 9m-10 0 3 6m0 16 9 15m-11-11 6 11m-6-5 3 5m3-15 7 13m-3-13 3 5"/>
    </g>
    <g stroke-width="1.2">
      <path fill="var(--bg)" d="M245 174l15-4 8-7 16-1 10-5 15 1 11-7 30-3 14-5 11 1 11-4 39 2 13-3 23 4 6-2 13 4 13 1 8 5 16 1 12 9 9 2 10 7 18 1 15 8-66 4-12 5-41-1-15 4-43-1-60-6-14-7-23-2-17 1z"/>
      <path fill="url(#strata)" d="M257 171l28-6 23-3 14-9 26-3 15-5 25-3-11 5-18 4-6 4-26 7-23 5-14 5zm95-8 25-14 30-6 18 3-20 4-28 11-35 4zm113-19 28 4 25 7 13 9 19 9-11 3-44-14-32-5z"/>
      <path fill="currentColor" d="M252 174l16-3 13-5 13 2 12-3-14 5-7 4zm46-2 16-7 10-1 10-7 15-2-8 7 12-2-11 7-12 1-11 7zm43-2 31-8 17-10 22-3-17 5-10 8-12 6 15-2 21-10 28-7-12 11-17 4-12 8-8 8-33 1 4-6zm55 8 12-10 24-5 18-7 8-11 25 7-12 3 18 6-36 8-16 11-28 3zm51 3 13-9 34-8 10-1 6 5 11 3-8 6 19-7 25 4 18 5-69 1-9 5-24-2-26 5-19-1z"/>
      <path d="M255 176h34m7 2h38m-14 2h27m-8 4h34m-12 3h42m-22 3h57m-46 3h27m19-1h29m6-2h46m-15-3h24m6-3h18m-101-34-16 5m3-7-8 3m-87 7 11-4m-42 10 9-5 5 1"/>
      <path stroke="var(--bg)" stroke-width="1.05" d="M308 172l16-4 11-7m-4 4 8-2m-10 4-11 7m31-3 19-5 13-7m-21 15 17-6m-16 10 22-8m25-9 16-5m-11 7-15 5m-41 12 68-2m-13-5 22-8m-34 13 28-6 26-16m-12 14 14-10 22-3m-54 25 29-4 21-9m-28 13 24-9 23-5m-50 17 57-10m-87 3 40-14 20-3m-4 17 31-8m-20 10 16-6m6 2 11-3m6 3h22"/>
      <path fill="currentColor" d="M279 185l12-4 10 1 6 4zm-48-11 8-4 7 3zm101 19 7-3 18 1 7 3zm192-6 9-4 11 3zm47-5 12-2 8 3z"/>
      <path d="M236 177h24m63 19h43m-15 4h42m-10-4h18m40-1h28m49-6h41m4-3h29"/>
    </g>
  </svg>`;
})();
