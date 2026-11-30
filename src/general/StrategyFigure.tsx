import FigureFrame from "../components/FigureFrame"
import "./strategyFigure.css"

const notes = [
  {
    num: "01",
    text: "«Будущее инноваций и ИИ упирается в энергию и вычислительные мощности.»",
  },
  {
    num: "02",
    text: "Передовая экосистема eGov, суперкомпьютеры, ЦОДы.",
  },
  {
    num: "03",
    text: "Дешевая электроэнергия, запасы редкоземельных металлов (кремний, литий), критичные для вычислений.",
  },
]

const caption = "governance.kz — сложные ИИ-продукты на доступных вычислительных мощностях"
const alt = "Слои стратегии: материальные ресурсы и энергия, инфраструктура, технологии и продукты"

/** Один и тот же рисунок: на широком экране — исходная композиция,
 *  на узком — вписанная иллюстрация со списком пояснений под ней. */
export default function StrategyFigure({ src }: { src: string }) {
  return (
    <div className="strategy-figure">
      <div className="strategy-figure__desktop">
        <div className="strategy-figure__canvas">
          <div className="strategy-figure__art">
            <img src={src} alt={alt} loading="lazy" />
          </div>
          <p className="strategy-figure__callout">{caption}</p>
          <p className="strategy-figure__text strategy-figure__text--1">{notes[0].text}</p>
          <p className="strategy-figure__text strategy-figure__text--2">{notes[1].text}</p>
          <p className="strategy-figure__text strategy-figure__text--3">{notes[2].text}</p>
        </div>
      </div>

      <div className="strategy-figure__stack">
        <FigureFrame
          src={src}
          alt={alt}
          caption={caption}
          imgClassName="strategy-figure__mobile-img"
        />
        <ol className="strategy-figure__notes">
          {notes.map((note) => (
            <li key={note.num}>
              <span className="strategy-figure__note-num">{note.num}</span>
              <span>{note.text}</span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  )
}
