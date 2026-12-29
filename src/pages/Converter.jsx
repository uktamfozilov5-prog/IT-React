import { useEffect, useState } from 'react'

const fmt = (n) => new Intl.NumberFormat('ru-RU', n !== 0 && Math.abs(n) < 1 ? { maximumSignificantDigits: 4 } : { maximumFractionDigits: 2 }).format(n)

export default function Converter() {
  const [rates, setRates] = useState(null)
  const [amount, setAmount] = useState('100')
  const [from, setFrom] = useState('USD')
  const [to, setTo] = useState('UZS')
  const [error, setError] = useState('')

  useEffect(() => {
    const controller = new AbortController()
    fetch('https://api.exchangerate-api.com/v4/latest/USD', { signal: controller.signal })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error('rates'))))
      .then((data) => setRates(data.rates))
      .catch((err) => { if (err.name !== 'AbortError') setError('Не удалось загрузить курсы. Обновите страницу.') })
    return () => controller.abort()
  }, [])

  // All rates are relative to USD.
  const rate = rates ? rates[to] / rates[from] : null
  const codes = rates ? Object.keys(rates) : [from, to]
  const select = (id, label, value, onChange) => (
    <div className="min-w-0 flex-1"><label className="label" htmlFor={id}>{label}</label><select id={id} className="input" value={value} onChange={(e) => onChange(e.target.value)}>{codes.map((c) => <option key={c}>{c}</option>)}</select></div>
  )

  return (
    <section className="card mx-auto max-w-md">
      <h1 className="card-title">Конвертер валют</h1>
      <p className="card-sub">Курсы exchangerate-api.com</p>
      <div className="mt-6 space-y-4">
        <div><label className="label" htmlFor="amount">Сумма</label><input id="amount" className="input text-lg" type="number" min="0" step="any" value={amount} onChange={(e) => setAmount(e.target.value)} /></div>
        <div className="flex items-end gap-2">
          {select('from', 'Из', from, setFrom)}
          <button className="btn-ghost size-10 shrink-0 p-0" onClick={() => { setFrom(to); setTo(from) }} aria-label="Поменять валюты местами">⇄</button>
          {select('to', 'В', to, setTo)}
        </div>
      </div>
      {error ? <p className="alert mt-6" role="alert">{error}</p> : (
        <div className="mt-6 rounded-2xl border border-brand/30 bg-brand/10 p-5 text-center" aria-live="polite">
          {rate === null ? <p className="text-muted">Загрузка курсов…</p> : <>
            <p className="text-sm text-muted">{fmt(Number(amount) || 0)} {from} =</p>
            <p className="font-display mt-1 break-words text-3xl font-bold">{fmt((Number(amount) || 0) * rate)} {to}</p>
            <p className="mt-2 text-xs text-muted">1 {from} = {fmt(rate)} {to}</p>
          </>}
        </div>
      )}
    </section>
  )
}
