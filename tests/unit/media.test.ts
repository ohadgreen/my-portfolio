import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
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

  it('Sentimentor uses its screen recording', () => {
    expect(videoMedia.map((v) => v.file).sort()).toEqual(['en/sentimentor.md', 'he/sentimentor.md']);
  });
});
