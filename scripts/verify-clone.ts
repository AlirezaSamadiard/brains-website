import ZAI from 'z-ai-web-dev-sdk';
import fs from 'fs';

async function analyze(imagePath: string, prompt: string) {
  const zai = await ZAI.create();
  const buf = fs.readFileSync(imagePath);
  const b64 = buf.toString('base64');
  const r = await zai.chat.completions.createVision({
    messages: [{ role: 'user', content: [
      { type: 'text', text: prompt },
      { type: 'image_url', image_url: { url: `data:image/png;base64,${b64}` } },
    ]}],
    thinking: { type: 'disabled' },
  });
  return r.choices[0]?.message?.content;
}

(async () => {
  // Split my full-page screenshot into the 4 main sections and compare each against the original

  // First, get an overview of the full clone
  console.log('===== MY CLONE (full page) =====');
  console.log(await analyze(
    '/home/z/my-project/scripts/verify-v3-full.png',
    `This is a screenshot of my website clone. Describe each section from top to bottom in 2-3 sentences per section: hero, features, testimonials, pricing, faq, footer. Note the background color, headline text, and any visual motifs (macOS windows, blue sky, chat bubbles, folder art) for each.`
  ));
})();
