try {
  if (localStorage.getItem('beacon.theme') === 'night') {
    document.documentElement.dataset.theme = 'night';
  }
} catch { /* Private browsing may disable persistent storage. */ }
