import { useState } from 'react'

const LIMIT = 10

export default function Counter() {
  const [count, setCount] = useState(0)
  const [step, setStep] = useState(1)
  const color = count < 0 ? 'text-rose-400' : count > LIMIT ? 'text-amber-300' : 'text-ink'

  return (
    <section className="card mx-auto max-w-md text-center">
      <h1 className="card-title">Счётчик</h1>
      <p className="card-sub">Отрицательные значения — красные, выше {LIMIT} — предупреждение</p>
      <div className="my-8 rounded-3xl border border-edge bg-panel-2 py-10">
        <p className={`font-display text-7xl font-extrabold transition-colors ${color}`}>{count}</p>
        <p className="mt-2 text-sm text-muted">Текущее значение</p>
      </div>
      {count > LIMIT && <p className="mb-4 rounded-xl border border-amber-400/25 bg-amber-500/10 px-4 py-2.5 text-sm text-amber-200">⚠️ Лимит! Значение больше {LIMIT}</p>}
      <div className="mb-4 flex items-center justify-center gap-2 text-sm text-muted">Шаг:
        {[1, 5, 10].map((s) => <button key={s} onClick={() => setStep(s)} className={`rounded-lg px-3 py-1 font-semibold ${step === s ? 'bg-brand text-night' : 'bg-white/5 hover:bg-white/10'}`}>{s}</button>)}
      </div>
      <div className="grid grid-cols-2 gap-3">
        <button className="btn-ghost py-3 text-base" onClick={() => setCount((c) => c - step)}>− {step}</button>
        <button className="btn py-3 text-base" onClick={() => setCount((c) => c + step)}>+ {step}</button>
      </div>
      <button className="btn-danger mt-3 w-full py-3 text-sm" onClick={() => setCount(0)}>↺ Сбросить</button>
    </section>
  )
}
