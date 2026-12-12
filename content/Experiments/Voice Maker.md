---
created: 2026-12-12
updated: 2026-12-12
share: true
ai: true
title: Letter voice maker
description: Turn a recording of someone reading the alphabet into a babbling game-character voice, one little sound per letter.
tags:
  - experiment
---

Characters in our game jam games don't have voice acting. They babble: as each letter of a line types out, a tiny clip of someone saying that letter plays, sped up and cut short. Every voice starts as a person reading A to Z into a mic.

This is the tool that does the cutting, rebuilt from the Python script we used for [Boatiful](https://github.com/Daspy11/ocean-gamejam). Record yourself, or load a recording, and it finds the letters, cleans them up and lets you hear the result typing out in a dialogue box.

<p><a class="internal" href="/experiments/voice-maker-app/" data-router-ignore>Open it full screen →</a></p>

<iframe data-router-ignore src="/experiments/voice-maker-app/" title="The letter voice maker" allow="microphone" style="width: 100%; height: 80vh; min-height: 560px; border: 1px solid var(--lightgray); border-radius: 8px;" loading="lazy"></iframe>

## Things to try

- Press *Record*, read each letter as it comes up, and leave a breath between them. The gaps are what the cutter looks for.
- If it doesn't find all 26, drag the yellow line up or down until it does. Click a letter on the waveform to hear its clip.
- Try the voices from Boatiful as starting points. Harry and Antoine are pitched down an octave and then played back at 1.8× speed.
- *Save voice pack* gives you a `.wav` with every letter in it and a `.json` that says where each one starts.

Nothing you record leaves your browser.
