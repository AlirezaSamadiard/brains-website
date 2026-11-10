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
  console.log('===== FOOTER @ 1280 (v8) =====');
  console.log(await analyze(
    '/home/z/my-project/scripts/v8-footer-1280.png',
    `This is my website footer at 1280x800. In 5 bullets: (a) is the entire word "BRAINS BALANCE" (made of blue folder icons) fully visible and NOT cut off on the right? (b) is the trash can visible in the lower-left? (c) is the laptop preview visible in the lower-right? (d) is the 4-column link grid visible at the top of the footer? (e) any visual bugs?`
  ));
  console.log('\n===== FOOTER @ 1032 (v8) =====');
  console.log(await analyze(
    '/home/z/my-project/scripts/v8-footer-1032.png',
    `This is my website footer at 1032x530. In 5 bullets: (a) is the entire word "BRAINS BALANCE" (made of blue folder icons) fully visible and NOT cut off on the right? (b) is the trash can visible? (c) is the laptop preview visible? (d) is the 4-column link grid visible? (e) any visual bugs?`
  ));
})();
