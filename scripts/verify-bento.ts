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
  console.log('===== MOBILE BENTO LAYOUT =====');
  console.log(await analyze(
    '/home/z/my-project/scripts/v49-mobile-full.png',
    `This is the full mobile view (390px wide) of the brainsbalance website. In 6 bullets: (1) Is the headline readable in its card? (2) Are the download buttons easy to tap? (3) Are the character images well-sized and visible? (4) Is the video visible and properly sized? (5) Is the overall layout creative and organized (bento-grid style)? (6) Rate this mobile design 1-10 and say what's still needed.`
  ));
})();
