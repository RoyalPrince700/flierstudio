import IndependenceFlier from '../../fliers/nigeria-independence/IndependenceFlier'
import { boardSize } from '../../lib/sizes'
import { createProject } from '../layout'

const portrait = boardSize('instagram-portrait')
const story = boardSize('instagram-story')

/** Nigeria at 66 — Independence Day, 1 October 2026. */
export default createProject({
  id: 'nigeria-independence',
  name: 'Nigeria at 66',
  brand: 'Independence Day',
  description:
    'Happy Independence for 1 October 2026. Portrait for feed and WhatsApp, story for status.',
  color: '#0C7A43',
  fliers: [
    {
      id: 'nigeria-independence-portrait',
      name: 'Happy Independence',
      group: 'Celebration',
      description: 'Instagram portrait. The flag at its true proportion, with 66 in the white.',
      ...portrait,
      filename: 'nigeria-at-66',
      Component: IndependenceFlier,
      props: {
        ...portrait.props,
        variant: 'portrait',
      },
    },
    {
      id: 'nigeria-independence-story',
      name: 'Status story',
      group: 'Celebration',
      description: 'Story and WhatsApp status. Same proclamation, clear of the status chrome.',
      ...story,
      filename: 'nigeria-at-66-story',
      Component: IndependenceFlier,
      props: {
        ...story.props,
        variant: 'story',
      },
    },
  ],
})
