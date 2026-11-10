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
  console.log('===== FARSI FOOTER (DEFAULT) =====');
  console.log(await analyze(
    '/home/z/my-project/scripts/folder-fa-default.png',
    `This is the footer of a website in Farsi (Persian) mode, RTL layout. In 5 bullets: (a) can you see the folder-art spelling BRAINS BALANCE in the bottom? (b) is the layout RTL (trash on the right, laptop on the left, or any indication)? (c) is the text/word readable? (d) any visual bugs from RTL mode? (e) does the folder-art still look good?`
  ));
  console.log('\n===== FARSI FOOTER (HOVERED) =====');
  console.log(await analyze(
    '/home/z/my-project/scripts/folder-fa-hovered.png',
    `This is the Farsi-mode footer with one folder hovered (its lid should rotate open). In 4 bullets: (a) is one folder's lid visibly open? (b) does the rest of the word stay readable? (c) any visual issues in RTL mode? (d) is the hover animation working?`
  ));
})();
