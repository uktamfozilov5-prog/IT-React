import { useState } from 'react'
import { useStored } from '../useStored'

export default function Todo() {
  const [list, setList] = useStored('toolbox-todos', [])
  const [todo, setTodo] = useState('')
  const [filter, setFilter] = useState('all')

  const handleAdd = (e) => {
    e.preventDefault()
    if (!todo.trim()) return
    setList([...list, { id: crypto.randomUUID(), text: todo.trim(), completed: false }])
    setTodo('')
  }
  const toggle = (id) => setList(list.map((item) => (item.id === id ? { ...item, completed: !item.completed } : item)))
  const done = list.filter((item) => item.completed).length
  const shown = list.filter((item) => filter === 'all' || (filter === 'done' ? item.completed : !item.completed))

  return (
    <section className="card mx-auto max-w-xl">
      <h1 className="card-title">Задачи</h1>
      <p className="card-sub">Выполнено {done} из {list.length}</p>
      <div className="mt-4 h-2 overflow-hidden rounded-full bg-panel-2"><div className="h-full rounded-full bg-gradient-to-r from-brand to-brand-2 transition-all" style={{ width: `${list.length ? (done / list.length) * 100 : 0}%` }} /></div>

      <form onSubmit={handleAdd} className="mt-6 flex gap-2">
        <input className="input" placeholder="Что нужно сделать?" value={todo} onChange={(e) => setTodo(e.target.value)} />
        <button className="btn">Добавить</button>
      </form>

      <div className="mt-4 flex gap-2">
        {[['all', 'Все'], ['active', 'Активные'], ['done', 'Готовые']].map(([key, label]) => (
          <button key={key} onClick={() => setFilter(key)} className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${filter === key ? 'bg-brand text-white' : 'text-muted hover:bg-white/5'}`}>{label}</button>
        ))}
      </div>

      <ul className="mt-4 space-y-2">
        {shown.map((item) => (
          <li key={item.id} className="animate-fade-up flex items-center gap-3 rounded-xl border border-edge bg-panel-2 p-3">
            <input type="checkbox" checked={item.completed} onChange={() => toggle(item.id)} className="size-5 cursor-pointer accent-brand" aria-label={`Отметить «${item.text}»`} />
            <span className={`flex-1 break-words ${item.completed ? 'text-muted line-through' : ''}`}>{item.text}</span>
            <button onClick={() => setList(list.filter((x) => x.id !== item.id))} className="rounded-lg px-2 py-1 text-muted hover:bg-rose-500/15 hover:text-rose-300" aria-label="Удалить">✕</button>
          </li>
        ))}
        {!shown.length && <li className="py-8 text-center text-sm text-muted">Здесь пока пусто</li>}
      </ul>

      {done > 0 && <button onClick={() => setList(list.filter((item) => !item.completed))} className="btn-danger mt-4">Убрать готовые</button>}
    </section>
  )
}
