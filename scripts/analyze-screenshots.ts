import ZAI from 'z-ai-web-dev-sdk';
import fs from 'fs';

async function analyzeImage(imagePath: string, prompt: string) {
  const zai = await ZAI.create();
  const imageBuffer = fs.readFileSync(imagePath);
  const base64Image = imageBuffer.toString('base64');
  const mimeType = imagePath.endsWith('.png') ? 'image/png' : 'image/jpeg';

  const response = await zai.chat.completions.createVision({
    messages: [
      {
        role: 'user',
        content: [
          { type: 'text', text: prompt },
          { type: 'image_url', image_url: { url: `data:${mimeType};base64,${base64Image}` } },
        ],
      },
    ],
    thinking: { type: 'disabled' },
  });

  return response.choices[0]?.message?.content;
}

const prompt = `You are a UI/UX designer reverse-engineering this website screenshot for an exact pixel-faithful clone. Describe EVERY visible element in extreme detail, organized as:

1. OVERALL LAYOUT & BACKGROUND:
- Background color (exact shade, e.g. "warm off-white #F4EFE6")
- Is it a flat color, gradient, or has texture?
- Any patterns, dots, grain?
- Approximate page width and overall feel (centered? full-width?)

2. TOP NAVIGATION BAR (if any):
- Exact text of every link in order, left to right
- Font weight, size, color
- Background of nav (transparent over content? solid?)
- Logo: text or image? exact color
- Any CTA button? color, shape (pill/rect), text, position

3. HERO SECTION (main headline area):
- Main headline: exact text, exact font (serif/sans?), weight, size, color, alignment
- Subheadline: exact text, font, size, color
- Any decorative elements near the headline (kaomoji? emoji? marks?)
- CTAs: exact text, shape, color, position, icon if any

4. THE DESKTOP/METAPHOR LAYOUT (this is critical — describe the scattered element layout):
The site appears to use a "macOS desktop" metaphor with scattered items. List EVERY scattered element you can see, with its approximate position (top-left/center/bottom-right etc.) and what it is:
- Video windows (filename in title bar? like "usecase.mov"? position?)
- Folder icons (which ones, position, label)
- Trash can icon (position, label)
- Sticky notes / kaomoji text (exact text like "¯\\_(ツ)_/¯" or "ω", position)
- Name stickers / labels
- Any "stickers" with logos (e.g. "buildspace")
- Cursor arrows

For each video window, describe:
- Title bar text (the .mov filename)
- The video thumbnail content (what's shown)
- Border style, rounded corners, drop shadow
- Position relative to others (overlapping? stacked? scattered?)
- Rotation if any (slight tilt?)

5. VIDEO WINDOWS DETAIL:
For each video window you can see, give me:
- The .mov filename shown in the title bar
- The thumbnail content (e.g. "person at a desk", "convenience store scene", "screenshot of an app")
- Whether it has a play button overlay
- Color/feel of the thumbnail
- Approximate width/height in pixels

6. BELOW THE FOLD / SECOND SECTION:
- Is there a second section below the desktop area?
- What's in it? (a big video thumbnail with caption "this week i'm adding memory"?)
- Exact caption text
- Position of "play video" button

7. COLORS (give hex codes if you can estimate them):
- Background color
- Headline color
- Body text color
- Video window frame color
- Accent colors (any pink, coral, peach?)
- Folder colors

8. TYPOGRAPHY:
- Headline font (looks serif or sans? rounded? sharp?)
- Body font
- Mono font used for filenames (monospace?)

9. INTERACTIVE / FUN ELEMENTS:
- Are items draggable? (mention if they look draggable)
- Any hover effects visible?
- Kaomoji characters used (list them all)

10. ANY OTHER DETAILS I MIGHT MISS

Be EXTREMELY specific. This is for building a pixel-accurate clone. Don't generalize — give me exact positions, exact text, exact colors.`;

(async () => {
  const files = [
    '/home/z/my-project/upload/Screenshot 1405-08-03 at 16.29.07.png',
    '/home/z/my-project/upload/Screenshot 1405-08-03 at 16.31.02.png',
  ];
  for (const f of files) {
    console.log('\n========== ' + f + ' ==========\n');
    const result = await analyzeImage(f, prompt);
    console.log(result);
  }
})();
