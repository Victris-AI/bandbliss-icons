# bandbliss-icons

Modern 24×24 Pure Monotone Solid musical instrument, gear & notation icon library (164 icons) built for npm, React, Vue, Svelte, Figma, and raw SVG.

**[Browse all the BandBliss icons at icons.bandbliss.com](https://icons.bandbliss.com)**

[Made by BandBliss, software for running bands, orchestras and choirs](https://bandbliss.com)

## Install

```bash
npm install bandbliss-icons
```

## Tree-Shakeable Usage (React)

```jsx
// Named barrel import (tree-shaken automatically via "sideEffects": false + /*#__PURE__*/)
import { ElectricGuitarIcon } from "bandbliss-icons/react";

// Or direct per-icon deep import for fastest dev cold-starts
import ElectricGuitarIcon from "bandbliss-icons/react/icons/electric-guitar";

export function PlayerToolbar() {
  return (
    <>
      {/* Decorative icon (renders aria-hidden="true" focusable="false") */}
      <ElectricGuitarIcon size={24} />

      {/* Meaningful icon (renders role="img" + aria-labelledby) */}
      <ElectricGuitarIcon size={24} title="Electric Guitar" />
    </>
  );
}
```

## Vue 3 & Svelte

```js
import { ElectricGuitarIcon } from "bandbliss-icons/vue";
import { ElectricGuitarIcon as SvelteIcon } from "bandbliss-icons/svelte";
```

## CDN / SVG Sprite

```html
<svg width="24" height="24" aria-hidden="true" focusable="false">
  <use href="https://cdn.jsdelivr.net/npm/bandbliss-icons@1.0.2/icons/sprite.svg#bb-electric-guitar" />
</svg>
```

## Icon Library Best Practices Built In
- **True tree-shaking**: Individual per-icon ESM modules, pure re-export barrels, `/*#__PURE__*/` annotations, and `"sideEffects": false`
- **Subpath exports & TypeScript**: `types`-first `exports` map with per-icon deep imports and strict `.d.ts` declarations
- **Reusable geometry**: Transparent openings use native SVG contours, so repeated instances need no masks or shared paint IDs
- **Accessible by default**: Automatic `aria-hidden="true"` + `focusable="false"`, switching cleanly to `role="img"` when `title` or `aria-label` is passed
- **SVG sprite**: Each `<symbol>` is self-contained and inherits `currentColor` from its host
- **Metadata manifest**: Ships `icons.json` for search, Iconify indexing, and design-system tooling

## Icons

### Band & Studio (16)

Electric Guitar, Acoustic Guitar, Bass Guitar, Drum Kit, Snare Drum, Hi-Hat Cymbals, Synthesizer, MIDI Controller, Hollow-Body Guitar, Vibraphone, Electric Organ, Upright Piano, Flugelhorn, Crash / Ride Cymbal, Cajon, Cowbell

### Classical & Orchestral (26)

Grand Piano, Violin, Cello, Double Bass, Concert Harp, Trumpet, French Horn, Trombone, Tuba, Concert Flute, Clarinet, Bass Clarinet, Alto Saxophone, Tenor Saxophone, Baritone Saxophone, Oboe, Bassoon, Timpani, Viola, Euphonium, Tubular Bells, Marimba, Orchestral Cymbals, Triangle, Concert Bass Drum, Orchestral Gong

### Folk & World (16)

Ukulele, Banjo, Mandolin, Accordion, Harmonica, Bagpipes, Pan Flute, Djembe, Conga Drum, Bongos, Tambourine, Maracas, Sitar, Erhu, Kalimba, Xylophone

### Gear & Objects (14)

Stage Microphone, Condenser Mic, Turntable, DJ Mixer, Guitar Amplifier, Effects Pedal, Metronome, Monitor Headphones, Guitar Pick, Capo, Conductor Stand, Conductor's Baton, Tuning Fork, Sheet Music

### Music Notation (92)

Treble Clef, Bass Clef, Alto Clef, Quarter Note, Eighth Note, Beamed Eighth Notes, Whole Rest, Half Rest, Quarter Rest, Eighth Rest, Sixteenth Rest, Thirty Second Rest, Sharp, Flat, Natural, Fermata, End Repeat, Common Time, Cut Time, 2/2 Time, 3/2 Time, 2/4 Time, 3/4 Time, 4/4 Time, 5/4 Time, 3/8 Time, 5/8 Time, 6/8 Time, 7/8 Time, 9/8 Time, 12/8 Time, Whole Note, Half Note, Sixteenth Note, Thirty Second Note, Dotted Quarter Note, Multimeasure Rest, Double Sharp, Double Flat, Music Staff, Double Barline, Final Barline, Start Repeat, Coda, Segno, Staccato, Tenuto, Accent, Marcato, Breath Mark, Caesura, Crescendo, Diminuendo, Trill, Up Bow, Down Bow, Neutral Clef, Breve Note, Sixty Fourth Note, Breve Rest, Sixty Fourth Rest, Single Barline, Measure Repeat, First Ending, Second Ending, Staccatissimo, Tenuto Staccato, Slur, Tie, Triplet, Upper Mordent, Lower Mordent, Turn, Arpeggio, Tremolo, Harmonic Circle, Pedal Release, Sustain Pedal Bracket, Glissando, Ledger Line, Ottava Up, Ottava Down, Piano Dynamic, Pianissimo, Pianississimo, Mezzo Piano, Mezzo Forte, Forte, Fortissimo, Fortississimo, Sforzando, Forte Piano

## License

MIT © Victris AI LLC. BandBliss is made by Victris AI LLC.
