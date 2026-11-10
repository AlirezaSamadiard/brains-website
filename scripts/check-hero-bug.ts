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
  console.log('===== HERO BUG ANALYSIS =====');
  console.log(await analyze(
    '/home/z/my-project/upload/Screenshot 1405-08-03 at 16.52.12.png',
    `This is a screenshot of my website hero. The page title should read "brainsbalance" (with "brains" in black and "balance" in blue), plus the subheadline "an ai buddy that lives on your computer", plus two download buttons (download for mac / download for windows). 

I'm seeing a BUG where parts of the hero are obscured or overlapping. In 5-7 bullets, describe EXACTLY: (a) what's overlapping the "brainsbalance" headline? (b) what scattered items are blocking the headline? (c) what scattered items are blocking the subhead and download buttons? (d) are there any scattered items visible at all (videos, folders, stickers, kaomoji)? (e) is the headline visible AT ALL or fully blocked? (f) any other visual bugs? Be very specific about positions and what items are causing the issue.`
  ));
})();
