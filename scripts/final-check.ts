import ZAI from 'z-ai-web-dev-sdk';
import fs from 'fs';

async function compare(originalPath: string, clonePath: string, label: string) {
  const zai = await ZAI.create();
  const buf1 = fs.readFileSync(originalPath);
  const buf2 = fs.readFileSync(clonePath);
  const r = await zai.chat.completions.createVision({
    messages: [{ role: 'user', content: [
      { type: 'text', text: `Compare these two footer screenshots. The FIRST is the ORIGINAL heyclicky footer. The SECOND is MY CLONE for brainsbalance. I'm NOT trying to copy the brand name (I'm intentionally using "brainsbalance" not "heyclicky"). Just compare: (a) is my folder-art pattern now bigger and readable? (b) does the trash can look more 3D now? (c) does my laptop preview now show a sky-blue background with pricing cards visible? (d) does the 4-column link grid look good? (e) any visual bugs or layout issues? Be brief, 5 bullet points.` },
      { type: 'image_url', image_url: { url: `data:image/png;base64,${buf1.toString('base64')}` } },
      { type: 'image_url', image_url: { url: `data:image/png;base64,${buf2.toString('base64')}` } },
    ]}],
    thinking: { type: 'disabled' },
  });
  return r.choices[0]?.message?.content;
}

async function checkFa(imagePath: string) {
  const zai = await ZAI.create();
  const buf = fs.readFileSync(imagePath);
  const r = await zai.chat.completions.createVision({
    messages: [{ role: 'user', content: [
      { type: 'text', text: `This is my website in Farsi mode. Quick check (5 bullets): (a) is everything in Farsi script? (b) is the layout RTL? (c) any text overflow or layout bugs? (d) does the testimonials headline look reasonable in Farsi (not the long repeated pattern)? (e) does the footer folder-art still work?` },
      { type: 'image_url', image_url: { url: `data:image/png;base64,${buf.toString('base64')}` } },
    ]}],
    thinking: { type: 'disabled' },
  });
  return r.choices[0]?.message?.content;
}

(async () => {
  console.log('===== FOOTER (v5) =====');
  console.log(await compare(
    '/home/z/my-project/upload/Screenshot 1405-08-03 at 16.51.28.png',
    '/home/z/my-project/scripts/v5-en-final.png',
    'footer'
  ));
  console.log('\n===== FARSI (v5) =====');
  console.log(await checkFa('/home/z/my-project/scripts/v5-fa-final.png'));
})();
