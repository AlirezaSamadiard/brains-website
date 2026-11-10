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
  console.log(await analyze(
    '/home/z/my-project/upload/Screenshot 1405-08-03 at 22.17.20.png',
    `Look only at the VERY TOP of this screenshot — the section headline. The headline appears to be partially cut off at the top of the viewport. Tell me in 3 short bullets:
1. What is the FULL headline text visible (even partially)? Look for the large bold black text at the top.
2. Is the text in lowercase, uppercase, or mixed case?
3. Is it a single line or multiple lines? Is the text "everybody made it look easy" or "they use it everyday" or something else?`
  ));
})();
