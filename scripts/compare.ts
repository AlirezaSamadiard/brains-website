import ZAI from 'z-ai-web-dev-sdk';
import fs from 'fs';

async function analyze(imagePath: string, prompt: string) {
  const zai = await ZAI.create();
  const buf = fs.readFileSync(imagePath);
  const b64 = buf.toString('base64');
  const mime = imagePath.endsWith('.png') ? 'image/png' : 'image/jpeg';
  const r = await zai.chat.completions.createVision({
    messages: [{ role: 'user', content: [
      { type: 'text', text: prompt },
      { type: 'image_url', image_url: { url: `data:${mime};base64,${b64}` } },
    ]}],
    thinking: { type: 'disabled' },
  });
  return r.choices[0]?.message?.content;
}

(async () => {
  console.log('===== ORIGINAL heyclicky screenshot =====');
  console.log(await analyze(
    '/home/z/my-project/upload/Screenshot 1405-08-03 at 16.31.02.png',
    `Describe this website screenshot in 5 short bullet points: background color, top nav items, the main headline text, the layout style (scattered desktop? centered?), and any scattered video windows / folders / stickers you can see. Be concise.`
  ));
  console.log('\n===== MY CLONE render =====');
  console.log(await analyze(
    '/home/z/my-project/scripts/verify-hero-viewport.png',
    `Describe this website screenshot in 5 short bullet points: background color, top nav items, the main headline text, the layout style (scattered desktop? centered?), and any scattered video windows / folders / stickers you can see. Be concise.`
  ));
})();
