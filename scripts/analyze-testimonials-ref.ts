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
  console.log('===== HEYCLICKY TESTIMONIALS REFERENCE =====');
  console.log(await analyze(
    '/home/z/my-project/upload/Screenshot 1405-08-03 at 22.17.20.png',
    `This is the testimonials section of heyclicky.com — I'm building a pixel-faithful clone and need to match it exactly. Describe in extreme detail, organized by:

1. SECTION BACKGROUND — exact color, any texture/pattern
2. SECTION HEADLINE / TITLE — exact text, font weight, size, alignment, color
3. TWEET CARD GRID — number of columns, number of rows, gap between cards
4. TWEET CARD STRUCTURE — for each card describe:
   - Title bar (color, traffic lights present? header tint?)
   - Avatar (circular, position, color/photo)
   - Name (font weight, color, position relative to avatar)
   - Verified badge (if any, color, shape)
   - Handle (font, color, position)
   - Follow button (label, icon, position, color, shape)
   - Tweet body text (font, color, size, line height)
   - Date / timestamp (font, color, position)
   - Reply / heart counts (icon, color, position)
5. CARD HEADER TINTS — list the exact pastel tint color used in each card's title bar (the colored band at the top of each card)
6. CARD BORDER / SHADOW — border color, border radius, shadow style
7. BOTTOM CTA — text, layout, any decorative element next to it (image, icon?)
8. ANY OTHER DETAILS — kaomoji, stickers, badges, hover states visible?

Be EXTREMELY specific about colors and positions. I need to clone this pixel-perfect.`
  ));
})();
