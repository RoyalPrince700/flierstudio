/**
 * Royal Prince Hub brand tokens — the product's own identity system.
 *
 * Concept: "The Turn" — a rounded board whose top-left corner lifts on a
 * 45° diagonal. Same construction language as Flier Studio’s Liftoff
 * (96 grid, 72 tile, r18, 6-unit lift), mirrored: a page turning open
 * into the hub. “Hub” names the gathering place for books, blog,
 * Taskboard, and Noteboard.
 *
 * Primary color: Crest — the live site's gold, named and disciplined.
 * Neutrals: Ink/Porcelain from the portfolio, Paper from the boards.
 * Ember (terracotta) is the product-action voice, never the brand mark.
 */
export const rphTokens = {
  brand: {
    name: 'Royal Prince Hub',
    tagline: 'Ownership. Curiosity. Execution.',
    url: 'royalprincehub.com',
    mark: 'The Turn',
  },
  colors: {
    crest: '#C9A227',
    crestLight: '#E8D48B',
    crestDeep: '#8A6A16',
    ink: '#0A0A0A',
    paper: '#F7F1E8',
    porcelain: '#FAFAFA',
    ember: '#C45C3E',
    emberDeep: '#A84830',
    graphite: '#141414',
    stone: '#525252',
    mist: '#E8E0D4',
    white: '#FFFFFF',
    success: '#1E9E6A',
    warning: '#D98E04',
    danger: '#D64530',
    info: '#3D4A6B',
  },
  fonts: {
    display: "'Fraunces', 'Playfair Display', Georgia, serif",
    body: "'Inter', 'Outfit', sans-serif",
    mono: "'Inter', monospace",
  },
  type: {
    trackingDisplay: '-0.02em',
    trackingCaps: '0.2em',
  },
  radius: {
    tile: 0.25,
    card: 18,
    control: 10,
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

export default rphTokens
