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
  console.log('===== MOBILE BUG SCREENSHOT =====');
  console.log(await analyze(
    '/home/z/my-project/scripts/v45-mobile-bug.png',
    `This is the top of the brainsbalance website on mobile (390px). Describe exactly what you see in 8 bullets — focus on BUGS and issues:
1. Is the headline "brainsbalance" visible? Is it cut off or readable?
2. Is the subhead visible?
3. Are download buttons visible and properly sized?
4. Are scattered items (video windows, images, folders) visible? Are they readable or too tiny?
5. Is anything overlapping or broken?
6. Is the overall layout organized or chaotic?
7. What specific elements are broken/cut off/overlapping?
8. What's the #1 thing that needs to be fixed?`
  ));
})();
