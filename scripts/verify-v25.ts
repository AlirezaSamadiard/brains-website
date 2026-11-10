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
  console.log('===== PRICING SECTION (v25 — terminal-styled) =====');
  console.log(await analyze(
    '/home/z/my-project/scripts/v25-pricing.png',
    `This is my website's pricing section. The user wanted me to wrap the entire pricing UI (toggle + 3 cards + student discount) inside ONE macOS terminal window. In 6 bullets:
1. Is the entire pricing UI (toggle + cards + student discount) wrapped inside a single dark terminal-style window?
2. Does the terminal have macOS traffic lights (red/yellow/green) at the top-left of its title bar?
3. Does the terminal title bar look like a real macOS Terminal window title (with a path, git branch, etc.)?
4. Are there terminal-style command-prompt lines like "$ brainsbalance pricing --list" inside?
5. Are the 3 pricing cards visible as bright white panels against the dark terminal background?
6. Is the monthly/yearly toggle styled to fit the terminal theme (monospace font, dark bg)?
End with: any visual bugs? Does the design match the user's request?`
  ));
})();
