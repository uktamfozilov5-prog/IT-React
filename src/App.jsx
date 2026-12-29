import { Link, NavLink, Route, Routes, useLocation } from 'react-router-dom'
import { tools } from './tools'

function Home() {
  return (
    <>
      <h1 className="font-display text-4xl font-extrabold md:text-5xl">Всё нужное <span className="bg-gradient-to-r from-brand to-brand-2 bg-clip-text text-transparent">в одном месте</span></h1>
      <p className="mt-4 text-muted">Выберите инструмент.</p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {tools.map(({ path, icon, title, text }) => (
          <Link key={path} to={path} className="card group transition hover:-translate-y-1 hover:border-brand/40">
            <span className="grid size-12 place-items-center rounded-2xl bg-brand/15 text-2xl" aria-hidden="true">{icon}</span>
            <h2 className="font-display mt-4 text-lg font-bold group-hover:text-brand">{title}</h2>
            <p className="mt-1 text-sm text-muted">{text}</p>
          </Link>
        ))}
      </div>
    </>
  )
}

function NotFound() {
  return <section className="card mx-auto max-w-md text-center"><h1 className="card-title">Страница не найдена</h1><Link to="/" className="btn mt-6">На главную</Link></section>
}

export default function App() {
  const { pathname } = useLocation()
  const linkClass = ({ isActive }) => `flex shrink-0 items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-medium transition ${isActive ? 'bg-brand/15 text-ink ring-1 ring-brand/40' : 'text-muted hover:bg-white/5 hover:text-ink'}`
  return (
    <div className="mx-auto flex min-h-screen max-w-7xl flex-col gap-6 p-4 md:flex-row md:p-8">
      <aside className="md:sticky md:top-8 md:h-fit md:w-60 md:shrink-0">
        <Link to="/" className="mb-6 flex items-center gap-3"><img src="/favicon.svg" alt="" className="size-10" /><span className="font-display text-lg font-bold">Toolbox</span></Link>
        <nav className="flex gap-2 overflow-x-auto p-0.5 pb-2 md:flex-col md:overflow-visible" aria-label="Инструменты">
          {tools.map(({ path, icon, title }) => <NavLink key={path} to={path} className={linkClass}><span aria-hidden="true">{icon}</span>{title}</NavLink>)}
        </nav>
      </aside>
      <main key={pathname} className="animate-fade-up min-w-0 flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          {tools.map(({ path, Page }) => <Route key={path} path={path} element={<Page />} />)}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </div>
  )
}
