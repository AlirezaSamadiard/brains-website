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
  console.log('===== FOOTER DOCK (v28) =====');
  console.log(await analyze(
    '/home/z/my-project/scripts/v28-dock.png',
    `This is the bottom of my website footer. I just added a macOS-style Dock component. In 5 bullets: (a) can you see a macOS-style dock (dark gray rounded bar with app icons)? (b) how many icons are visible? (c) do they look like macOS app icons (Finder, Calculator, Terminal, Mail, etc.)? (d) is there a copyright text below the dock? (e) any visual bugs?`
  ));
})();
