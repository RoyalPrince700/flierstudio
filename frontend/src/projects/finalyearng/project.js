import {
  FYNConstructionBoard,
  FYNFamilyBoard,
  FYNRevealBoard,
  FYNSymbolBoard,
} from '../../fliers/finalyearng/FYNLogoBoards'
import { LOGO_DOWNLOAD_BOARDS } from '../../fliers/finalyearng/FYNLogoDownloads'
import { FYNChaptersPost, FYNCoverBanner, FYNIntroPost } from '../../fliers/finalyearng/FYNSocial'
import { boardSize } from '../../lib/sizes'
import { createProject } from '../layout'

const W = 1080
const H = 1350
const LOGO_S = 1080

const board = (num, id, name, Component, description) => ({
  id: `fyn-${id}`,
  name: `${String(num).padStart(2, '0')} · ${name}`,
  group: 'Identity',
  description,
  width: W,
  height: H,
  filename: `finalyearng-${id}`,
  Component,
  props: {},
})

const socialBoard = (id, name, description, sizeId, Component) => {
  const size = boardSize(sizeId)
  return {
    id: `fyn-${id}`,
    name,
    group: 'Social',
    description,
    width: size.width,
    height: size.height,
    filename: `finalyearng-${id}`,
    Component,
    props: size.props,
  }
}

const logoBoard = ({ id, name, Component, description }) => ({
  id: `fyn-dl-${id}`,
  name,
  group: 'Logo downloads',
  description,
  width: LOGO_S,
  height: LOGO_S,
  filename: `finalyearng-logo-${id}`,
  Component,
  props: {},
})

/**
 * FinalYearNG — "The Capstone" identity.
 * Social launch set (cover + two posts), four presentation boards
 * (1080×1350), and logo-only download squares (1080×1080).
 * Vector + PNG files: run `node scripts/gen-finalyearng-logo.mjs`.
 */
export default createProject({
  id: 'finalyearng',
  name: 'FinalYearNG',
  brand: 'FinalYearNG',
  description:
    'The Capstone — five tiers, green summit. Launch posts, cover banner, identity boards, and logo files for the AI final year project assistant.',
  color: '#059669',
  fliers: [
    socialBoard(
      'cover',
      'Cover banner',
      'X header 1500×500. Upload the same file as the Facebook page cover. The lockup sits in the center so avatars and the Facebook crop miss it.',
      'x-header',
      FYNCoverBanner,
    ),
    socialBoard(
      'intro',
      'Intro post',
      'First feed post, 1080×1080. Plan it. Draft it. Defend it.',
      'instagram-post',
      FYNIntroPost,
    ),
    socialBoard(
      'chapters',
      'Five chapters',
      'Second feed post, 1080×1080. The five-chapter path, ending on the green capstone.',
      'instagram-post',
      FYNChaptersPost,
    ),
    board(1, 'logo-reveal', 'Logo reveal', FYNRevealBoard, 'Stacked lockup on ink'),
    board(2, 'construction', 'Construction', FYNConstructionBoard, 'Concept and 96-grid geometry'),
    board(3, 'logo-family', 'Logo family', FYNFamilyBoard, 'Lockups and color variants'),
    board(4, 'symbol', 'Symbol & app icon', FYNSymbolBoard, 'App icon tiles and small-size tests'),
    ...LOGO_DOWNLOAD_BOARDS.map(logoBoard),
  ],
})
