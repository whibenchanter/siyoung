const dialog = document.querySelector('.video-dialog');
const video = dialog.querySelector('video');
const title = dialog.querySelector('#dialog-title');
let previousFocus;

document.querySelectorAll('[data-video]').forEach((button) => {
  button.addEventListener('click', () => {
    previousFocus = button;
    title.textContent = button.dataset.title + ' 영상';
    video.src = button.dataset.video;
    dialog.showModal();
    video.play().catch(() => {});
  });
});
dialog.querySelector('.close-dialog').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', (event) => {
  if (event.target === dialog) dialog.close();
});
dialog.addEventListener('close', () => {
  video.pause();
  video.removeAttribute('src');
  video.load();
  previousFocus?.focus();
});
