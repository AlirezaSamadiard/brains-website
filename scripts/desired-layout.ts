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
  console.log('===== USER DESIRED LAYOUT =====');
  console.log(await analyze(
    '/home/z/my-project/upload/Screenshot 1405-08-05 at 08.21.27.png',
    `This is the desired initial layout for the brainsbalance website hero. List EVERY visible scattered element with its approximate position as (x, y) coordinates relative to the top-left of the page content area. For each element include:
1. What it is (video window name, sticker, kaomoji, folder, icon, etc.)
2. Approximate x position (0-1200 range)
3. Approximate y position (0-1200 range)
4. Whether it's top-half or bottom-half of the page
Be very specific - I need to position these elements exactly.`
  ));
})();
