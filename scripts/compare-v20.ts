import ZAI from 'z-ai-web-dev-sdk';
import fs from 'fs';

async function compare(originalPath: string, clonePath: string) {
  const zai = await ZAI.create();
  const buf1 = fs.readFileSync(originalPath);
  const buf2 = fs.readFileSync(clonePath);
  const r = await zai.chat.completions.createVision({
    messages: [{ role: 'user', content: [
      { type: 'text', text: `Compare these two testimonials sections. The FIRST is the original heyclicky testimonials page (the design I want to clone). The SECOND is MY redesigned testimonials section. I want a pixel-faithful clone but I'm intentionally rebranding as "brainsbalance" (not heyclicky) — so don't flag the brand name as a difference, and the testimonial card bodies / user names are the same in both.

Compare in 6 bullets:
1. Background color — does my clone match the original's background?
2. Card layout / grid — does my clone have the same 3×3 grid of macOS-window cards?
3. Card title bar — does my clone have the same pastel-colored macOS title bar with traffic lights and a close X?
4. Avatar — does my clone now use ROUNDED SQUARE avatars (not circles) like the original?
5. Card border / shadow — does my clone have the same subtle border + soft shadow?
6. Bottom CTA — does my clone have the rotated dark image to the left of the "25,000+ happy users" text like the original?

End with one final bullet: what's STILL different that I should fix?` },
      { type: 'image_url', image_url: { url: `data:image/png;base64,${buf1.toString('base64')}` } },
      { type: 'image_url', image_url: { url: `data:image/png;base64,${buf2.toString('base64')}` } },
    ]}],
    thinking: { type: 'disabled' },
  });
  return r.choices[0]?.message?.content;
}

(async () => {
  console.log('===== TESTIMONIALS COMPARISON (v20) =====');
  console.log(await compare(
    '/home/z/my-project/upload/Screenshot 1405-08-03 at 22.17.20.png',
    '/home/z/my-project/scripts/v20-testimonials.png'
  ));
})();
