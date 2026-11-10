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
  console.log('===== PRICING TICKETS — WHITE/GRAY (v29) =====');
  console.log(await analyze(
    '/home/z/my-project/scripts/v29-pricing-white-gray.png',
    `This is my website's pricing section. The pricing cards are "admit one" event tickets in VERTICAL mode. The user asked for white/gray colors instead of the previous colored versions. In 5 bullets:
1. Are the ticket backgrounds now white/gray (light gray, medium gray, darker gray) instead of colored (blue, orange, purple)?
2. Is there a dithered/halftone texture visible on the gray backgrounds?
3. Is there a blue "30% OFF" badge on each ticket that pops against the gray?
4. Can you see the plan names (free, pro, max), prices ($0, $20, $100), and features?
5. Does the white/gray color scheme look clean and premium? Any visual bugs?`
  ));
})();
