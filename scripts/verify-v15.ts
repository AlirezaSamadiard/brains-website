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
  console.log('===== FOOTER (v15 — fixed r and n letter shapes) =====');
  console.log(await analyze(
    '/home/z/my-project/scripts/v15-footer.png',
    `This is my website footer. The folder-art (made of blue macOS folder icons in a 7×5 grid per letter) should spell the word "BRAINS". The user reported that the letter "r" looked wrong (was rendering like "P" or "R") and "n" looked wrong. I just fixed both — "r" is now a stem with a small notch at the top right, and "n" is two vertical bars connected at the top.

In 6 bullets, one per letter, tell me what each letter looks like NOW:
- (a) the B — does it look like a "B" (rounded bowl with stem)?
- (b) the R — does it look like a lowercase "r" (stem + small top notch) instead of a "P" or "R-with-leg"?
- (c) the A — does it look like an "A"?
- (d) the I — does it look like an "I"?
- (e) the N — does it look like a lowercase "n" (two vertical bars joined at the top), NOT an extra block sticking out the top-left?
- (f) the S — does it look like an "S"?

End with one final bullet: is the overall word readable as "Brains"? Any visual bugs?`
  ));
})();
