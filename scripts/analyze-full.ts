import ZAI from 'z-ai-web-dev-sdk';
import fs from 'fs';

async function analyze(imagePath: string, prompt: string) {
  const zai = await ZAI.create();
  const buf = fs.readFileSync(imagePath);
  const b64 = buf.toString('base64');
  const mime = 'image/png';
  const r = await zai.chat.completions.createVision({
    messages: [{ role: 'user', content: [
      { type: 'text', text: prompt },
      { type: 'image_url', image_url: { url: `data:${mime};base64,${b64}` } },
    ]}],
    thinking: { type: 'disabled' },
  });
  return r.choices[0]?.message?.content;
}

const prompt = `You are reverse-engineering this website screenshot for an exact pixel-faithful clone. Be EXTREMELY detailed and structured.

For each section of this page, give me:
1. SECTION NAME (e.g. "features", "testimonials", "pricing", "footer")
2. BACKGROUND (exact color/gradient — e.g. "blue sky with white clouds", "cream dot grid", "black terminal")
3. ALL TEXT — every heading, subheading, paragraph, button label, link, list item — VERBATIM, in order top to bottom
4. LAYOUT — describe each card / column / row arrangement precisely
5. COLOR PALETTE — exact hex codes if you can estimate them
6. TYPOGRAPHY — font weight, size estimates, alignment per element
7. ICONS / IMAGES / DECORATIONS — every visual element with its position
8. INTERACTIVE ELEMENTS — buttons, toggles, accordions, their exact appearance and labels

CRITICAL: For each card or element, give me its exact dimensions estimate, position in the layout (left/center/right, row), and any rotation / shadow / border styling.

Also note any unique design touches like:
- macOS-window-style cards with traffic lights
- terminal/code-style boxes
- folder-pattern art (folders forming shapes)
- chat bubbles
- "popular" badges / ribbons
- monthly/yearly toggle switches
- stickers like "just ship it"

Be exhaustive. I need to rebuild this exactly.`;

const files = [
  '/home/z/my-project/upload/Screenshot 1405-08-03 at 16.51.10.png',
  '/home/z/my-project/upload/Screenshot 1405-08-03 at 16.51.18.png',
  '/home/z/my-project/upload/Screenshot 1405-08-03 at 16.51.24.png',
  '/home/z/my-project/upload/Screenshot 1405-08-03 at 16.51.28.png',
];

(async () => {
  for (const f of files) {
    console.log('\n========== ' + f.split('/').pop() + ' ==========\n');
    const result = await analyze(f, prompt);
    console.log(result);
  }
})();
