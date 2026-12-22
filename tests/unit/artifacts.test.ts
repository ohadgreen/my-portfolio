import { existsSync, readFileSync } from 'node:fs';
import { inflateSync } from 'node:zlib';
import { describe, expect, it } from 'vitest';

const pngSize = (path: string) => {
  const b = readFileSync(path);
  return [b.readUInt32BE(16), b.readUInt32BE(20)];
};

describe('generated artifacts', () => {
  it('the CV PDF exists and is a PDF', () => {
    const p = 'public/cv/Ohad-Green-CV.pdf';
    expect(existsSync(p)).toBe(true);
    expect(readFileSync(p).subarray(0, 4).toString()).toBe('%PDF');
  });

  it('the CV fits on one page', () => {
    // Page objects may sit inside compressed streams, so inflate those before counting.
    const raw = readFileSync('public/cv/Ohad-Green-CV.pdf').toString('latin1');
    let text = raw;
    for (const [, body] of raw.matchAll(/stream\r?\n([\s\S]*?)\r?\nendstream/g)) {
      try {
        text += inflateSync(Buffer.from(body, 'latin1')).toString('latin1');
      } catch {
        // Not a compressed stream (an image or font), so it holds no page objects.
      }
    }
    expect(text.match(/\/Type\s*\/Page\b(?!s)/g)).toHaveLength(1);
  });

  it('both link-preview images are 1200×630', () => {
    for (const l of ['en', 'he']) expect(pngSize(`public/og/${l}.png`), l).toEqual([1200, 630]);
  });
});
