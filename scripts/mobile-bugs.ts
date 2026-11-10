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
  console.log('===== MOBILE BUGS AUDIT =====');
  console.log(await analyze(
    '/home/z/my-project/scripts/v42-mobile-top.png',
    `This is the top of the brainsbalance website on mobile (390px wide). List ALL UI bugs you can see in 8 bullets:
1. Is the headline "brainsbalance" readable? Is it cut off?
2. Is the subhead readable? Is it cut off?
3. Are the download buttons visible and usable?
4. Are the scattered items (video windows, images, folders) readable or too small?
5. Is the navbar usable? Are links visible?
6. Is anything overlapping the headline?
7. Is the overall layout organized or chaotic?
8. What are the top 5 things to fix to make this look good on mobile?`
  ));
})();
