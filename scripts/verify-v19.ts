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
  console.log('===== HERO @ 1280 (v19 — Benny-laptop inside usecase.mov) =====');
  console.log(await analyze(
    '/home/z/my-project/scripts/v19-hero.png',
    `This is the hero of my website at 1280x800. I just added the Benny character image (a 3D cartoon boy sitting on grass using a laptop) inside the "usecase.mov" macOS video window. In 5 bullets: (a) can you see a 3D cartoon character using a laptop inside one of the macOS video windows? (b) which window is it in (look at the .mov filename in the title bar)? (c) is the image clearly visible (not too small or cut off)? (d) is the "could you play 'Can You'..." caption still visible over the image? (e) any visual bugs?`
  ));
})();
