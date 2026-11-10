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
  console.log('===== FINAL PREMIUM AUDIT =====');
  console.log(await analyze(
    '/home/z/my-project/scripts/v32-viewport.png',
    `This is the hero of my redesigned website. Compare it to premium products like Linear, Vercel, or Raycast. In 5 short bullets:
1. Rate the overall premium feel (1-10)
2. Does the color palette now look sophisticated?
3. Do the buttons look professional?
4. Does the overall page feel like a million-dollar product?
5. What's the single biggest remaining issue?`
  ));
})();
