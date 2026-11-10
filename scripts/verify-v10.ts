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
  console.log('===== HERO @ 1032x530 (v10) =====');
  console.log(await analyze(
    '/home/z/my-project/scripts/v9-hero-1032.png',
    `This is my website hero at 1032x530 viewport. The bug was that scattered macOS items (video windows, folders, kaomoji, stickers) were overlapping the "brainsbalance" headline. In 5 bullets: (a) is the "brainsbalance" headline clearly visible and NOT overlapped? (b) is the subhead visible? (c) are the download buttons visible? (d) are the scattered items HIDDEN (no video windows or stickers around the headline)? (e) any visual bugs?`
  ));

  console.log('\n===== FOOTER @ 1032 (v10) =====');
  console.log(await analyze(
    '/home/z/my-project/scripts/v10-footer-1032.png',
    `This is my website footer at 1032x530. The folder-art (made of blue macOS folder icons) now spells just "BRAINS" (6 letters, not "BRAINS BALANCE"). In 5 bullets: (a) is the entire word "BRAINS" clearly visible and readable as the word "Brains"? (b) are the folder icons BIG enough to clearly see they are folders? (c) is the trash can visible in the lower-left? (d) is the laptop preview visible in the lower-right? (e) any visual bugs?`
  ));

  console.log('\n===== FOOTER @ 1280 (v10) =====');
  console.log(await analyze(
    '/home/z/my-project/scripts/v10-footer-1280.png',
    `This is my website footer at 1280x800. In 5 bullets: (a) is the entire word "BRAINS" clearly visible and readable? (b) are the folder icons big and clearly recognizable as macOS folders? (c) is the trash can visible? (d) is the laptop preview visible? (e) any visual bugs?`
  ));
})();
