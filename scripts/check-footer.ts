import ZAI from 'z-ai-web-dev-sdk';
import fs from 'fs';

async function compare(originalPath: string, clonePath: string, label: string) {
  const zai = await ZAI.create();
  const buf1 = fs.readFileSync(originalPath);
  const buf2 = fs.readFileSync(clonePath);

  const r = await zai.chat.completions.createVision({
    messages: [{ role: 'user', content: [
      { type: 'text', text: `I'm building a pixel-faithful clone of the FIRST image (the original). The SECOND image is my current clone. For the FOOTER specifically, tell me in 5-7 bullet points what's WRONG or MISSING in my clone versus the original. Be very specific — focus on: (a) folder-art pattern (does it spell something recognizable? is it visible?), (b) trash can position & style, (c) laptop preview position & content, (d) the 4-column link grid (text alignment, layout), (e) copyright text, (f) overall positioning & spacing. Don't comment on browser chrome.` },
      { type: 'image_url', image_url: { url: `data:image/png;base64,${buf1.toString('base64')}` } },
      { type: 'image_url', image_url: { url: `data:image/png;base64,${buf2.toString('base64')}` } },
    ]}],
    thinking: { type: 'disabled' },
  });
  return r.choices[0]?.message?.content;
}

(async () => {
  console.log('===== FOOTER COMPARISON =====');
  console.log(await compare(
    '/home/z/my-project/upload/Screenshot 1405-08-03 at 16.51.28.png',
    '/home/z/my-project/scripts/current-footer.png',
    'footer'
  ));
})();
