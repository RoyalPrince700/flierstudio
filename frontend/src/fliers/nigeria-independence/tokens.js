import { fsTokens } from '../../design/flierStudioTokens'

/**
 * Nigeria at 66 — Independence Day, 1 October 2026.
 *
 * Flag: vertical green–white–green, equal thirds, ratio 1:2.
 * Designed by Michael Taiwo Akinkunmi; first raised 1 October 1960.
 * Green is agriculture and the wealth of the land. White is peace and unity.
 * The green is the Flier Studio Nigeria lockup (`fsTokens.colors.nigeria`).
 */
export const nigeria66 = {
  colors: {
    green: fsTokens.colors.nigeria,
    white: '#FFFFFF',
    paper: '#F3F6F4',
    ink: fsTokens.colors.nigeria,
  },
  fonts: {
    display: '"Fraunces", "Times New Roman", serif',
    body: '"Manrope", "DM Sans", sans-serif',
  },
  spacing: {
    safe: 72,
  },
}
