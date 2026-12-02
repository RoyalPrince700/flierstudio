import { COUNTING_FIGURES, EggFigure, PencilFigure } from './figures'
import './counting-sheet.css'

/**
 * Studio board for the counting set.
 * The same marks are exported as transparent PNGs for simple arithmetic.
 */
export default function CountingSheet({ width = 1080, height = 1350 }) {
  return (
    <article className="counting-sheet" style={{ width, height }}>
      <header className="counting-sheet__header">
        <p className="counting-sheet__kicker">Aiboard · simple arithmetic</p>
        <h1 className="counting-sheet__title">Counting figures</h1>
        <p className="counting-sheet__sub">
          Eight objects to picture small sums, take-aways, groups, and shares.
        </p>
      </header>

      <div className="counting-sheet__grid">
        {COUNTING_FIGURES.map((figure) => {
          const Art = figure.Component
          return (
            <div className="counting-sheet__card" key={figure.id}>
              <div className="counting-sheet__art">
                <Art />
              </div>
              <p className="counting-sheet__name">{figure.name}</p>
            </div>
          )
        })}
      </div>

      <section className="counting-sheet__sample">
        <p className="counting-sheet__sample-label">For example, 3 + 2</p>
        <div className="counting-sheet__sum">
          <div className="counting-sheet__group">
            <div className="counting-sheet__row">
              <div className="counting-sheet__mini"><EggFigure /></div>
              <div className="counting-sheet__mini"><EggFigure /></div>
              <div className="counting-sheet__mini"><EggFigure /></div>
            </div>
            <p className="counting-sheet__count">3 eggs</p>
          </div>
          <span className="counting-sheet__op">+</span>
          <div className="counting-sheet__group">
            <div className="counting-sheet__row">
              <div className="counting-sheet__mini"><PencilFigure /></div>
              <div className="counting-sheet__mini"><PencilFigure /></div>
            </div>
            <p className="counting-sheet__count">2 pencils</p>
          </div>
          <span className="counting-sheet__eq">=</span>
          <div className="counting-sheet__group">
            <div className="counting-sheet__row">
              <div className="counting-sheet__mini"><EggFigure /></div>
              <div className="counting-sheet__mini"><EggFigure /></div>
              <div className="counting-sheet__mini"><EggFigure /></div>
              <div className="counting-sheet__mini"><PencilFigure /></div>
              <div className="counting-sheet__mini"><PencilFigure /></div>
            </div>
            <p className="counting-sheet__count">5 altogether</p>
          </div>
        </div>
      </section>
    </article>
  )
}
