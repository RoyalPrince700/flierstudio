import { LUMO_EXPRESSIONS, LumoFigure } from './Lumo'
import './lumo-sheet.css'

/** Studio board for Lumo. The same marks are used in Aiboard whole-number lessons. */
export default function LumoSheet({ width = 1080, height = 1350 }) {
  return (
    <article className="lumo-sheet" style={{ width, height }}>
      <header className="lumo-sheet__header">
        <p className="lumo-sheet__kicker">Aiboard · Primary 1</p>
        <h1 className="lumo-sheet__title">Lumo</h1>
        <p className="lumo-sheet__sub">
          A learning companion for whole numbers. Same ink and colours as the counting figures.
          One face for each moment a pupil meets in the lesson.
        </p>
      </header>
      <div className="lumo-sheet__grid">
        {LUMO_EXPRESSIONS.map((face) => (
          <div className="lumo-sheet__card" key={face.id}>
            <div className="lumo-sheet__art">
              <LumoFigure expression={face.id} />
            </div>
            <p className="lumo-sheet__name">{face.name}</p>
            <p className="lumo-sheet__when">{face.when}</p>
          </div>
        ))}
      </div>
      <p className="lumo-sheet__note">
        Hello opens the lesson. Watch stays for a new idea and the worked example. Count follows
        each tap. Try waits for the class activity. Again is a miss, still kind. Wonder is the
        empty tray and zero. Yes celebrates a count or a right choice. Proud closes the lesson.
      </p>
    </article>
  )
}
