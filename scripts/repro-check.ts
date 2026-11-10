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
  console.log('===== MY HERO AT 1032x530 =====');
  console.log(await analyze(
    '/home/z/my-project/scripts/hero-bug-repro.png',
    `This is my website hero at 1032x530 viewport. In 5 bullets: (a) is the "brainsbalance" headline visible? (b) is the subhead "an ai buddy that lives on your computer" visible? (c) are the download buttons visible? (d) are there scattered items overlapping the headline/center? (e) is the layout broken in any way?`
  ));
})();
