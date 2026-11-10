import ZAI from 'z-ai-web-dev-sdk';
import fs from 'fs';

async function analyze(imagePath: string, prompt: string) {
  const zai = await ZAI.create();
  const buf = fs.readFileSync(imagePath);
  const r = await zai.chat.completions.createVision({
    messages: [{ role: 'user', content: [
      { type: 'text', text: prompt },
      { type: 'image_url', image_url: { url: `data:image/jpeg;base64,${buf.toString('base64')}` } },
    ]}],
    thinking: { type: 'disabled' },
  });
  return r.choices[0]?.message?.content;
}

(async () => {
  console.log('===== HEYCLICKY MOBILE HAMBURGER MENU =====');
  console.log(await analyze(
    '/home/z/my-project/upload/IMG_8993.png.jpeg',
    `This is the hamburger menu / mobile nav of heyclicky.com — I'm building a pixel-faithful clone (rebranded as brainsbalance) and need to match this design exactly. Describe in extreme detail, organized by:

1. OVERALL LAYOUT — full screen overlay? covers the page? what's the background color/texture? is there a status bar at top with time/battery?

2. TOP ROW (3 items):
   - leftmost: "buildspace" — describe the button (icon + text + color + shape)
   - middle: "farza's airpods" — describe
   - right: "get heyclicky" — describe (color, link-style or button-style)

3. NAV GRID (6 buttons): for EACH button (home, features, pricing, trust, changelog, careers) describe:
   - exact label text
   - size and shape (square? pill? rounded?)
   - background color (white? light gray?)
   - border / shadow style (neumorphism?)
   - font weight and color
   - icon if any
   - position in the grid (row 1 col 1, row 1 col 2, etc.)

4. MUSIC WIDGET on the right (top corner):
   - "iPod Touch" header — color, font
   - song name, artist name (Ninajirachi)
   - album art (square image, position, size)
   - play controls if visible
   - background color / style of the widget

5. BACKGROUND:
   - exact color (looks like light gray with dot-grid?)
   - any texture or pattern

6. TYPOGRAPHY:
   - nav button font (sans-serif, weight, size)
   - top row text font

Be EXTREMELY specific — colors (give hex estimates), sizes, border radius, shadow styles. I need to clone this pixel-perfect.`
  ));
})();
