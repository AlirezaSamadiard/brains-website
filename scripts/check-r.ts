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
  console.log('===== FOCUS ON R LETTER =====');
  console.log(await analyze(
    '/home/z/my-project/scripts/v16-footer-current.png',
    `This is the footer of my website. The folder-art is made of blue macOS folder icons in a 7-row × 5-column grid per letter, spelling the word "BRAINS". I need to focus on the SECOND letter — the "R". 

Describe ONLY the "R" letter in detail (5 bullets):
1. What does the R letter look like? Does it look like a proper lowercase "r"?
2. Does it have any visual bug, like a missing folder, an extra folder, or an awkward shape?
3. Specifically: how does the top-right "notch" / "ear" of the r look? Is it connected cleanly to the stem, or does it have a gap, an isolated folder, or a weird shape?
4. Is the vertical stem continuous (all 5 bottom rows have a folder in the left column)?
5. What's the actual letter shape — does it look more like an "r", "n", "P", "h", or something else?

Be very specific about the geometry — count folders if you can.`
  ));
})();
