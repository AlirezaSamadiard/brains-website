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
  console.log('===== HERO @ 1280 (v18 — Benny inside it-draws-too-omg.mov window) =====');
  console.log(await analyze(
    '/home/z/my-project/scripts/v18-hero.png',
    `This is the hero of my website at 1280x800. The user wanted me to add the Benny character reference sheet image (a 3D cartoon boy) inside one of the macOS video window boxes. I added it inside the "it-draws-too-omg.mov" window (the upper-left portrait window with caption "omg it can draw"). In 5 bullets: (a) can you see a 3D cartoon character (Benny) inside one of the macOS video windows? (b) which window is it in (look at the .mov filename in the title bar)? (c) is the Benny image clearly visible (not too small or cut off)? (d) is the "omg it can draw" caption still visible over the image? (e) any visual bugs?`
  ));
  console.log('\n===== FOOTER @ 1280 (v18 — capital letters R and N) =====');
  console.log(await analyze(
    '/home/z/my-project/scripts/v18-footer.png',
    `This is my website footer at 1280x800. The folder-art (made of blue macOS folder icons in a 7-row × 5-column grid per letter) spells the word "BRAINS". The user wanted ALL letters to be capital/uppercase. I just updated the R and N to be capital versions (capital R = stem + bowl + diagonal leg; capital N = two verticals + diagonal connector). In 7 bullets, one per letter, tell me what each letter looks like NOW:
- (a) the B — does it look like a capital "B"?
- (b) the R — does it now look like a capital "R" (stem + bowl + diagonal leg), NOT a lowercase "r"?
- (c) the A — does it look like a capital "A"?
- (d) the I — does it look like a capital "I"?
- (e) the N — does it now look like a capital "N" (two verticals + diagonal connector), NOT a lowercase "n"?
- (f) the S — does it look like a capital "S"?
- (g) End with: is the overall word "BRAINS" clearly readable with all capital letters? Any visual bugs?`
  ));
})();
