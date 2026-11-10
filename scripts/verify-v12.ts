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
  console.log('===== HERO TOP @ 1280 (v12) =====');
  console.log(await analyze(
    '/home/z/my-project/scripts/v12-hero-top-1280.png',
    `This is the top portion of my website hero at 1280x800. The bug was that the kaomoji (Japanese emoticons like "^ ω ^", "¯\\_(ツ)_/¯", "∠( ᐛ 」∠)_") were all stacked on top of each other at the top-left, creating a "messy scribble" overlapping. After the fix, they should each be at distinct positions: ^ω^ at top-center, ¯\\_(ツ)_/¯ at upper-right, ∠( ᐛ 」∠)_ at far-right. In 5 bullets: (a) are the kaomoji at DISTINCT positions (not stacked on top of each other)? (b) is the "brainsbalance" headline visible? (c) is the navigation bar at the top visible? (d) are the macOS video windows (it-draws-too-omg.mov, brainsbalance-draw.mov, usecase.mov) at distinct positions? (e) any visual bugs?`
  ));
  console.log('\n===== HERO FULL @ 1280 (v12) =====');
  console.log(await analyze(
    '/home/z/my-project/scripts/v12-hero-full-1280.png',
    `This is the full hero at 1280x800. In 5 bullets: (a) is the "brainsbalance" headline visible and unobstructed? (b) are the scattered items (video windows, folders, kaomoji, stickers) all at distinct positions? (c) are there any items stacked on top of each other (the "scribble" bug)? (d) does the layout look like the heyclicky desktop metaphor? (e) any visual bugs?`
  ));
})();
