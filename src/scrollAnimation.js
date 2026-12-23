const FRAME_COUNT = 192;
const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d', { alpha: false });
const navbar = document.getElementById('navbar');

const framePath = (index) =>
  `public/frames/ezgif-frame-${String(index).padStart(3, '0')}.jpg`;

const images = new Array(FRAME_COUNT);
let currentFrame = 0;
let targetFrame = 0;
let lastDrawnIndex = -1;
let isAnimating = false;

function resizeCanvas() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.floor(window.innerWidth * dpr);
  canvas.height = Math.floor(window.innerHeight * dpr);
  canvas.style.width = `${window.innerWidth}px`;
  canvas.style.height = `${window.innerHeight}px`;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  lastDrawnIndex = -1;
  drawFrame(Math.round(currentFrame));
}

function drawFrame(index) {
  const clamped = Math.max(0, Math.min(FRAME_COUNT - 1, index));
  let img = images[clamped];

  if (!img || !img.complete || img.naturalWidth === 0) {
    for (let offset = 1; offset < FRAME_COUNT; offset++) {
      const prev = images[clamped - offset];
      if (prev && prev.complete && prev.naturalWidth > 0) {
        img = prev;
        break;
      }
      const next = images[clamped + offset];
      if (next && next.complete && next.naturalWidth > 0) {
        img = next;
        break;
      }
    }
  }

  if (!img || !img.complete || img.naturalWidth === 0) return;
  if (clamped === lastDrawnIndex) return;

  const cw = window.innerWidth;
  const ch = window.innerHeight;
  const iw = img.naturalWidth;
  const ih = img.naturalHeight;

  const scale = Math.max(cw / iw, ch / ih);
  const sw = iw * scale;
  const sh = ih * scale;
  const sx = (cw - sw) / 2;
  const sy = (ch - sh) / 2;

  ctx.drawImage(img, sx, sy, sw, sh);
  lastDrawnIndex = clamped;
}

function updateTargetFrame() {
  if (navbar) {
    if (window.scrollY > 40) {
      navbar.classList.add('hidden');
    } else {
      navbar.classList.remove('hidden');
    }
  }

  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  const fraction = maxScroll > 0 ? window.scrollY / maxScroll : 0;
  const clamped = Math.max(0, Math.min(1, fraction));
  targetFrame = clamped * (FRAME_COUNT - 1);

  if (!isAnimating) {
    isAnimating = true;
    requestAnimationFrame(animate);
  }
}

function animate() {
  const diff = targetFrame - currentFrame;
  if (Math.abs(diff) < 0.01) {
    currentFrame = targetFrame;
    drawFrame(Math.round(currentFrame));
    isAnimating = false;
    return;
  }

  currentFrame += diff * 0.12;
  drawFrame(Math.round(currentFrame));
  requestAnimationFrame(animate);
}

for (let i = 0; i < FRAME_COUNT; i++) {
  const img = new Image();
  img.src = framePath(i + 1);
  if (i === 0) {
    img.onload = () => {
      lastDrawnIndex = -1;
      drawFrame(0);
    };
  }
  images[i] = img;
}

window.addEventListener('resize', resizeCanvas, { passive: true });
window.addEventListener('scroll', updateTargetFrame, { passive: true });

resizeCanvas();
updateTargetFrame();
