// Usage: node scripts/compress-video.mjs <input.mp4> <name> [--poster <image>] [--start <seconds>] [--crop <w:h:x:y>]
// Writes public/media/<name>.mp4 (H.264, <= 20 s, no audio, <= 5 MB) and public/media/<name>-poster.jpg.
import { execFile } from 'node:child_process';
import { statSync } from 'node:fs';
import { promisify } from 'node:util';
import ffmpeg from 'ffmpeg-static';

const run = promisify(execFile);
const MAX_BYTES = 5 * 1024 * 1024;
const [input, name, ...rest] = process.argv.slice(2);
if (!input || !name) {
  console.error('Usage: node scripts/compress-video.mjs <input> <name> [--poster <image>] [--start <seconds>] [--crop <w:h:x:y>]');
  process.exit(1);
}
const opt = (flag) => {
  const i = rest.indexOf(flag);
  return i >= 0 ? rest[i + 1] : undefined;
};
const start = opt('--start') ?? '0';
const posterSource = opt('--poster');
const crop = opt('--crop'); // e.g. 1800:1080:60:0 trims 60 px of black from each side of a 1920x1080 recording
const out = `public/media/${name}.mp4`;
const poster = `public/media/${name}-poster.jpg`;

/** ffmpeg arguments for the loop video at a given quality. */
export function videoArgs(src, dest, startAt, crf, cropTo) {
  return [
    '-y', '-ss', startAt, '-i', src, '-t', '20', '-an',
    '-vf', `${cropTo ? `crop=${cropTo},` : ''}scale='min(1280,iw)':-2`,
    '-c:v', 'libx264', '-crf', String(crf), '-preset', 'slow', '-pix_fmt', 'yuv420p', '-movflags', '+faststart',
    dest,
  ];
}

for (const crf of [22, 28, 32, 36]) {
  await run(ffmpeg, videoArgs(input, out, start, crf, crop));
  const size = statSync(out).size;
  console.log(`crf ${crf}: ${(size / 1024 / 1024).toFixed(2)} MB`);
  if (size <= MAX_BYTES) break;
}
if (statSync(out).size > MAX_BYTES) throw new Error(`${out} is still over 5 MB`);

const posterArgs = posterSource
  ? ['-y', '-i', posterSource, '-vf', "scale='min(1280,iw)':-2", '-q:v', '3', poster]
  : ['-y', '-ss', '1', '-i', out, '-frames:v', '1', '-q:v', '3', poster];
await run(ffmpeg, posterArgs);
console.log(`wrote ${out} and ${poster}`);
