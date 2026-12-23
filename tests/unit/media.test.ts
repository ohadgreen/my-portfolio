import { execFileSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import ffmpeg from 'ffmpeg-static';
import matter from 'gray-matter';
import { describe, expect, it } from 'vitest';

const root = process.cwd();
const contentDir = join(root, 'src/content/projects');
const MAX = 5 * 1024 * 1024;

const videoMedia = readdirSync(contentDir).flatMap((l) =>
  readdirSync(join(contentDir, l))
    .map((f) => ({ file: `${l}/${f}`, media: matter(readFileSync(join(contentDir, l, f), 'utf8')).data.media }))
    .filter((x) => x.media?.kind === 'video'),
);

describe('video media', () => {
  it('every video a project uses exists, with a poster, and is at most 5 MB', () => {
    for (const { file, media } of videoMedia) {
      const video = join(root, 'public', media.src);
      const poster = join(root, 'public', media.poster);
      expect(existsSync(video), `${file}: ${media.src}`).toBe(true);
      expect(existsSync(poster), `${file}: ${media.poster}`).toBe(true);
      expect(statSync(video).size, `${file}: ${media.src} size`).toBeLessThanOrEqual(MAX);
    }
  });

  it('no video has black bars at its sides', () => {
    for (const src of new Set(videoMedia.map((v) => v.media.src))) {
      const args = ['-loglevel', 'error', '-ss', '2', '-i', join(root, 'public', src), '-frames:v', '1'];
      const frame = execFileSync(ffmpeg!, [...args, '-vf', 'scale=100:50,format=gray', '-f', 'rawvideo', '-'] );
      for (const x of [0, 99]) {
        const column = Array.from({ length: 50 }, (_, y) => frame[y * 100 + x]);
        expect(Math.max(...column), `${src}, column ${x}`).toBeGreaterThan(60);
      }
    }
  });

  it('no video has a grey edge left over from cropping', () => {
    const mean = (src: string, x: string) => {
      const args = ['-loglevel', 'error', '-ss', '2', '-i', join(root, 'public', src), '-frames:v', '1'];
      const column = execFileSync(ffmpeg!, [...args, '-vf', `format=gray,crop=1:ih:${x}:0`, '-f', 'rawvideo', '-']);
      return column.reduce((sum, v) => sum + v, 0) / column.length;
    };
    for (const src of new Set(videoMedia.map((v) => v.media.src))) {
      for (const [edge, inside] of [['0', '6'], ['iw-1', 'iw-7']]) expect(mean(src, inside) - mean(src, edge), `${src}, ${edge}`).toBeLessThan(20);
    }
  });

  it('Sentimentor uses its screen recording', () => {
    expect(videoMedia.map((v) => v.file).sort()).toEqual(['en/sentimentor.md', 'he/sentimentor.md']);
  });
});
