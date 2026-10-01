import LaunchFlier from '../../fliers/seven-hills/LaunchFlier'
import LogoBoard from '../../fliers/seven-hills/LogoBoard'
import XPost from '../../fliers/seven-hills/XPost'
import { createProject } from '../layout'

/** Seven Hills — Ibadan Micra game. Logo lockups, launch poster, X post. */
export default createProject({
  id: 'seven-hills',
  name: 'Seven Hills',
  brand: 'Seven Hills · Ibadan',
  description: 'Logo, launch poster, and X post for the Ibadan Micra driving game.',
  color: '#c4512c',
  fliers: [
    {
      id: 'seven-hills-logo',
      name: 'Logo · Dark',
      group: 'Logo',
      description: 'App icon lockup on deep green. Download this for the game icon.',
      width: 1080,
      height: 1080,
      filename: 'seven-hills-logo',
      Component: LogoBoard,
      props: { width: 1080, height: 1080, mode: 'dark' },
    },
    {
      id: 'seven-hills-logo-light',
      name: 'Logo · Light',
      group: 'Logo',
      description: 'Cream paper lockup for print and flyers.',
      width: 1080,
      height: 1080,
      filename: 'seven-hills-logo-light',
      Component: LogoBoard,
      props: { width: 1080, height: 1080, mode: 'light' },
    },
    {
      id: 'seven-hills-launch',
      name: 'Launch poster',
      group: 'Campaign',
      description: 'Instagram portrait — the drive from Toll Gate to Bower’s Tower.',
      width: 1080,
      height: 1350,
      filename: 'seven-hills-launch',
      Component: LaunchFlier,
      props: { width: 1080, height: 1350 },
    },
    {
      id: 'seven-hills-x',
      name: 'X post',
      group: 'Campaign',
      description: '1600×900 timeline image. Lagos get danfo. Ibadan get the hills.',
      width: 1600,
      height: 900,
      filename: 'seven-hills-x',
      Component: XPost,
      props: { width: 1600, height: 900 },
    },
  ],
})
