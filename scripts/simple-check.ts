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
  console.log(await analyze(
    '/home/z/my-project/scripts/v14-features-final.png',
    `Describe what you see in this image in 5 short bullet points. Don't output HTML. Just plain text bullets describing: 1) the main content shown, 2) any text/labels visible, 3) any cursor/selection overlay, 4) any chat bubbles and their text, 5) the macOS-style window frame.`
  ));
})();
