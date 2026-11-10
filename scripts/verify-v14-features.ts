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
  console.log('===== FEATURES SECTION (v14 corrected screenshot) =====');
  console.log(await analyze(
    '/home/z/my-project/scripts/v14-features-2.png',
    `This is the "it draws" features section of my website. It should now show a 3D cartoon character named "Benny" (a brown-haired boy with freckles, red t-shirt with "B" badge, blue jeans, sneakers) inside the macOS "Preview" window. The character is a reference sheet showing him from multiple angles (front, side, back). In 6 bullets: (a) can you see the Benny character inside the macOS Preview window box? describe what's shown. (b) is there a cursor arrow + orange selection line + red dots overlay (like brainsbalance is drawing on the screen to point at Benny)? (c) is there a "benny?" yellow sticky label? (d) are the chat bubbles on the right showing "brainsbalance, who's this character?" → "that's benny!"? (e) is the macOS "Preview" title bar with traffic lights visible? (f) any visual bugs?`
  ));
})();
