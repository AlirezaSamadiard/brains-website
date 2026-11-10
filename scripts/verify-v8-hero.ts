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
  console.log('===== HERO @ 390x844 mobile (v8) =====');
  console.log(await analyze(
    '/home/z/my-project/scripts/v8-hero-390.png',
    `This is my website hero on mobile 390x844. In 4 bullets: (a) is the "brainsbalance" headline FULLY visible (NOT truncated)? (b) is the subhead "an ai buddy that lives on your computer" visible? (c) are the download buttons visible? (d) are the scattered items (video windows, folders) HIDDEN on mobile?`
  ));
  console.log('\n===== HERO @ 1032x530 (v8) =====');
  console.log(await analyze(
    '/home/z/my-project/scripts/v8-hero-1032.png',
    `This is my website hero at 1032x530. In 4 bullets: (a) is the "brainsbalance" headline clearly visible? (b) is the subhead + download buttons visible? (c) is anything overlapping the headline in a bad way (the scattered items might overlap if they're still visible at this width)? (d) any visual bugs?`
  ));
})();
