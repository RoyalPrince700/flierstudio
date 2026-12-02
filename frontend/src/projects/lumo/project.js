import LumoSheet from '../../fliers/lumo/LumoSheet'
import { createProject } from '../layout'

/** Learning companion exported into Aiboard for Primary whole-number lessons. */
export default createProject({
  id: 'lumo',
  name: 'Lumo',
  brand: 'Aiboard',
  description: 'A sun-seed companion with a face for each moment in a whole-number lesson.',
  color: '#F5C542',
  fliers: [
    {
      id: 'lumo-sheet',
      name: 'Lumo expressions',
      group: 'Character',
      description: 'Hello, watch, count, yes, try, again, wonder, and proud',
      width: 1080,
      height: 1350,
      filename: 'lumo-expressions',
      Component: LumoSheet,
      props: { width: 1080, height: 1350 },
    },
  ],
})
