import "./figureFrame.css"

/**
 * Единая рамка для крупных иллюстраций: та же подложка, скругление,
 * подпись и поведение в светлой/тёмной теме на всех секциях.
 */
export default function FigureFrame({
  src,
  alt,
  label,
  caption,
  className = "",
  imgClassName = "",
}: {
  src: string
  alt: string
  label?: string
  caption?: string
  className?: string
  imgClassName?: string
}) {
  return (
    <figure className={`figure-frame ${className}`}>
      <div className="figure-frame__media">
        <img
          src={src}
          alt={alt}
          loading="lazy"
          className={`figure-frame__img ${imgClassName}`}
        />
        {label && <span className="figure-frame__chip">{label}</span>}
      </div>
      {caption && <figcaption className="figure-frame__caption">{caption}</figcaption>}
    </figure>
  )
}
