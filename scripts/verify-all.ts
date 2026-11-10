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
  console.log('===== HERO @ 1032x530 (user\'s exact viewport) =====');
  console.log(await analyze(
    '/home/z/my-project/scripts/hero-fixed-1032.png',
    `This is my website hero at the user's exact viewport size 1032x530. In 5 bullets: (a) is the "brainsbalance" headline clearly visible and NOT overlapped by anything? (b) is the subhead "an ai buddy that lives on your computer" visible? (c) are the download buttons (download for mac / download for windows) visible? (d) is anything overlapping the headline area or hiding it? (e) any visual bugs?`
  ));

  console.log('\n===== HERO @ 1280x800 (desktop) =====');
  console.log(await analyze(
    '/home/z/my-project/scripts/hero-fixed-1280.png',
    `This is my website hero at desktop 1280x800. In 4 bullets: (a) is the "brainsbalance" headline clearly visible? (b) are the scattered macOS video windows / folders / kaomoji visible around the headline? (c) is the headline overlapped by anything? (d) any visual bugs?`
  ));

  console.log('\n===== HERO @ 390x844 (mobile) =====');
  console.log(await analyze(
    '/home/z/my-project/scripts/hero-fixed-390.png',
    `This is my website hero on mobile 390x844. In 4 bullets: (a) is the "brainsbalance" headline clearly visible? (b) is the subhead + download buttons visible? (c) are scattered items hidden (they should be on mobile)? (d) any visual bugs?`
  ));

  console.log('\n===== FOOTER @ 1280x800 =====');
  console.log(await analyze(
    '/home/z/my-project/scripts/footer-fixed-1280.png',
    `This is my website footer at desktop 1280x800. The footer has folder-art made of blue macOS folder icons spelling "BRAINS BALANCE". In 5 bullets: (a) can you read the entire word "BRAINS BALANCE" spelled by folders? Is it fully visible, not cut off? (b) is the trash can visible in the lower-left? (c) is the laptop preview visible in the lower-right? (d) is the 4-column link grid visible at the top of the footer? (e) any visual issues?`
  ));

  console.log('\n===== FOOTER @ 1032x530 =====');
  console.log(await analyze(
    '/home/z/my-project/scripts/footer-fixed-1032.png',
    `This is my website footer at smaller desktop 1032x530. In 5 bullets: (a) is the folder-art "BRAINS BALANCE" visible? Is it scrollable/cut off? (b) does the trash can + laptop preview look good? (c) any layout issues at this smaller width? (d) is the entire word readable? (e) any visual bugs?`
  ));
})();
