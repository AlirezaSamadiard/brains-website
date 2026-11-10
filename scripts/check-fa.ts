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
  console.log('===== FARSI VERSION ANALYSIS =====');
  console.log(await analyze(
    '/home/z/my-project/scripts/v4-fa.png',
    `This is my website in Farsi (Persian) mode. In 6-8 bullet points, tell me: (a) Is the text in Farsi script? (b) Is the layout direction RTL (right-to-left)? (c) Are the headlines and body text translated? (d) Are there any visual bugs, broken layouts, overlapping text, or alignment issues? (e) Does the navigation look right in RTL? (f) Does the footer folder-art still look good? Be specific about any visual issues.`
  ));
})();
