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
  console.log('===== USER SCREENSHOT =====');
  console.log(await analyze(
    '/home/z/my-project/upload/Screenshot 1405-08-03 at 19.11.55.png',
    `This is a screenshot of my website (brainsbalance). The page background is a dot-grid pattern. In the screenshot there's a messy black scribble/overlap in the upper-middle area that looks like a bug — items stacked on top of each other. In 5 bullets: (a) describe what you see at the top of the page (any visible navigation, links)? (b) describe the messy scribble — does it look like overlapping UI elements like video windows or folders? (c) can you make out the "brainsbalance" headline anywhere? (d) are there any download buttons visible? (e) where on the page is the messy overlap located (top, middle, bottom)?`
  ));
})();
