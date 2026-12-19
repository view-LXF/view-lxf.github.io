(() => {
  const root = document.documentElement;
  const get = key => {
    try { return localStorage.getItem('beacon.' + key); } catch { return null; }
  };
  root.dataset.theme = get('theme') === 'day' ? 'day' : 'night';
  if (get('narrow') === '1') root.dataset.narrow = 'true';
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const navType = performance.getEntriesByType('navigation')[0]?.type;
  let entered = false;
  try {
    entered = sessionStorage.getItem('beacon.entered') === 'yes';
    sessionStorage.setItem('beacon.entered', 'yes');
  } catch {}
  if (get('intro') !== 'off' && !reduce && navType !== 'back_forward' && (!entered || navType === 'reload')) {
    root.classList.add('opening');
  }
})();
