# Animation benchmark: what the best animated explainers do, December 2026

**Why:** the v1 storyboards for video 002 felt below par. This benchmark looks at the animated explainers that perform best, to find what they do differently.

## Method and limits
- **YouTube:** 19 searches with Agent Reach (380 results), covering Bible and theology animation, general animated explainers, animated history, and Shorts.
- **Looking inside the videos:** I can't watch video from here, because YouTube blocks downloads from this server. YouTube does publish three frames from inside every video (at about 25%, 50% and 75%), so I pulled those for the top 2 videos of 18 leading channels: 81 frames plus thumbnails.
- **TikTok and Instagram:** these can't be searched directly without a login, so I used web search over public analytics sites (tokgauge and similar) and public Instagram pages.
- **X (Twitter):** needs a login. It returned nothing useful.
- **Reddit:** no useful discussion of animation styles.

## Who wins, and what they look like

| Channel | Biggest result | Look (from the frames) |
|---|---|---|
| Kurzgesagt | 24.3M | Flat vector, fully saturated, every frame packed, strong glow lighting |
| TED-Ed | 16.1M | A different illustrator each time; painted backgrounds, big expressive characters, close framing |
| BibleProject | 12.8M (10.8M for animation) | Rich illustration and lighting, cinematic camera, mixed with a presenter |
| Historically / Serious History / Extra History | 2–11.5M | Simple, big-headed characters with **exaggerated faces**, saturated full-bleed backgrounds, maps, labels, jokes |
| Redeemed Zoomer, The Paint Explainer | 9.7M, 8.0M | Deliberately crude MS Paint drawing, but **bright full-bleed colour**, labels, speech bubbles and humour |
| Bible Animations | 6.4M | Line-art figures on lush full-bleed painted scenery |
| God Built | 0.7M | Doodle figures on parchment, but with big lettered banners and scrolls filling the frame |
| JudahSketch, Bible Chronicles | 1–2.7M | AI-generated 3D (Pixar-like). Top history channels now put "[No AI]" in their titles, which signals a backlash |
| TikTok/Instagram: Billy Jack Animates | 84K followers, 14% engagement | Hand-made 2D Bible cartoons, funny, short |
| TikTok: Bible Truths Animated | 492K followers | AI animation. High follower counts, with many "make it with AI" accounts copying the format |

## The finding: drawing quality isn't the gap

Some of the biggest channels (Redeemed Zoomer, The Paint Explainer, the stick-figure history channels) draw *more crudely* than our v1. They still win, because of six things almost all the top channels share, and v1 did none of them.

| # | What the winners do | What v1 did |
|---|---|---|
| 1 | **Fill the frame with colour.** Full-bleed, saturated backgrounds, with no empty paper. | Pale beige paper with lots of empty space |
| 2 | **Get close.** Characters are framed waist-up or tighter most of the time, with faces 25–40% of frame height. | Small full-body figures in wide shots |
| 3 | **Expressive faces.** Eye whites and pupils, strong eyebrows, mouths that change, characters looking at things and reacting. | Dot eyes, one-line mouths, no reactions |
| 4 | **Light and contrast.** Bold outlines, a light source (glow, rim light, night against lamp), and depth from foreground to background. | Low contrast, flat, beige on beige |
| 5 | **Constant motion.** Something changes every 2–4 seconds: blinks, glances, breathing, gestures, camera push-ins, objects moving. | Lines draw on, then the image holds |
| 6 | **Text as part of the picture.** Labels, banners, speech bubbles and stamps that land with the narration. | Scripture cards only |

Two more lessons:
- **Personality beats polish.** Humour and character (an exaggerated reaction, a visual joke) keep people watching. We can do this warmly without mocking anyone.
- **Avoid the AI look.** Audiences are starting to reward "[No AI]". Our hand-made look is an asset, and so is not paying for AI generation.

## The new format for our channel (v2)

We adopt the **techniques** above, not any one channel's look. That keeps your original rule: no copying another channel's style, characters or branding.

1. **Full-bleed scenes with light.** Every shot has a coloured setting and a light source. We keep the paper grain and a slight ink wobble as our signature.
2. **Shot sizes:** about 60% medium or close-up on a character, 25% wide establishing shots, 15% diagrams or Scripture cards.
3. **Character design:** bigger heads, eyes with whites and pupils, thick expressive brows, mouth shapes, simple hands, and a light and shadow side to each colour.
4. **Motion floor:** every shot has idle life (breathing, a blink every 2–4 seconds, glances that follow the story), plus a slow camera move. Nothing holds still for more than 3 seconds.
5. **A new beat every 3–5 seconds**, cut to the narration. Expressions and glances are keyed to specific words.
6. **Lettering in the scene:** for example, SEED written on screen, labels, stamps and banners. Scripture cards stay but appear less often.
7. **Warm humour where it fits:** small reactions and visual asides, never at anyone's expense.

**Reference frames:** `animation-frames-1.jpg` and `animation-frames-2.jpg` (contact sheets of the sampled frames, for internal study only).

**Proof:** `videos/002-prosperity-gospel/storyboard/v2/shot03-test.mp4`, an 8.5-second test of shot 3 (Daniel writes SEED), and `before-after.jpg`. What it shows:
- A close shot of Daniel in a lamp-lit room.
- Blinks and breathing.
- He writes SEED letter by letter.
- His eyes move up to the family photo, which glows; his brows lift and he softly smiles.
- He looks back down, sets his mouth, and slides the notes into the envelope.
- A slow push-in throughout.

## What v2 costs
- **Money:** nothing. It's still all local, code-drawn SVG.
- **Time:** each shot takes about 3–4 times longer to build than in v1. The render is about 8 seconds of compute per second of video.
- **Engine:** a shared character "rig" (face, eyes, brows, mouth, blink, breathing) is now worth building once. After that, each new shot mostly reuses it.
