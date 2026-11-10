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
  console.log('===== DEFAULT FOOTER =====');
  console.log(await analyze(
    '/home/z/my-project/scripts/folder-default.png',
    `This is the footer of a website. The bottom of the page shows folder-art made of macOS-style blue folder icons arranged to spell the word "BRAINS BALANCE" (or similar). In 5 bullets: (a) can you read the word spelled by the folders? (b) are the folders visible and recognizable as macOS folders? (c) is the trash can present in the lower-left? (d) is the laptop preview present in the lower-right? (e) any visual issues?`
  ));
  console.log('\n===== FOLDER HOVERED =====');
  console.log(await analyze(
    '/home/z/my-project/scripts/folder-hovered.png',
    `This is the same footer but with the cursor hovering over one of the folder icons in the folder-art. The folder's lid should rotate open (like a real macOS folder opening). In 5 bullets: (a) is one folder's lid visibly open / rotated up compared to the others? (b) can you see the inside of the opened folder? (c) does the rest of the folder-art (the word) still look readable? (d) is the hovered folder lifted/highlighted? (e) any visual issues?`
  ));
})();
