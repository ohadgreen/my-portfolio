import { expect, test, type Page } from '@playwright/test';

async function videoInView(page: Page) {
  const video = page.locator('video[data-loop]').first();
  test.skip((await video.count()) === 0, 'no video media yet');
  await video.scrollIntoViewIfNeeded();
  await page.waitForTimeout(600);
  return video;
}

test('loop video has the quiet, light-loading attributes', async ({ page }) => {
  await page.goto('/en/');
  const video = await videoInView(page);
  expect(await video.evaluate((v: HTMLVideoElement) => v.muted)).toBe(true);
  await expect(video).toHaveAttribute('loop', '');
  await expect(video).toHaveAttribute('playsinline', '');
  await expect(video).toHaveAttribute('preload', 'metadata');
  await expect(video).toHaveAttribute('poster', /.+/);
  await expect(video).not.toHaveAttribute('autoplay', /.*/);
});

test.describe('with reduced motion', () => {
  test.use({ reducedMotion: 'reduce' });
  test('the video stays paused and offers controls', async ({ page }) => {
    await page.goto('/en/');
    const video = await videoInView(page);
    expect(await video.evaluate((v: HTMLVideoElement) => v.paused)).toBe(true);
    await expect(video).toHaveAttribute('controls', '');
  });
});

test.describe('without a motion preference', () => {
  test.use({ reducedMotion: 'no-preference' });
  test('the video plays once it scrolls into view', async ({ page }) => {
    await page.goto('/en/');
    const video = await videoInView(page);
    await expect.poll(() => video.evaluate((v: HTMLVideoElement) => v.paused)).toBe(false);
  });
});
