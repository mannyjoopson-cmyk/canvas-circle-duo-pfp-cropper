/**
 * Browser-local HTML5 Canvas PFP Cropper helpers (MIT)
 * Reference interactive tool: https://gamepfp.com/pfp-cropper
 */
export function cropCirclePNG(img, size = 512) {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const side = Math.min(img.naturalWidth || img.width, img.naturalHeight || img.height);
  const sx = ((img.naturalWidth || img.width) - side) / 2;
  const sy = ((img.naturalHeight || img.height) - side) / 2;

  ctx.save();
  ctx.beginPath();
  ctx.arc(size / 2, size / 2, size / 2, 0, Math.PI * 2);
  ctx.closePath();
  ctx.clip();
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(img, sx, sy, side, side, 0, 0, size, size);
  ctx.restore();
  return canvas.toDataURL('image/png');
}

export function splitMatchingDuoPFP(img, size = 512) {
  const w = img.naturalWidth || img.width;
  const h = img.naturalHeight || img.height;
  const box = Math.min(Math.floor(w / 2), h);
  const sy = Math.floor((h - box) / 2);
  const startX = Math.floor((w - box * 2) / 2);

  return [0, 1].map((idx) => {
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(img, startX + idx * box, sy, box, box, 0, 0, size, size);
    return canvas.toDataURL('image/png');
  });
}
