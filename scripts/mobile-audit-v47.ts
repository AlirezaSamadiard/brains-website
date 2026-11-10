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
  console.log('===== MOBILE TOP VIEW =====');
  console.log(await analyze(
    '/home/z/my-project/scripts/v47-mobile-top.png',
    `This is the brainsbalance website on a 390px mobile phone. I need to know every UI problem. In 10 bullets, describe: (1) headline readability, (2) subhead, (3) buttons, (4) scattered items readability, (5) video, (6) navbar, (7) any overlaps, (8) spacing, (9) any element cut off, (10) the #1 fix needed. Be brutally honest.`
  ));
  
  console.log('\n===== MOBILE FULL PAGE =====');
  console.log(await analyze(
    '/home/z/my-project/scripts/v47-mobile-full.png',
    `This is the full brainsbalance website on mobile (390px wide, 6177px tall). In 5 bullets: (1) Does the hero section look good? (2) Does the features section look good? (3) Does the pricing section look good? (4) Does the footer look good? (5) What are the main mobile issues across the whole page?`
  ));
})();
