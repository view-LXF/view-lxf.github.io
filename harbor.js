// A small original vector scene. The color tokens follow the chosen theme.
window.harbor = `
<div class="clock-label"><time id="clock" aria-label="本地时间"></time><span id="date"></span></div>
<svg class="coast" aria-hidden="true" viewBox="0 0 400 216" preserveAspectRatio="xMaxYMax slice">
  <defs>
    <linearGradient id="sky" x2="0" y2="1"><stop stop-color="var(--sky)"/><stop offset=".6" stop-color="var(--air)"/><stop offset=".79" stop-color="var(--horizon)"/></linearGradient>
    <linearGradient id="tide" x2="0" y2="1"><stop stop-color="var(--waves)"/><stop offset="1" stop-color="var(--deep)"/></linearGradient>
    <linearGradient id="beams"><stop stop-color="#defdf7" stop-opacity="0"/><stop offset=".64" stop-color="#c2ffe9" stop-opacity=".16"/><stop offset="1" stop-color="#feffdf" stop-opacity=".95"/></linearGradient>
    <radialGradient id="halo"><stop stop-color="#f8ffc5"/><stop offset=".22" stop-color="#b8ffda" stop-opacity=".6"/><stop offset="1" stop-color="#9cffe0" stop-opacity="0"/></radialGradient>
    <pattern id="stars" width="93" height="72" patternUnits="userSpaceOnUse"><path d="M8 23h2m54-3h1m-38 36h1m52-9h1" stroke="#fff" stroke-width="1.2"/><circle cx="56" cy="63" r="1.1" fill="#c5fff2"/></pattern>
    <pattern id="ripples" width="139" height="25" patternUnits="userSpaceOnUse"><path d="M3 18h18m4 0h8m20-11h25m3 0h3m-15 4h25m25-9h12m-22 21h17m-86-1h12" stroke="#bafff5" stroke-width="1.45" stroke-linecap="round" opacity=".55"/></pattern>
  </defs>
  <path fill="url(#sky)" d="M0 0h400v216H0z"/>
  <g class="sky-specks">
    <path d="M0 0h400v137H0z" fill="url(#stars)" opacity=".6"/>
    <g fill="#d9fffe"><path d="m228 21 1.6 4.4 4.4 1.6-4.4 1.5L228 33l-1.5-4.5L222 27l4.5-1.6zM372 74l1.4 3.5L377 79l-3.6 1.4L372 84l-1.4-3.6L367 79l3.6-1.5z"/></g>
  </g>
  <circle cx="353" cy="46" r="19" fill="#fff2be" class="sun-ball"/>
  <path class="moon-ball" fill="#c6fff6" d="M348 24a18 18 0 1 0 20 24 19 19 0 0 1-20-24Z"/>
  <g fill="var(--mist)" opacity=".48"><path d="m0 129 39-5h28l16-5 16-1 23-5h20l-10 5 25 1 32 7h25l13 3H0zM400 108h-66l16-5h13l23-7h14zM184 100h76l-12-4h-12l-6-3h-14l-8 4z"/></g>
  <g fill="none" stroke="var(--far)" stroke-width="2"><path d="M214 71q7-2 10 3 2-6 9-6m9 15q4-2 7 2 1-4 6-5m-63 5q4-1 6 2 2-4 6-5"/></g>
  <path d="M0 121l49 14 30-4 34 11 15-1 19 6 16 1 21-9 14 5 40-17 46 9 39-1 32-8 45-20v61H0z" fill="var(--hills)" opacity=".65"/>
  <path d="M0 134l54 8 11 5 48 5 22 9H0zm155 29 43-13 21-1 44-14 33 4 38-15 35 3 31-16v57H155z" fill="var(--far)" opacity=".84"/>
  <path d="M0 160h400v56H0z" fill="url(#tide)"/><path d="M0 160h400v56H0z" fill="url(#ripples)"/>
  <path d="M194 180h50l17-12 9-19 12-8 35-2 23 7 9-4 14 7 18-12 19-3v82H229l-20-6 16-10-34-3-25-9z" fill="var(--rock)"/>
  <path d="m172 185 65-8 19-15 23-21 48-4 14 10-28-2-34 4-17 17-10 17-46 1-13 6z" fill="var(--ridge)"/>
  <path d="m255 179 23-26-7 26-19 11m28-10 10-22 10 22-28 15m-62 4 30-13-14 12" fill="var(--hills)" opacity=".72"/>
  <path d="M316 190l7-22 50-29 27-7v84H241l24-16z" fill="var(--near)"/>
  <path d="m274 194 50-27 38-21 24 2 14-8v10l-30 8-6 8-28 4-18 17z" fill="var(--far)"/>
  <path d="M204 64 296 57 94 8z" fill="url(#beams)"/>
  <path d="M59 12 300 58 74 69Z" fill="url(#beams)"/>
  <g stroke="#133a44" stroke-width="1.4" stroke-linejoin="round">
    <path d="M279 142h40l-6-69h-27z" fill="#f8ffec"/>
    <path d="M302 73h11l6 69h-13z" fill="#77a59d" stroke="none"/>
    <path d="M284 92h31l1.6 18h-35z" fill="#f36b4d"/>
    <path d="M303 92h12l1.6 18H304z" fill="#b9453a" stroke="none"/>
    <path d="M279 65h40v6h-40zm9-17h22v17h-22zm-5 0 16-13 16 13Z" fill="#183640"/>
    <path d="M299 35V26m-19 39v-8h7m31 8v-8h-7" fill="none"/>
    <path d="M292 51h14v12h-14z" fill="#fff9a6"/>
    <path d="M294 83v-5h4v5zm-4 21v-6h4v6zm1 38v-12a4 4 0 0 1 8 0v12zm29-6v-13h21v13" fill="#17353c"/>
    <path d="M314 120h29v20h-27z" fill="#efeac5"/><path d="m310 123 8-11h19l12 11Z" fill="#da6351"/>
    <path d="M324 129h5v6h-5z" fill="#f8b661"/>
  </g>
  <circle cx="299" cy="57" r="31" fill="url(#halo)"/><circle cx="299" cy="57" r="5" fill="#fffdd6"/>
  <g fill="var(--near)"><path d="m369 143 12-26-6 1 12-28 13 29-5-1 6 21zm-26 5 11-25 11 25zm-9 2 6-15 8 16z"/></g>
  <path d="M0 204l27-8 24 4 9 7 26 4 18 5H0zM134 202l12-6 27 6z" fill="var(--near)"/>
  <path d="m74 174 9-15 1 15zm12-21v21h13z" fill="#f7ffec"/><path d="M72 176h30l-6 4H78z" fill="var(--rock)"/>
</svg>`;
