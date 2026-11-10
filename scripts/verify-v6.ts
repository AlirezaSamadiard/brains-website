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
  console.log('===== HERO @ 1032x530 (v6) =====');
  console.log(await analyze(
    '/home/z/my-project/scripts/v6-hero-1032.png',
    `This is my website hero at the user's exact viewport size 1032x530. In 5 bullets: (a) is the "brainsbalance" headline clearly visible and NOT overlapped by anything? (b) is the subhead "an ai buddy that lives on your computer" visible? (c) are the download buttons visible? (d) is anything overlapping the headline? (e) any visual bugs? Note: a red "1 Issue" badge in the corner is just the dev tools error indicator, not a real page bug.`
  ));

  console.log('\n===== HERO @ 1280x800 (v6) =====');
  console.log(await analyze(
    '/home/z/my-project/scripts/v6-hero-1280.png',
    `This is my website hero at desktop 1280x800. In 4 bullets: (a) is the "brainsbalance" headline clearly visible? (b) are the scattered items visible around the headline? (c) is the headline overlapped? (d) any visual bugs? Note: red "1 Issue" badge is dev tools.`
  ));

  console.log('\n===== HERO @ 390x844 mobile (v6) =====');
  console.log(await analyze(
    '/home/z/my-project/scripts/v6-hero-390.png',
    `This is my website hero on mobile 390x844. In 4 bullets: (a) is the "brainsbalance" headline fully visible (NOT truncated)? (b) is the subhead + download buttons visible? (c) are the scattered items hidden on mobile (they should be)? (d) any visual bugs?`
  ));

  console.log('\n===== FOOTER @ 1280x800 (v6) =====');
  console.log(await analyze(
    '/home/z/my-project/scripts/v6-footer-1280.png',
    `This is my website footer at desktop 1280x800. The footer has folder-art spelling "BRAINS BALANCE" made of blue macOS folder icons. In 5 bullets: (a) is the entire word "BRAINS BALANCE" fully visible? Is it cut off on the right? (b) is the trash can visible in the lower-left? (c) is the laptop preview visible in the lower-right? (d) is the 4-column link grid visible? (e) any visual issues?`
  ));

  console.log('\n===== FOOTER @ 1032x530 (v6) =====');
  console.log(await analyze(
    '/home/z/my-project/scripts/v6-footer-1032.png',
    `This is my website footer at 1032x530. In 5 bullets: (a) is the entire "BRAINS BALANCE" word visible? (b) if cut off, is the container scrollable so the user can scroll horizontally to see the whole word? (c) is the trash can + laptop preview good? (d) is the 4-column link grid visible? (e) any visual bugs?`
  ));
})();
