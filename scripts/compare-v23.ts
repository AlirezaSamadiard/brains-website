import ZAI from 'z-ai-web-dev-sdk';
import fs from 'fs';

async function compare(originalPath: string, clonePath: string) {
  const zai = await ZAI.create();
  const buf1 = fs.readFileSync(originalPath);
  const buf2 = fs.readFileSync(clonePath);
  const r = await zai.chat.completions.createVision({
    messages: [{ role: 'user', content: [
      { type: 'text', text: `Compare these two mobile navigation overlays. The FIRST is the original heyclicky mobile hamburger menu. The SECOND is MY redesigned mobile nav (rebranded as "brainsbalance"). I'm intentionally rebranding heyclicky → brainsbalance, but want it to be a pixel-faithful clone otherwise.

In 5 short bullets:
1. Is "get brainsbalance" now on a single line in my clone (not wrapped to two lines)?
2. Is the album art in my clone now busy/textured (multiple color blobs) like the original?
3. Same dot-grid background, 3 stacked neumorphic pills (buildspace, farza's airpods, get brainsbalance), music widget, 2×3 nav grid?
4. iOS status bar at top + simulated browser address bar at bottom?
5. Any remaining visual differences (excluding the brand-name change which is intentional)?` },
      { type: 'image_url', image_url: { url: `data:image/jpeg;base64,${buf1.toString('base64')}` } },
      { type: 'image_url', image_url: { url: `data:image/png;base64,${buf2.toString('base64')}` } },
    ]}],
    thinking: { type: 'disabled' },
  });
  return r.choices[0]?.message?.content;
}

(async () => {
  console.log('===== MOBILE NAV COMPARISON (v23 final) =====');
  console.log(await compare(
    '/home/z/my-project/upload/IMG_8993.png.jpeg',
    '/home/z/my-project/scripts/v23-mobile-nav-final.png'
  ));
})();
