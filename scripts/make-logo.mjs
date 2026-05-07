import { deflateSync } from "node:zlib";
import { writeFileSync, mkdirSync } from "node:fs";

const width = 96;
const height = 96;
const primary = [239, 68, 68, 255];
const dark = [9, 9, 9, 255];
const white = [255, 255, 255, 255];

function crc32(buffer) {
  let crc = -1;
  for (const byte of buffer) {
    crc ^= byte;
    for (let i = 0; i < 8; i += 1) {
      crc = (crc >>> 1) ^ (0xedb88320 & -(crc & 1));
    }
  }
  return (crc ^ -1) >>> 0;
}

function chunk(type, data) {
  const typeBuffer = Buffer.from(type);
  const body = Buffer.concat([typeBuffer, data]);
  const out = Buffer.alloc(12 + data.length);
  out.writeUInt32BE(data.length, 0);
  typeBuffer.copy(out, 4);
  data.copy(out, 8);
  out.writeUInt32BE(crc32(body), 8 + data.length);
  return out;
}

function setPixel(row, x, color) {
  if (x < 0 || x >= width) return;
  const offset = 1 + x * 4;
  row[offset] = color[0];
  row[offset + 1] = color[1];
  row[offset + 2] = color[2];
  row[offset + 3] = color[3];
}

const rows = [];
for (let y = 0; y < height; y += 1) {
  const row = Buffer.alloc(1 + width * 4);
  for (let x = 0; x < width; x += 1) {
    const dx = x - 48;
    const dy = y - 48;
    const radius = Math.sqrt(dx * dx + dy * dy);
    const color = radius < 45 ? dark : [0, 0, 0, 0];
    setPixel(row, x, color);
    if (radius > 39 && radius < 44) setPixel(row, x, primary);
  }
  rows.push(row);
}

for (let y = 26; y < 70; y += 1) {
  const left = Math.floor(31 + Math.max(0, 43 - y) * 0.3);
  const right = Math.floor(65 - Math.max(0, y - 53) * 0.3);
  for (let x = left; x < right; x += 1) {
    const notch = y > 42 && y < 53 && x > 41 && x < 55;
    if (!notch) setPixel(rows[y], x, primary);
  }
}

for (let y = 36; y < 66; y += 1) {
  for (let x = 37; x < 60; x += 1) {
    if ((x < 44 || x > 52 || y > 55) && (x + y) % 2 === 0) setPixel(rows[y], x, white);
  }
}

const raw = Buffer.concat(rows);
const png = Buffer.concat([
  Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
  chunk("IHDR", Buffer.from([0, 0, 0, width, 0, 0, 0, height, 8, 6, 0, 0, 0])),
  chunk("IDAT", deflateSync(raw)),
  chunk("IEND", Buffer.alloc(0))
]);

mkdirSync("public", { recursive: true });
writeFileSync("public/logo.png", png);
