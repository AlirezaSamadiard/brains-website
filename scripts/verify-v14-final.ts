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
  console.log('===== FEATURES FINAL (v14 — wider chat bubble) =====');
  console.log(await analyze(
    '/home/z/my-project/scripts/v14-features-final.png',
    `This is the "it draws" features section of my website. It should show: (1) Benny — a 3D cartoon boy character reference sheet — inside a macOS "Preview" window with traffic lights, (2) a cursor arrow + orange selection line + red dots overlay on the image (like brainsbalance is drawing), (3) a "benny? ↗" yellow sticky label, (4) chat bubbles "brainsbalance, who's this character?" → "that's benny!" — confirm the FULL "that's benny!" text is now visible (was cut off before). In 6 bullets: (a) is the Benny character visible inside the macOS Preview window? (b) is the cursor + selection overlay present? (c) is the "benny? ↗" sticky label present? (d) is the FULL "that's benny!" text now visible in the orange chat bubble (not cut off)? (e) is the macOS Preview title bar with traffic lights present? (f) any visual bugs?`
  ));
})();
