const canvas = document.getElementById('clock');
const ctx = canvas.getContext('2d');
const digital = document.getElementById('digital');
const cx = canvas.width / 2;
const cy = canvas.height / 2;
const r = cx - 10;

function drawClock() {
  const now = new Date();
  const h = now.getHours();
  const m = now.getMinutes();
  const s = now.getSeconds();
  const ms = now.getMilliseconds();

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Face
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fillStyle = '#0f0f23';
  ctx.fill();
  ctx.strokeStyle = '#64c8ff';
  ctx.lineWidth = 3;
  ctx.stroke();

  // Hour markers
  for (let i = 0; i < 12; i++) {
    const angle = (i / 12) * Math.PI * 2 - Math.PI / 2;
    const isQuarter = i % 3 === 0;
    const innerR = isQuarter ? r - 18 : r - 10;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(angle) * innerR, cy + Math.sin(angle) * innerR);
    ctx.lineTo(cx + Math.cos(angle) * (r - 3), cy + Math.sin(angle) * (r - 3));
    ctx.strokeStyle = isQuarter ? '#64c8ff' : '#335577';
    ctx.lineWidth = isQuarter ? 3 : 1.5;
    ctx.stroke();
  }

  // Smooth second angle with milliseconds
  const secAngle = ((s + ms / 1000) / 60) * Math.PI * 2 - Math.PI / 2;
  const minAngle = ((m + s / 60) / 60) * Math.PI * 2 - Math.PI / 2;
  const hourAngle = (((h % 12) + m / 60) / 12) * Math.PI * 2 - Math.PI / 2;

  drawHand(hourAngle, r * 0.5, 5, '#ffffff');
  drawHand(minAngle, r * 0.75, 3, '#aaddff');
  drawHand(secAngle, r * 0.85, 1.5, '#ff4466');

  // Center dot
  ctx.beginPath();
  ctx.arc(cx, cy, 5, 0, Math.PI * 2);
  ctx.fillStyle = '#ff4466';
  ctx.fill();

  // Digital display
  const pad = (n) => String(n).padStart(2, '0');
  digital.textContent = `${pad(h)}:${pad(m)}:${pad(s)}`;
}

function drawHand(angle, length, width, color) {
  ctx.beginPath();
  ctx.moveTo(cx, cy);
  ctx.lineTo(cx + Math.cos(angle) * length, cy + Math.sin(angle) * length);
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.stroke();
}

function tick() {
  drawClock();
  requestAnimationFrame(tick);
}

tick();
