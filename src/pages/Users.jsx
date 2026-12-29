import { useState } from 'react'
import { useStored } from '../useStored'

const initialUsers = [
  { id: 1, name: 'Алексей Иванов', email: 'alex@example.com', phone: '+7 (999) 000-11-22' },
  { id: 2, name: 'Мария Смирнова', email: 'maria@example.com', phone: '+7 (999) 333-44-55' },
  { id: 3, name: 'Иван Петров', email: 'ivan@example.com', phone: '+7 (999) 666-77-88' },
]
const empty = { name: '', email: '', phone: '' }
const fields = [['name', 'Имя *', 'text'], ['email', 'Email', 'email'], ['phone', 'Телефон', 'tel']]
const clean = (u) => ({ name: u.name.trim(), email: u.email.trim(), phone: u.phone.trim() })
const initials = (name) => name.split(/\s+/).map((part) => part[0]).join('').slice(0, 2).toUpperCase()

function Highlight({ text, query }) {
  const index = query ? text.toLowerCase().indexOf(query.toLowerCase()) : -1
  if (index === -1) return text
  return <>{text.slice(0, index)}<mark className="rounded bg-brand/30 px-0.5 text-ink">{text.slice(index, index + query.length)}</mark>{text.slice(index + query.length)}</>
}

function UserForm({ initial = empty, submitLabel, onSubmit, onCancel, className }) {
  const [form, setForm] = useState(initial)
  const submit = (e) => {
    e.preventDefault()
    if (!form.name.trim()) return
    onSubmit(clean(form))
    setForm(empty)
  }
  return (
    <form onSubmit={submit} className={className}>
      {fields.map(([key, label, type]) => <input key={key} className="input" type={type} placeholder={label} aria-label={label} value={form[key]} onChange={(e) => setForm({ ...form, [key]: e.target.value })} />)}
      <button className="btn" disabled={!form.name.trim()}>{submitLabel}</button>
      {onCancel && <button type="button" className="btn-ghost" onClick={onCancel}>Отмена</button>}
    </form>
  )
}

export default function Users() {
  const [users, setUsers] = useStored('toolbox-users', initialUsers)
  const [search, setSearch] = useState('')
  const [editId, setEditId] = useState(null)
  const query = search.trim()
  const shown = users.filter((u) => u.name.toLowerCase().includes(query.toLowerCase()))

  return (
    <section className="card">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
        <div><h1 className="card-title">Контакты</h1><p className="card-sub">Хранятся только в этом браузере</p></div>
        <span className="chip">Всего: {users.length}</span>
      </div>
      <UserForm submitLabel="Добавить" className="grid gap-2 lg:grid-cols-[1fr_1fr_1fr_auto]" onSubmit={(data) => setUsers([{ id: crypto.randomUUID(), ...data }, ...users])} />
      <input className="input mb-6 mt-3" type="search" placeholder="Поиск по имени…" aria-label="Поиск по имени" value={search} onChange={(e) => setSearch(e.target.value)} />
      {shown.length ? (
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {shown.map((user) => (
            <article key={user.id} className="flex flex-col rounded-2xl border border-edge bg-panel-2 p-4">
              {editId === user.id ? (
                <UserForm initial={user} submitLabel="Сохранить" className="flex flex-col gap-2" onCancel={() => setEditId(null)}
                  onSubmit={(data) => { setUsers(users.map((u) => (u.id === user.id ? { ...u, ...data } : u))); setEditId(null) }} />
              ) : (
                <>
                  <div className="flex items-center gap-3">
                    <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-brand/80 to-brand-2/70 text-sm font-bold">{initials(user.name)}</span>
                    <div className="min-w-0"><p className="truncate font-semibold"><Highlight text={user.name} query={query} /></p><p className="truncate text-xs text-muted">{user.email || 'нет email'}</p></div>
                  </div>
                  <p className="mt-3 text-sm text-muted">{user.phone || 'нет телефона'}</p>
                  <div className="mt-4 flex gap-2 border-t border-edge pt-3"><button className="btn-ghost flex-1" onClick={() => setEditId(user.id)}>Изменить</button><button className="btn-danger" onClick={() => setUsers(users.filter((u) => u.id !== user.id))}>Удалить</button></div>
                </>
              )}
            </article>
          ))}
        </div>
      ) : <p className="rounded-2xl border border-dashed border-edge py-10 text-center text-muted">{query ? 'Ничего не найдено' : 'Список пуст'}</p>}
    </section>
  )
}
