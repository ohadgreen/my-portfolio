import { existsSync, readFileSync } from 'node:fs';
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

  it('both link-preview images are 1200×630', () => {
    for (const l of ['en', 'he']) expect(pngSize(`public/og/${l}.png`), l).toEqual([1200, 630]);
  });
});
