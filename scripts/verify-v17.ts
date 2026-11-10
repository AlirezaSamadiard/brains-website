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
  console.log('===== FOCUS ON R LETTER (v17 — fixed) =====');
  console.log(await analyze(
    '/home/z/my-project/scripts/v17-footer.png',
    `This is the footer of my website. The folder-art (made of blue macOS folder icons in a 7-row × 5-column grid per letter) spells the word "BRAINS". I just rewrote the second letter — the "r" — to fix a bug where it had an isolated folder floating in the middle.

In 6 bullets, focus ONLY on the second letter (the "R"):
1. Does the second letter now look like a clean lowercase "r"?
2. Is there any isolated / floating folder disconnected from the rest of the letter?
3. Does the top-right shoulder curve cleanly into the vertical stem?
4. Is the vertical stem on the left continuous (no gaps)?
5. Does the letter look like "r" and NOT like Gamma (Γ), P, R, or h?
6. End with: is the overall word "BRAINS" still clearly readable?`
  ));
})();
