// Keep existing links in the PDFs and shared lesson addresses working.
(() => {
  const id = location.hash.slice(1);
  location.replace('./#lesson/' + (/^[a-z0-9-]+$/.test(id) ? id : 'resume'));
})();
