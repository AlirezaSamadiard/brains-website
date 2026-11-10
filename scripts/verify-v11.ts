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
  console.log('===== HERO @ 1280 (v11) =====');
  console.log(await analyze(
    '/home/z/my-project/scripts/hero-1280-current.png',
    `This is my website hero at 1280x800. In 5 bullets: (a) is the "brainsbalance" headline visible? (b) are the scattered items (video windows, folders, kaomoji) visible around the headline? (c) do they appear to be at distinct positions (not bunched at the top)? (d) does the layout look like the heyclicky desktop metaphor? (e) any visual bugs?`
  ));
  console.log('\n===== FOOTER @ 1280 EN (v11) =====');
  console.log(await analyze(
    '/home/z/my-project/scripts/v11-footer-1280.png',
    `This is my website footer at 1280x800. The folder-art should spell "BRAINS" (6 letters). In 5 bullets: (a) is the word "BRAINS" centered horizontally on the page (not stuck to the left)? (b) is the entire word "BRAINS" clearly visible? (c) are the folder icons big and clearly recognizable? (d) is the trash can + laptop preview visible? (e) any visual bugs?`
  ));
  console.log('\n===== FOOTER @ 1280 FA (v11) =====');
  console.log(await analyze(
    '/home/z/my-project/scripts/v11-footer-fa.png',
    `This is my website footer at 1280x800 in Farsi (RTL) mode. The folder-art should spell "BRAINS" (6 letters). In 5 bullets: (a) is the word "BRAINS" centered horizontally? (b) is the entire word visible? (c) is the Farsi text in the link columns correct? (d) is the trash can + laptop preview visible? (e) any visual bugs?`
  ));
})();
