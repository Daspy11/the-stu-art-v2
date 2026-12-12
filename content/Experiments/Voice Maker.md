---
created: 2026-12-12
updated: 2026-12-12
share: true
ai: true
layout: full
title: Letter voice maker
description: Turn a recording of someone reading the alphabet into a babbling game-character voice, one little sound per letter.
tags:
  - experiment
---

Characters in our game jam games don't have voice acting. They babble: as each letter of a line types out, a tiny clip of someone saying that letter plays, sped up and cut short. Every voice starts as a person reading A to Z into a mic.

This is the tool that does the cutting, rebuilt from the Python script we used for [Boatiful](https://github.com/Daspy11/ocean-gamejam). Record yourself, or load a recording, and it finds the letters, cleans them up and lets you hear the result typing out in a dialogue box.

<p><a class="internal" href="/experiments/voice-maker-app/" data-router-ignore>Open it full screen →</a></p>

<iframe data-router-ignore data-fit src="/experiments/voice-maker-app/" title="The letter voice maker" allow="microphone" scrolling="no"></iframe>

## Things to try

- Press *Record*, read each letter as it comes up, and leave a breath between them. The gaps are what the cutter looks for.
- It sorts out the usual slips by itself: mouth clicks and breaths, a letter that breaks in two (W is two syllables), and two letters said without a gap. The cutting controls only show up if it still can't find all 26, or if you ask for them.
- Try the lines under *Hear it talk*: a shopkeeper, a villain, a scream.
- Try the voices from Boatiful as starting points. Harry and Antoine are pitched down an octave and then played back at 1.8× speed.
- *Save voice pack* gives you a `.wav` with every letter in it and a `.json` that says where each one starts.

Nothing you record leaves your browser.
