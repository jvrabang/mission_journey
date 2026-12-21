const letters = [
  {
    id: 'illorin',
    sender: 'Elder James Kyle B. Illorin',
    points: [[66, 551], [1251, 558], [1249, 1390], [58, 1379]],
  },
  {
    id: 'gomez',
    sender: 'Elder Lehi O. Gomez',
    points: [[226, 374], [930, 362], [958, 1358], [245, 1384]],
  },
  {
    id: 'gatchalian',
    sender: 'Elder Kevin I. Gatchalian',
    points: [[126, 542], [1234, 567], [1217, 1332], [105, 1309]],
  },
  {
    id: 'feliciano',
    sender: 'Elder Adonis V. Feliciano',
    points: [[62, 65], [552, 48], [1127, 61], [1124, 1685], [41, 1683]],
  },
];

const scrapbook = document.querySelector('.received-scrapbook');
const dialog = document.querySelector('.received-dialog');
const dialogBody = document.querySelector('.received-dialog-body');
const dialogTitle = document.getElementById('received-dialog-title');

function scan(letter) {
  const imageWidth = 1350;
  const imageHeight = 1800;
  const xs = letter.points.map(([x]) => x);
  const ys = letter.points.map(([, y]) => y);
  const left = Math.min(...xs);
  const top = Math.min(...ys);
  const width = Math.max(...xs) - left;
  const height = Math.max(...ys) - top;
  const polygon = letter.points
    .map(([x, y]) => `${100 * x / imageWidth}% ${100 * y / imageHeight}%`)
    .join(', ');
  const frame = document.createElement('span');
  frame.className = 'received-scan';
  frame.dataset.shape = width < height ? 'portrait' : 'landscape';
  frame.style.setProperty('--sheet-ratio', width / height);
  frame.style.setProperty('--image-left', `${-100 * left / width}%`);
  frame.style.setProperty('--image-top', `${-100 * top / height}%`);
  frame.style.setProperty('--image-width', `${100 * imageWidth / width}%`);
  frame.style.setProperty('--sheet-outline', `polygon(${polygon})`);
  const image = document.createElement('img');
  image.src = `received-letter-scans/${letter.id}.jpg`;
  image.alt = `Handwritten letter from ${letter.sender}`;
  image.decoding = 'async';
  frame.append(image);
  return frame;
}

for (const letter of letters) {
  const item = document.createElement('li');
  const mount = document.createElement('button');
  const paper = scan(letter);
  mount.className = 'received-mount';
  mount.type = 'button';
  mount.dataset.shape = paper.dataset.shape;
  mount.setAttribute('aria-label', `Enlarge the handwritten letter from ${letter.sender}`);
  mount.append(paper);
  mount.addEventListener('click', () => {
    dialogTitle.textContent = letter.sender;
    dialogBody.replaceChildren(scan(letter));
    dialog.showModal();
    dialog.scrollTop = 0;
  });

  const author = document.createElement('span');
  author.className = 'received-author';
  author.textContent = letter.sender;
  item.append(mount, author);
  scrapbook.append(item);
}
