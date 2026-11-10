import ZAI from 'z-ai-web-dev-sdk';
import fs from 'fs';

async function analyze(imagePath: string, prompt: string) {
  const zai = await ZAI.create();
  const buf = fs.readFileSync(imagePath);
  const r = await zai.chat.completions.createVision({
    messages: [{ role: 'user', content: [
      { type: 'text', text: prompt },
      { type: 'image_url', image_url: { url: `data:image/png;base64,${buf.toString('base64')}` } },
    ]}],
    thinking: { type: 'disabled' },
  });
  return r.choices[0]?.message?.content;
}

(async () => {
  console.log('===== HEADER @ 1280 (v26 — mouse-following eyes added) =====');
  console.log(await analyze(
    '/home/z/my-project/scripts/v26-header-final.png',
    `This is the header / navbar of my website at 1280px wide. I just added a pair of "mouse-following eyes" — two small white circles with black pupils on the right side of the navbar (between the mountain icon and the mac menu-bar icons). In 5 bullets:
1. Can you see two small white circles with black pupils on the right side of the navbar?
2. Are they positioned between the mountain icon (left) and the wifi/headphones/bluetooth/battery/time icons (right)?
3. Do they look like cartoon eyes that would follow the mouse?
4. Are they small enough to fit inline in the header (not taking over the whole row)?
5. Any visual bugs? Does the header still look balanced?`
  ));
})();
