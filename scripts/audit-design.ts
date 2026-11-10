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
  console.log('===== DESIGN AUDIT: What makes this feel cheap/hobby? =====');
  console.log(await analyze(
    '/home/z/my-project/scripts/audit-full.png',
    `This is a full-page screenshot of my website (brainsbalance — an AI buddy product). The founder is worried the design feels "kid-type" and "like a hobby project" rather than a "million-dollar premium tech product." 

Analyze the design and tell me, in 10 specific bullets, what makes it feel cheap/amateur/hobby-like:
1. Typography issues (font choices, weights, sizes, tracking)
2. Color palette issues (any colors that look cheap, inconsistent, or unrefined)
3. Spacing/whitespace issues (too cramped, too loose, inconsistent)
4. Visual hierarchy issues (does the user know what to look at first?)
5. Card/component styling (shadows, borders, radius — do they feel polished?)
6. Button styling (do the CTAs feel premium or cheap?)
7. Section transitions (do sections flow or feel disconnected?)
8. Decorative elements (kaomoji, stickers, scattered items — do they help or hurt the premium feel?)
9. Overall layout balance (does the page feel designed or thrown together?)
10. What would a premium product like Linear, Vercel, or Raycast do differently?

Be brutally honest. I want specific, actionable feedback.`
  ));
})();
