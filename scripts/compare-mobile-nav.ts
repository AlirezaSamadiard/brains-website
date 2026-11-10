import ZAI from 'z-ai-web-dev-sdk';
import fs from 'fs';

async function compare(originalPath: string, clonePath: string) {
  const zai = await ZAI.create();
  const buf1 = fs.readFileSync(originalPath);
  const buf2 = fs.readFileSync(clonePath);
  const r = await zai.chat.completions.createVision({
    messages: [{ role: 'user', content: [
      { type: 'text', text: `Compare these two mobile navigation overlays. The FIRST is the original heyclicky mobile hamburger menu (the design I want to clone). The SECOND is MY redesigned mobile nav (rebranded as "brainsbalance"). I'm intentionally rebranding heyclicky → brainsbalance, but otherwise want it to be a pixel-faithful clone.

Compare in 6 bullets:
1. Background — same dot-grid light gray background?
2. Top row — do both have 3 stacked neumorphic pill buttons (buildspace with wifi icon, farza's airpods with headphones icon, get brainsbalance/get heyclicky in blue with mail icon)?
3. Music widget — do both have a neumorphic widget on the right with "iPod Touch" + "Ninajirachi" + album art?
4. Nav grid — do both have a 2×3 grid of neumorphic tiles for home, features, pricing, trust, changelog, careers?
5. iOS status bar — do both have the simulated iOS status bar at top with time + signal/wifi/battery?
6. Bottom address bar — do both have a simulated browser address bar at the bottom showing the site name?

End with: what's STILL different that I should fix? (excluding the brand-name change which is intentional)` },
      { type: 'image_url', image_url: { url: `data:image/jpeg;base64,${buf1.toString('base64')}` } },
      { type: 'image_url', image_url: { url: `data:image/png;base64,${buf2.toString('base64')}` } },
    ]}],
    thinking: { type: 'disabled' },
  });
  return r.choices[0]?.message?.content;
}

(async () => {
  console.log('===== MOBILE NAV COMPARISON =====');
  console.log(await compare(
    '/home/z/my-project/upload/IMG_8993.png.jpeg',
    '/home/z/my-project/scripts/v22-mobile-nav-open.png'
  ));
})();
