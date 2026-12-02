import CountingSheet from '../../fliers/counting-figures/CountingSheet'
import { createProject } from '../layout'

/** Countable objects exported into Aiboard for simple arithmetic. */
export default createProject({
  id: 'counting-figures',
  name: 'Counting Figures',
  brand: 'Aiboard',
  description: 'Eggs, pencils, houses, cars, and other objects for picturing simple arithmetic.',
  color: '#F5C542',
  fliers: [
    {
      id: 'counting-figures-sheet',
      name: 'Counting set',
      group: 'Arithmetic',
      description: 'Eight child-friendly objects and a sample 3 + 2 picture sum',
      width: 1080,
      height: 1350,
      filename: 'counting-figures-sheet',
      Component: CountingSheet,
      props: { width: 1080, height: 1350 },
    },
  ],
})
