import { useId, useState } from "react"
import { VideoModal } from "../simulator/VideoModal"
import { ImageModal } from "./ImageModal"
import "./registryTable.css"

type TabRow = {
  num: string
  name: string
  /** Короткий ярлык для таблицы; полный текст хранится в `does`. */
  summary: string
  does: string
  feature: string
  image?: string
}

const TABS = [
  "Синтетические исследования",
  "Сценарии и расчёты",
  "Поставки и срок годности",
]

const STEPS = [
  {
    num: "01",
    title: "Придумываем человека",
    text: "Сто покупателей с возрастом, профессией, доходом, составом семьи и отношением к новинкам. Всё записано обычными словами и передано модели как роль.",
  },
  {
    num: "02",
    title: "Задаём один вопрос",
    text: "Один и тот же продукт для всех. Меняется только цена — сначала повышенная, потом со скидкой. Так сравниваем сценарии между собой.",
  },
  {
    num: "03",
    title: "Получаем живой ответ",
    text: "Не цифру, а реплику — как в настоящем интервью. Это принципиально: если просить модель сразу назвать балл, она отвечает неохотно и однообразно.",
  },
  {
    num: "04",
    title: "Переводим слова в оценку",
    text: "Пять эталонных фраз — от «точно не куплю» до «обязательно куплю». Программа измеряет, на какую похож ответ, по смыслу, а не по совпадению слов.",
  },
]

