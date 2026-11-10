import ZAI from 'z-ai-web-dev-sdk';
import fs from 'fs';

async function compare(originalPath: string, clonePath: string) {
  const zai = await ZAI.create();
  const buf1 = fs.readFileSync(originalPath);
  const buf2 = fs.readFileSync(clonePath);
  const r = await zai.chat.completions.createVision({
    messages: [{ role: 'user', content: [
      { type: 'text', text: `Compare these two testimonials sections. The FIRST is the original heyclicky testimonials page (the design I want to clone). The SECOND is MY redesigned testimonials section. I'm intentionally rebranding as "brainsbalance" (not heyclicky) — don't flag the brand name as a difference. I also don't have the real user profile photos so I'm using colored rounded-square avatars with initials.

Compare in 6 bullets:
1. Background color — does my clone match the original's light gray background?
2. Card layout — same 3×3 grid of macOS-window cards?
3. Card title bar — same pastel-colored macOS title bar with traffic lights + close X?
4. Avatar — does my clone now use rounded-SQUARE avatars (border-radius ~6px) instead of circles?
5. Card border + shadow — does my clone have the visible light border + soft drop shadow?
6. Bottom CTA — does my clone have the rotated dark image to the left of the "25,000+ happy users" text?

End with: what's STILL different that I should fix? (excluding the brand-name and avatar-photo differences which are intentional)` },
      { type: 'image_url', image_url: { url: `data:image/png;base64,${buf1.toString('base64')}` } },
      { type: 'image_url', image_url: { url: `data:image/png;base64,${buf2.toString('base64')}` } },
    ]}],
    thinking: { type: 'disabled' },
  });
  return r.choices[0]?.message?.content;
}

(async () => {
  console.log('===== TESTIMONIALS COMPARISON (v21) =====');
  console.log(await compare(
    '/home/z/my-project/upload/Screenshot 1405-08-03 at 22.17.20.png',
    '/home/z/my-project/scripts/v21-testimonials.png'
  ));
})();
