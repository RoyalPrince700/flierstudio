import { RPHProductBoard, RPHSocialBoard, RPHWebBoard } from '../../fliers/royal-prince-hub/RPHAppBoards'
import {
  RPHLogoOnColorBoard,
  RPHPaletteBoard,
  RPHPrimaryColorBoard,
} from '../../fliers/royal-prince-hub/RPHColorBoards'
import {
  RPHClearspaceBoard,
  RPHConstructionBoard,
  RPHFamilyBoard,
  RPHLogoRevealBoard,
  RPHSymbolBoard,
} from '../../fliers/royal-prince-hub/RPHLogoBoards'
import { LOGO_DOWNLOAD_BOARDS } from '../../fliers/royal-prince-hub/RPHLogoDownloads'
import {
  RPHOverviewBoard,
  RPHStrategyBoard,
  RPHVoiceBoard,
} from '../../fliers/royal-prince-hub/RPHStrategyBoards'
import {
  RPHIconographyBoard,
  RPHMotionBoard,
  RPHPatternBoard,
  RPHTypographyBoard,
} from '../../fliers/royal-prince-hub/RPHTypeBoards'
import { createProject } from '../layout'

const W = 1080
const H = 1350
const LOGO_S = 1080

const board = (num, id, name, Component, description) => ({
  id: `rph-${id}`,
  name: `${String(num).padStart(2, '0')} · ${name}`,
  group: 'Identity · Portrait',
  description,
  width: W,
  height: H,
  filename: `royal-prince-hub-${id}`,
  Component,
  props: {},
})

const logoBoard = ({ id, name, Component, description }) => ({
  id: `rph-dl-${id}`,
  name,
  group: 'Logo downloads',
  description,
  width: LOGO_S,
  height: LOGO_S,
  filename: `royal-prince-hub-${id}`,
  Component,
  props: {},
})

/**
 * Royal Prince Hub — Portrait identity (1080×1350) plus logo-download
 * squares (1080×1080). Mark: The Turn (page corner).
 */
export default createProject({
  id: 'royal-prince-hub',
  name: 'Royal Prince Hub',
  brand: 'Royal Prince Hub',
  description:
    'The Turn — page-corner identity system (1080×1350) and logo download boards (1080×1080) for royalprincehub.com.',
  color: '#C9A227',
  fliers: [
    board(1, 'strategy', 'Strategy', RPHStrategyBoard, 'Purpose, positioning, audience, personality, values'),
    board(2, 'logo-reveal', 'Logo reveal', RPHLogoRevealBoard, 'Primary mark on ink'),
    board(3, 'construction', 'Construction', RPHConstructionBoard, 'Concept and geometry of The Turn'),
    board(4, 'logo-family', 'Logo family', RPHFamilyBoard, 'Lockups and color variants'),
    board(5, 'symbol', 'Symbol & app icon', RPHSymbolBoard, 'App icon, favicon, small-size tests'),
    board(6, 'clearspace', 'Clear space & usage', RPHClearspaceBoard, 'Clear space, minimums, incorrect usage'),
    board(7, 'color-primary', 'Primary color', RPHPrimaryColorBoard, 'Crest — the primary brand color'),
    board(8, 'palette', 'Palette', RPHPaletteBoard, 'Full palette, semantics, accessibility'),
    board(9, 'logo-on-color', 'Logo on color', RPHLogoOnColorBoard, 'The mark across brand grounds'),
    board(10, 'typography', 'Typography', RPHTypographyBoard, 'Fraunces + Inter system'),
    board(11, 'pattern', 'Graphic system', RPHPatternBoard, 'Cap, spine hatch, and stone field'),
    board(12, 'iconography', 'Iconography', RPHIconographyBoard, 'Lucide icon rules for hub surfaces'),
    board(13, 'voice', 'Voice', RPHVoiceBoard, 'Brand voice and sample messaging'),
    board(14, 'motion', 'Motion', RPHMotionBoard, 'Motion-logo storyboard and principles'),
    board(15, 'social', 'Social', RPHSocialBoard, 'Profile and post applications'),
    board(16, 'web', 'Website', RPHWebBoard, 'Landing page application'),
    board(17, 'product', 'Product UI', RPHProductBoard, 'Hub surfaces: books, blog, boards'),
    board(18, 'overview', 'Overview', RPHOverviewBoard, 'Closing summary and contact'),
    ...LOGO_DOWNLOAD_BOARDS.map(logoBoard),
  ],
})
