const dialog = document.querySelector('.video-dialog');
const stage = dialog.querySelector('.video-stage');
const title = dialog.querySelector('#dialog-title');
const watchLink = dialog.querySelector('.watch-youtube');
let opener;

for (const preview of document.querySelectorAll('.work-preview')) {
  preview.addEventListener('click', (event) => {
    const id = preview.dataset.youtube;
    if (id && (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey ||
      !['http:', 'https:'].includes(location.protocol))) return;

    event.preventDefault();
    opener = preview;
    title.textContent = preview.dataset.title;
    dialog.classList.toggle('vertical-video', preview.hasAttribute('data-short'));
    watchLink.hidden = !id;
    dialog.showModal();

    if (id) {
      const frame = document.createElement('iframe');
      frame.title = title.textContent + ' 유튜브 플레이어';
      frame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen; web-share';
      frame.allowFullscreen = true;
      frame.referrerPolicy = 'strict-origin-when-cross-origin';
      frame.src = 'https://www.youtube.com/embed/' + id + '?autoplay=1&playsinline=1&rel=0';
      watchLink.href = preview.href;
      stage.replaceChildren(frame);
    } else {
      const video = document.createElement('video');
      video.controls = true;
      video.playsInline = true;
      video.src = preview.dataset.video;
      stage.replaceChildren(video);
      video.play().catch(() => {});
    }
  });
}

dialog.querySelector('.close-dialog').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', (event) => {
  if (event.target === dialog) dialog.close();
});
dialog.addEventListener('close', () => {
  stage.replaceChildren();
  watchLink.removeAttribute('href');
  opener?.focus({ preventScroll: true });
});
