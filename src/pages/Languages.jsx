import { useState } from 'react'

const languages = [
  { name: 'JavaScript', founder: 'Brendan Eich', year: 1995, color: '#facc15', info: 'Язык высокого уровня, широко используемый для создания интерактивных веб‑страниц и фронтенд‑приложений.' },
  { name: 'Python', founder: 'Guido van Rossum', year: 1991, color: '#60a5fa', info: 'Читаемый и универсальный язык, популярный в скриптинге, анализе данных и веб‑разработке.' },
  { name: 'Java', founder: 'James Gosling', year: 1995, color: '#fb923c', info: 'Статически типизированный объектно‑ориентированный язык для кросс‑платформенных приложений и Android.' },
  { name: 'C++', founder: 'Bjarne Stroustrup', year: 1985, color: '#818cf8', info: 'Мощный язык с низкоуровневым контролем и ООП; используется в системном ПО и играх.' },
  { name: 'Ruby', founder: 'Yukihiro Matsumoto', year: 1995, color: '#f43f5e', info: 'Динамический, выразительный язык, ориентированный на удобство разработчика; популярен благодаря Rails.' },
]

export default function LanguagesList() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section className="card">
      <h2 className="card-title">Языки программирования</h2>
      <p className="card-sub">Рендер списка через map — нажмите, чтобы раскрыть</p>
      <ul className="mt-6 space-y-2">
        {languages.map((lang, i) => {
          const open = openIndex === i
          return (
            <li key={lang.name} className={`overflow-hidden rounded-2xl border transition ${open ? 'border-brand/40 bg-brand/5' : 'border-edge bg-panel-2'}`}>
              <button className="flex w-full items-center gap-4 p-4 text-left" onClick={() => setOpenIndex(open ? null : i)} aria-expanded={open}>
                <span className="grid size-10 shrink-0 place-items-center rounded-xl font-mono text-sm font-bold text-night" style={{ background: lang.color }}>{lang.name.slice(0, 2)}</span>
                <span className="flex-1"><span className="block font-semibold">{lang.name}</span><span className="text-xs text-muted">{lang.founder} · {lang.year}</span></span>
                <span className={`text-muted transition ${open ? 'rotate-180' : ''}`}>⌄</span>
              </button>
              {open && <p className="animate-fade-up px-4 pb-4 pl-[4.5rem] text-sm leading-6 text-muted">{lang.info}</p>}
            </li>
          )
        })}
      </ul>
    </section>
  )
}