export function RegistryTable({
  rows,
  onSelect,
}: {
  rows: TabRow[]
  onSelect: (row: TabRow) => void
}) {
  const [expanded, setExpanded] = useState<string | null>(null)
  const uid = useId()

  return (
    <div className="registry-table relative w-full">
      <div className="content-stretch flex flex-col items-start pb-px pt-px relative size-full">
        <div className="registry-head" aria-hidden="true">
          <span>№</span>
          <span>РЕШЕНИЕ</span>
          <span>ЧТО ДЕЛАЕТ</span>
          <span>ОСОБЕННОСТЬ</span>
        </div>
        {rows.map((row, i) => {
          const clickable = Boolean(row.image)
          const open = expanded === row.num
          const detailId = `${uid}-${row.num}`
          return (
            <div
              key={row.num}
              className={`registry-item ${i % 2 === 0 ? "is-odd" : "is-even"} ${
                clickable ? "is-clickable" : ""
              }`}
            >
              <div
                className="registry-row"
                onClick={clickable ? () => onSelect(row) : undefined}
              >
                <div className="registry-cell registry-cell--num">{row.num}</div>
                <div className="registry-cell registry-cell--name">
                  <button
                    type="button"
                    disabled={!clickable}
                    onClick={() => clickable && onSelect(row)}
                    className="registry-name-button"
                  >
                    {row.name}
                    {clickable && <span aria-hidden="true" className="registry-go">→</span>}
                  </button>
                </div>
                <div className="registry-cell registry-cell--summary">{row.summary}</div>
                <div className="registry-cell registry-cell--feature">
                  <span className="registry-feature">
                    <span className="registry-feature-label">Особенность · </span>
                    {row.feature}
                  </span>
                  <button
                    type="button"
                    aria-expanded={open}
                    aria-controls={detailId}
                    aria-label={`${open ? "Скрыть" : "Показать"} подробности: ${row.name}`}
                    onClick={(event) => {
                      event.stopPropagation()
                      setExpanded(open ? null : row.num)
                    }}
                    className="registry-toggle"
                  >
                    <svg viewBox="0 0 16 16" aria-hidden="true">
                      <path d="M3 6l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </button>
                </div>
              </div>
              {open && (
                <div id={detailId} className="registry-detail">
                  <span className="registry-detail-label">Что делает</span>
                  <p>{row.does}</p>
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default function ModelingPage({
  title,
  description,
  rows,
  onBack,
}: {
  title: string
  description: string
  rows: TabRow[]
  onBack: () => void
}) {
  const [activeTab, setActiveTab] = useState(0)
  const [showVideo, setShowVideo] = useState(false)
  const [showScreens, setShowScreens] = useState(false)
  const [selectedRow, setSelectedRow] = useState<TabRow | null>(null)

  const scenarioRows = rows.filter((r) => !r.name.includes("Партия"))
  const supplyRows = rows.filter((r) => r.name.includes("Партия"))

  return (
    <div className="w-full bg-white">
      <div className="w-full max-w-[1170px] mx-auto px-[20px] sm:px-[44px] pt-[24px] pb-[60px] flex flex-col">
        <div className="flex flex-col gap-[8px]">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-[8px] self-start font-['IBM_Plex_Mono:Regular',sans-serif] not-italic text-[12px] tracking-[1.2px] text-[#3a4050] cursor-pointer transition-colors hover:text-[#2242d6]"
          >
            <span className="text-[14px] leading-none">←</span>
            НАЗАД К ГЛАВНОЙ
          </button>
          <button
            type="button"
            onClick={onBack}
            className="self-start font-['IBM_Plex_Mono:Regular',sans-serif] not-italic text-[12px] tracking-[1.2px] text-[#2242d6] cursor-pointer transition-colors hover:text-[#0d0f16]"
          >
            GOVERNANCE.KZ
          </button>
        </div>

        <h2
          className="mt-[16px] font-['IBM_Plex_Sans:Bold',sans-serif] font-bold text-[#0d0f16] text-[36px] sm:text-[42px] tracking-[-0.36px] leading-[1.1]"
          style={{ fontVariationSettings: '"wdth" 100' }}
        >
          {title}
        </h2>

        <p
          className="mt-[16px] font-['IBM_Plex_Sans:Regular',sans-serif] font-normal text-[18px] leading-[1.65] text-[#3a4050] max-w-[900px]"
          style={{ fontVariationSettings: '"wdth" 100' }}
        >
          {description}
        </p>

        <p
          className="mt-[20px] font-['IBM_Plex_Sans:Regular',sans-serif] font-normal text-[16px] leading-[1.6] text-[#3a4050] max-w-[720px]"
          style={{ fontVariationSettings: '"wdth" 100' }}
        >
          Демонстрация на исходных синтетических данных. Это не подключённая
          информационная система и не результаты работы с вашими данными.
        </p>

        {/* Вкладки */}
        <div className="mt-[36px] flex items-center justify-between gap-[24px]">
          {TABS.map((tab, i) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(i)}
              className={`pb-[10px] font-['IBM_Plex_Sans:SemiBold',sans-serif] text-[15px] cursor-pointer transition-colors border-b-2 ${
                activeTab === i
                  ? "text-[#0d0f16] border-[#0d0f16]"
                  : "text-[#8990a0] border-transparent hover:text-[#3a4050]"
              }`}
              style={{ fontVariationSettings: '"wdth" 100' }}
            >
              {tab}
            </button>
          ))}
        </div>

        {activeTab === 0 && (
          <div className="mt-[32px] flex flex-col">
            <h3
              className="font-['IBM_Plex_Sans:Bold',sans-serif] font-bold text-[#0d0f16] text-[20px]"
              style={{ fontVariationSettings: '"wdth" 100' }}
            >
              Синтетические исследования
            </h3>
            <p
              className="mt-[10px] font-['IBM_Plex_Sans:Regular',sans-serif] font-normal text-[16px] leading-[1.6] text-[#3a4050] max-w-[760px]"
              style={{ fontVariationSettings: '"wdth" 100' }}
            >
              Профили аудитории → вопрос → ответ → оценка. Исследуем спрос и
              реакцию на цену, сравнивая ответы в разных сценариях.
            </p>

            <h4
              className="mt-[32px] font-['IBM_Plex_Sans:Bold',sans-serif] font-bold text-[#0d0f16] text-[28px] tracking-[-0.28px]"
              style={{ fontVariationSettings: '"wdth" 100' }}
            >
              Опрос 100 синтетических покупателей
            </h4>

            <div className="mt-[14px]">
              <span className="inline-flex items-center rounded-full bg-[#f1f3f8] px-[12px] py-[6px] font-['IBM_Plex_Sans:Regular',sans-serif] text-[13px] text-[#3a4050]">
                Демо · 100 респондентов
              </span>
            </div>

            <h5
              className="mt-[28px] font-['IBM_Plex_Sans:Bold',sans-serif] font-bold text-[#0d0f16] text-[17px]"
              style={{ fontVariationSettings: '"wdth" 100' }}
            >
              Процесс работы
            </h5>

            <div className="mt-[20px] w-full max-w-[880px] mx-auto">
              <img
                src="/graphics/ai-robot.png"
                alt="ИИ-робот"
                className="block w-full h-auto"
                loading="lazy"
              />
            </div>

            <p className="mt-[16px] font-['IBM_Plex_Sans:Regular',sans-serif] font-normal text-[13px] text-[#8990a0]">
              Статическая реконструкция исходной схемы; не работающий сервис.
            </p>

            <button
              type="button"
              onClick={() => setShowVideo(true)}
              className="mt-[28px] flex w-full items-center justify-center gap-[10px] rounded-[12px] border border-[#e6e8ee] bg-white py-[16px] font-['IBM_Plex_Sans:SemiBold',sans-serif] font-semibold text-[15px] text-[#0d0f16] transition-colors hover:bg-[#f8f9fc] cursor-pointer"
              style={{ fontVariationSettings: '"wdth" 100' }}
            >
              <svg
                viewBox="0 0 24 24"
                className="size-4 fill-current"
                aria-hidden
              >
                <path d="M8 5.14v13.72L19 12 8 5.14z" />
              </svg>
              Смотреть видео
            </button>

            <div className="mt-[28px] grid w-full grid-cols-1 gap-[20px] sm:grid-cols-2 lg:grid-cols-4">
              {STEPS.map((s) => (
                <div
                  key={s.num}
                  className="flex flex-col gap-[10px] rounded-[14px] border border-[#e6e8ee] bg-white p-[24px]"
                >
                  <span className="font-['IBM_Plex_Mono:Regular',sans-serif] text-[13px] tabular-nums text-[#2242d6]">
                    {s.num}
                  </span>
                  <span
                    className="font-['IBM_Plex_Sans:Bold',sans-serif] font-bold text-[17px] leading-[1.25] text-[#0d0f16]"
                    style={{ fontVariationSettings: '"wdth" 100' }}
                  >
                    {s.title}
                  </span>
                  <span
                    className="font-['IBM_Plex_Sans:Regular',sans-serif] font-normal text-[14px] leading-[1.6] text-[#5a606e]"
                    style={{ fontVariationSettings: '"wdth" 100' }}
                  >
                    {s.text}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-[28px">
              <button
                type="button"
                onClick={() => setShowScreens((v) => !v)}
                aria-expanded={showScreens}
                className="group inline-flex cursor-pointer items-center gap-[10px] rounded-[8px] border border-[#0d0f16] border-solid bg-white px-[19px] py-[12px] transition-colors hover:bg-[#0d0f16] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2242d6]"
              >
                <span
                  className="font-['IBM_Plex_Sans:SemiBold',sans-serif] font-semibold text-[14px] text-[#0d0f16] whitespace-nowrap transition-colors group-hover:text-white"
                  style={{ fontVariationSettings: '"wdth" 100' }}
                >
                  Исходные экраны и подробности
                </span>
                <span
                  aria-hidden
                  className={`text-[14px] leading-none text-[#0d0f16] transition-all duration-300 group-hover:text-white ${
                    showScreens ? "rotate-180" : ""
                  }`}
                >
                  ↓
                </span>
              </button>
            </div>

            {showScreens && (
              <div className="mt-[24px]">
                <RegistryTable rows={rows} onSelect={setSelectedRow} />
              </div>
            )}
          </div>
        )}

        {activeTab === 1 && (
          <div className="mt-[32px]">
            <RegistryTable rows={scenarioRows} onSelect={setSelectedRow} />
          </div>
        )}

        {activeTab === 2 && (
          <div className="mt-[32px]">
            <RegistryTable rows={supplyRows} onSelect={setSelectedRow} />
          </div>
        )}
      </div>

      {showVideo && (
        <VideoModal
          src="/videos/demka.mp4"
          title="Опрос 100 синтетических покупателей"
          onClose={() => setShowVideo(false)}
          large
        />
      )}
      {selectedRow && selectedRow.image && (
        <ImageModal
          index={selectedRow.num}
          title={selectedRow.name}
          image={selectedRow.image}
          description={selectedRow.does}
          onClose={() => setSelectedRow(null)}
          showTitle={false}
        />
      )}
    </div>
  )
}
