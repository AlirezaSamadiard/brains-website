import ZAI from 'z-ai-web-dev-sdk';
import fs from 'fs';

async function compare(originalPath: string, clonePath: string, label: string) {
  const zai = await ZAI.create();
  const buf1 = fs.readFileSync(originalPath);
  const buf2 = fs.readFileSync(clonePath);
  const b64_1 = buf1.toString('base64');
  const b64_2 = buf2.toString('base64');

  const r = await zai.chat.completions.createVision({
    messages: [{ role: 'user', content: [
      { type: 'text', text: `Compare these two screenshots. The first is the ORIGINAL design I want to clone. The second is MY CLONE. Tell me, in 4-6 bullet points, what is SIMILAR between them and what is DIFFERENT (anything missing or wrong in my clone vs. the original). Be specific about colors, layout, text, and visual elements.` },
      { type: 'image_url', image_url: { url: `data:image/png;base64,${b64_1}` } },
      { type: 'image_url', image_url: { url: `data:image/png;base64,${b64_2}` } },
    ]}],
    thinking: { type: 'disabled' },
  });
  return r.choices[0]?.message?.content;
}

(async () => {
  console.log('\n===== TESTIMONIALS =====');
  console.log(await compare(
    '/home/z/my-project/upload/Screenshot 1405-08-03 at 16.51.18.png',
    '/home/z/my-project/scripts/verify-testimonials.png',
    'testimonials'
  ));
  console.log('\n===== PRICING =====');
  console.log(await compare(
    '/home/z/my-project/upload/Screenshot 1405-08-03 at 16.51.24.png',
    '/home/z/my-project/scripts/verify-pricing.png',
    'pricing'
  ));
})();
