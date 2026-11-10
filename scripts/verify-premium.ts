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
  console.log('===== PREMIUM REDESIGN AUDIT =====');
  console.log(await analyze(
    '/home/z/my-project/scripts/v31-premium-viewport.png',
    `This is the hero section of my redesigned website (brainsbalance). The founder was worried the design felt "kid-type" and "like a hobby project." I just made these changes:
- Changed the color palette from warm cream to cool neutral off-white (Linear/Vercel style)
- Replaced the bright link blue with a sophisticated indigo (#4F46E5)
- Updated download buttons from pastel pills to clean black/white with subtle borders
- Updated the navbar to a clean white glass with subtle border
- Added font feature settings for better ligature/kerning

In 5 bullets, rate how premium/professional this now looks (1-10 scale):
1. Does the color palette feel sophisticated and expensive now?
2. Do the buttons look premium (not "gummy candy")?
3. Does the navbar feel like a real product (not a hobby)?
4. Overall first impression — would you trust this as a paid product?
5. What's STILL holding it back from feeling like a $1M product?`
  ));
})();
