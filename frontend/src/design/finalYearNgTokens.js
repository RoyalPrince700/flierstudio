/**
 * FinalYearNG brand tokens — identity for the AI final-year-project assistant.
 *
 * Concept: "The Capstone". A final year project is a capstone project, and in
 * Nigeria it is written in five chapters. The mark stacks five tiers into a
 * stepped summit: four ink tiers (Chapters 1–4) carry the last tier — the
 * capstone — in green. Green is the NG in FinalYearNG: Nigeria, growth, done.
 * Neutrals are pure ink + white so the mark sits inside a ChatGPT-style
 * product UI without fighting it.
 */
export const fynTokens = {
  brand: {
    name: 'FinalYearNG',
    tagline: 'Chapter by chapter, to the top.',
    url: 'finalyearng.com',
  },
  colors: {
    ink: '#0A0A0A', // matches the app's neutral-950
    white: '#FFFFFF',
    // Capstone green. `green` is tuned for white/light grounds (AA on white
    // for large text); `greenBright` is the on-dark pairing.
    green: '#059669',
    greenBright: '#34D399',
    greenDeep: '#047857', // print / pressed
    // Supporting neutrals (UI + boards)
    graphite: '#171717',
    slate: '#525252',
    stone: '#A3A3A3',
    mist: '#E5E5E5',
    paper: '#FAFAFA',
  },
  fonts: {
    display: "'Manrope', 'Inter', sans-serif",
    body: "'Inter', 'Manrope', sans-serif",
  },
  type: {
    trackingDisplay: '-0.04em',
    trackingCaps: '0.2em',
  },
  radius: {
    tile: 0.22, // app icon corner radius as a fraction of size
    card: 20,
    pill: 999,
  },
  spacing: {
    safe: 84,
    unit: 8,
  },
  board: {
    width: 1080,
    height: 1350,
  },
}

export default fynTokens
