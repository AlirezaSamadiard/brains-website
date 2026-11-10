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
  console.log('===== FOOTER @ 1280 (v13 — wider letter gaps) =====');
  console.log(await analyze(
    '/home/z/my-project/scripts/v13-footer-1280.png',
    `This is my website footer at 1280x800. The folder-art (made of blue macOS folder icons) spells "BRAINS". The user asked to "separate each word from each other it will be more readable" — meaning the letters should be more clearly separated so the word reads as distinct letters (B R A I N S) instead of one big block. In 5 bullets: (a) are the 6 letters (B, R, A, I, N, S) clearly SEPARATED with visible space between each letter (not crammed together)? (b) is the word still readable as "BRAINS"? (c) is the entire word visible (not cut off)? (d) is the trash can + laptop preview visible? (e) any visual bugs?`
  ));
})();
