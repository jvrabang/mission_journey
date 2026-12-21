const photoPage = document.getElementById('mission-letters-preview');
const photoLinks = photoPage.querySelectorAll('.companion-photo, .baptism-photo');
const preview = document.createElement('div');
const previewImage = document.createElement('img');
let activeLink = null;

preview.className = 'photo-preview';
preview.hidden = true;
preview.setAttribute('aria-hidden', 'true');
previewImage.alt = '';
preview.append(previewImage);
photoPage.append(preview);

function positionPreview() {
  if (!activeLink || !previewImage.complete || !previewImage.naturalWidth) return;

  const edge = 12;
  const gap = 12;
  const frame = 2;
  const viewportWidth = document.documentElement.clientWidth;
  const viewportHeight = document.documentElement.clientHeight;
  const rect = activeLink.getBoundingClientRect();
  if (rect.bottom <= 0 || rect.top >= viewportHeight ||
      rect.right <= 0 || rect.left >= viewportWidth) {
    preview.hidden = true;
    return;
  }

  const ratio = previewImage.naturalWidth / previewImage.naturalHeight;
  const heightLimit = Math.min(440, viewportHeight * 0.68);
  const preferredWidth = Math.min(440, heightLimit * ratio + frame);
  const roomRight = viewportWidth - rect.right - gap - edge;
  const roomLeft = rect.left - gap - edge;
  const placeRight = roomRight >= preferredWidth || roomRight >= roomLeft;
  const sideRoom = placeRight ? roomRight : roomLeft;

  let width;
  let left;
  let top;
  if (sideRoom >= Math.min(preferredWidth, 170)) {
    width = Math.min(preferredWidth, sideRoom);
    const height = (width - frame) / ratio + frame;
    left = placeRight ? rect.right + gap : rect.left - gap - width;
    top = Math.min(Math.max(edge, rect.top), viewportHeight - height - edge);
  } else {
    const below = viewportHeight - rect.bottom - gap - edge;
    const above = rect.top - gap - edge;
    const placeBelow = below >= above;
    const verticalRoom = placeBelow ? below : above;
    width = Math.min(preferredWidth, viewportWidth - 2 * edge, (verticalRoom - frame) * ratio + frame);
    const height = (width - frame) / ratio + frame;
    left = Math.min(Math.max(edge, rect.left), viewportWidth - width - edge);
    top = placeBelow ? rect.bottom + gap : rect.top - gap - height;
  }

  preview.style.width = `${width}px`;
  preview.style.left = `${left}px`;
  preview.style.top = `${top}px`;
  preview.hidden = false;
}

function openPreview(link) {
  const thumbnail = link.querySelector('img');
  const source = thumbnail.currentSrc || thumbnail.src;
  activeLink = link;

  if (previewImage.src !== source) {
    preview.hidden = true;
    previewImage.src = source;
  }
  positionPreview();
}

function closePreview(link = activeLink) {
  if (activeLink !== link) return;
  activeLink = null;
  preview.hidden = true;
}

previewImage.addEventListener('load', positionPreview);
previewImage.addEventListener('error', () => closePreview());
window.addEventListener('resize', positionPreview);
window.addEventListener('scroll', positionPreview, { capture: true, passive: true });
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closePreview();
});

for (const link of photoLinks) {
  link.addEventListener('pointerenter', (event) => {
    if (event.pointerType === 'mouse' || event.pointerType === 'pen') openPreview(link);
  });
  link.addEventListener('pointerleave', () => {
    if (!link.matches(':focus-visible')) closePreview(link);
  });
  link.addEventListener('focus', () => {
    if (link.matches(':focus-visible')) openPreview(link);
  });
  link.addEventListener('blur', () => {
    if (!link.matches(':hover')) closePreview(link);
  });
}
