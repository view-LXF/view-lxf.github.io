(() => {
  const root = document.documentElement;
  function play() {
    if (document.getElementById('splash')) return;
    const splash = document.createElement('div');
    splash.id = 'splash';
    splash.innerHTML = `
      <div class="signal" aria-hidden="true">
        <div class="radar"></div><div class="sweep"></div>
        <svg viewBox="0 0 160 134" class="station">
          <path class="waves" d="M5 114q12-5 24 0t24 0 24 0 24 0 24 0 24 0M39 125h18m13 0h33m9 0h8" stroke="currentColor" fill="none" stroke-linecap="round" stroke-width="3.5"/>
          <g class="tower" fill="currentColor">
            <path d="M78 9h4v9l21 13H57l21-13zM63 36h5v15h-5zm29 0h5v15h-5zM54 53h52v5H54zM65 63h30l7 38h6v5H52v-5h6zM77 77v13h6V77z" fill-rule="evenodd"/>
            <path d="M34 34l23 7v5l-23 7zm92 0-23 7v5l23 7z" opacity=".65"/>
          </g>
          <circle cx="80" cy="43" r="6.5" class="lamp"/>
        </svg>
        <div class="flare"></div>
      </div>
      <div class="signal-name">网安灯塔</div>
      <button type="button" id="skip">跳过 <kbd>Esc</kbd></button>`;
    root.classList.add('opening');
    document.body.prepend(splash);
    const stop = () => {
      clearTimeout(timer);
      document.removeEventListener('keydown', keydown, true);
      window.removeEventListener('pagehide', stop);
      root.classList.remove('opening');
      splash.remove();
    };
    const keydown = e => {
      if (e.key === 'Escape') e.preventDefault();
      stop();
    };
    const timer = setTimeout(stop, 1620);
    splash.addEventListener('click', stop);
    document.addEventListener('keydown', keydown, true);
    window.addEventListener('pagehide', stop);
  }
  window.playIntro = play;
  if (root.classList.contains('opening')) play();
})();
