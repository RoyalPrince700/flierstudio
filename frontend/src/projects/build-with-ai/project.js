import BuildWithAICover from '../../fliers/build-with-ai/BuildWithAICover'
import { boardSize } from '../../lib/sizes'
import { createProject } from '../layout'

const kindle = boardSize('book-cover-kindle')
const trade = boardSize('book-cover-trade-6x9')

const copy = {
  kicker: 'Practical training for builders',
  titleLine1: 'Build',
  titleLine2: 'with',
  titleAccent: 'AI',
  subtitle: 'From zero to full-stack developer with Cursor.',
  author: 'Royal Prince',
  publisher: 'Royal Prince Hub',
}

/** Build with AI — second book cover boards */
export default createProject({
  id: 'build-with-ai',
  name: 'Build with AI',
  brand: 'Royal Prince',
  description: 'Book cover for Build with AI: From Zero to Full-Stack Developer with Cursor.',
  color: '#C9A227',
  fliers: [
    {
      id: 'bwa-cover-kindle',
      name: 'Cover · Kindle',
      group: 'Book Cover',
      description: '1600×2560 eBook / storefront cover',
      width: kindle.width,
      height: kindle.height,
      filename: 'build-with-ai-cover-kindle',
      Component: BuildWithAICover,
      props: {
        ...kindle.props,
        ...copy,
      },
    },
    {
      id: 'bwa-cover-trade',
      name: 'Cover · Trade 6×9',
      group: 'Book Cover',
      description: '1800×2700 paperback front cover at 300 DPI',
      width: trade.width,
      height: trade.height,
      filename: 'build-with-ai-cover-trade-6x9',
      Component: BuildWithAICover,
      props: {
        ...trade.props,
        ...copy,
      },
    },
  ],
})
