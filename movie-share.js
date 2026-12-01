(() => {
  const dialog = document.getElementById('movie-share');
  const field = document.getElementById('movie-share-url');
  const status = document.getElementById('movie-share-status');

  async function copyLink() {
    const link = field.value;
    try {
      await navigator.clipboard.writeText(link);
      if (link === field.value) status.textContent = 'Image download started. Movie link copied.';
    } catch {
      if (link !== field.value || !dialog.open) return;
      field.focus();
      field.select();
      status.textContent = 'Image download started. Select and copy the link, or choose an app below.';
    }
  }

  document.getElementById('movie-share-copy').addEventListener('click', copyLink);

  window.cinevoxaShareCard = (encoded, filename, link) => {
    const bytes = Uint8Array.from(atob(encoded), char => char.charCodeAt(0));
    const downloadUrl = URL.createObjectURL(new Blob([bytes], {type: 'image/png'}));
    const anchor = document.createElement('a');
    anchor.href = downloadUrl;
    anchor.download = filename;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    setTimeout(() => URL.revokeObjectURL(downloadUrl), 60000);

    field.value = link;
    document.getElementById('movie-share-whatsapp').href = 'https://wa.me/?text=' + encodeURIComponent(link);
    document.getElementById('movie-share-email').href = 'mailto:?subject=Cinevoxa%20movie&body=' + encodeURIComponent(link);
    status.textContent = 'Image download started.';
    if (!dialog.open) dialog.showModal();
    copyLink();
  };
})();
