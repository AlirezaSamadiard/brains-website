import ZAI from 'z-ai-web-dev-sdk';
import fs from 'fs';

async function compare(userScreenshot, currentScreenshot) {
  const zai = await ZAI.create();
  const buf1 = fs.readFileSync(userScreenshot);
  const buf2 = fs.readFileSync(currentScreenshot);
  const r = await zai.chat.completions.createVision({
    messages: [{ role: 'user', content: [
      { type: 'text', text: `Compare these two website screenshots. The FIRST is the user's desired layout. The SECOND is the current layout. In 5 bullets: (a) Are the video windows/images in similar positions? (b) Is the headline "brainsbalance" centered and visible? (c) Are the scattered items (folders, kaomoji, stickers) in similar positions? (d) What's different between the two layouts? (e) What positions need to change to match the first image?` },
      { type: 'image_url', image_url: { url: `data:image/png;base64,${buf1.toString('base64')}` } },
      { type: 'image_url', image_url: { url: `data:image/png;base64,${buf2.toString('base64')}` } },
    ]}],
    thinking: { type: 'disabled' },
  });
  return r.choices[0]?.message?.content;
}

(async () => {
  console.log('===== LAYOUT COMPARISON =====');
  console.log(await compare(
    '/home/z/my-project/upload/Screenshot 1405-08-05 at 08.11.57.png',
    '/home/z/my-project/scripts/v40-layout.png'
  ));
})();
