const dialog = document.querySelector('.viewer');
const stage = dialog.querySelector('.view-stage');
const image = new Image();
const zoom = dialog.querySelector('input');
const output = dialog.querySelector('output');
let trigger;

function resize() {
  const ratio = Number(zoom.value);
  image.style.width = ratio * 100 + '%';
  output.value = ratio.toFixed(1) + '×';
}

for (const link of document.querySelectorAll('[data-view]')) {
  link.addEventListener('click', (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    trigger = link;
    image.src = link.href;
    stage.replaceChildren(image);
    image.alt = link.dataset.alt;
    dialog.querySelector('h2').textContent = link.dataset.view;
    zoom.value = 1;
    resize();
    dialog.showModal();
    stage.scrollTo(0, 0);
  });
}
zoom.addEventListener('input', resize);
dialog.querySelector('[data-close]').addEventListener('click', () => dialog.close());
dialog.addEventListener('close', () => trigger?.focus());
