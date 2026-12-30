const viewer = document.querySelector('#viewer');
const video = document.querySelector('#player');
const about = document.querySelector('#philosophy');

document.querySelector('#about').addEventListener('click', () => about.showModal());
document.querySelectorAll('[data-play]').forEach(link => {
  link.addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey || !viewer.showModal) return;
    event.preventDefault();
    if (about.open) about.close();
    viewer.showModal();
    viewer.scrollTop = 0;
    if (video.ended) video.currentTime = 0;
    video.play().catch(() => { /* Native controls and the direct MP4 link remain available. */ });
  });
});
viewer.addEventListener('close', () => video.pause());
document.querySelectorAll('dialog').forEach(dialog => {
  dialog.querySelector('.close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const box = dialog.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right ||
        event.clientY < box.top || event.clientY > box.bottom) dialog.close();
  });
});
