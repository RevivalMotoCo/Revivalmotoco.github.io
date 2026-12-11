(() => {
  const viewer=document.getElementById('image-viewer');
  if (!viewer || typeof viewer.showModal !== 'function') return;
  const big=viewer.querySelector('img');
  for (const b of document.querySelectorAll('.photo-open')) b.addEventListener('click', () => {
    const thumb=b.querySelector('img');
    big.src=thumb.currentSrc||thumb.src; big.alt=thumb.alt; viewer.showModal();
  });
  document.getElementById('close-viewer').addEventListener('click',()=>viewer.close());
  viewer.addEventListener('click',e=>{if(e.target===viewer)viewer.close();});
})();
