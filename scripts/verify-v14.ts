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
  console.log('===== FEATURES SECTION (v14 — Benny image added) =====');
  console.log(await analyze(
    '/home/z/my-project/scripts/v14-features.png',
    `This is the "it draws" features section of my website. It should now show a 3D cartoon character named "Benny" (a brown-haired boy with freckles, red t-shirt with "B" badge, blue jeans, sneakers) inside the macOS "Preview" window. The character is a reference sheet showing him from multiple angles. In 5 bullets: (a) can you see the Benny character inside the macOS Preview window box? (b) is there a cursor arrow + orange selection line + red dots overlay (like brainsbalance is drawing on the screen to point at Benny)? (c) is there a "benny?" yellow sticky label? (d) are the chat bubbles on the right showing "brainsbalance, who's this character?" → "that's benny!"? (e) any visual bugs?`
  ));
  console.log('\n===== FOOTER @ 1280 (v14 — wider letter gaps) =====');
  console.log(await analyze(
    '/home/z/my-project/scripts/v14-footer-1280.png',
    `This is my website footer at 1280x800. The folder-art (made of blue macOS folder icons) spells "BRAINS" (6 letters). The user asked for even MORE letter separation so each letter is more visible. In 5 bullets: (a) are the 6 letters (B, R, A, I, N, S) now VERY clearly separated with BIG visible gaps between each letter (not just slightly spaced)? (b) is the word still readable as "BRAINS"? (c) is the entire word visible (not cut off)? (d) is the trash can + laptop preview visible? (e) any visual bugs?`
  ));
})();
