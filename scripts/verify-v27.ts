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
  console.log('===== PRICING TICKETS (v27) =====');
  console.log(await analyze(
    '/home/z/my-project/scripts/v27-pricing-tickets.png',
    `This is my website's pricing section. The user asked me to redesign the pricing cards as "admit one" event tickets in VERTICAL (portrait) mode, with a "30% OFF" badge. In 6 bullets:
1. Can you see 3 pricing tickets that look like "admit one" event tickets (with rounded corners, perforation notches, dithered texture background)?
2. Are the tickets in VERTICAL/portrait orientation (taller than wide)?
3. Is there a "30% OFF" badge on each ticket?
4. Can you see the plan names (free, pro, max), prices ($0, $20, $100), and CTAs?
5. Are the tickets inside the dark terminal window (on the blue sky background)?
6. Any visual bugs? Does the design look creative and polished?`
  ));
})();
