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
  console.log('===== FOOTER @ 1280 (v7) =====');
  console.log(await analyze(
    '/home/z/my-project/scripts/v7-footer-1280.png',
    `This is my website footer at 1280x800. In 4 bullets: (a) is the entire "BRAINS BALANCE" word visible? (b) is the trash can + laptop preview visible? (c) is the 4-column link grid at the top visible? (d) any visual bugs?`
  ));
  console.log('\n===== FOOTER @ 1032 (v7) =====');
  console.log(await analyze(
    '/home/z/my-project/scripts/v7-footer-1032.png',
    `This is my website footer at 1032x530. In 4 bullets: (a) is part of "BRAINS BALANCE" visible (even if cut off)? Which letters can you see? (b) is the trash can visible? (c) is the laptop preview visible? (d) is there any way to scroll horizontally to see the whole word?`
  ));
})();
