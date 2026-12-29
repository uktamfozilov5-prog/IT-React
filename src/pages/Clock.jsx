import { useEffect, useState } from 'react'

function Hand({ deg, length, width, color }) {
  return <line x1="100" y1="100" x2="100" y2={100 - length} stroke={color} strokeWidth={width} strokeLinecap="round" transform={`rotate(${deg} 100 100)`} />
}

export default function Clock() {
  const [time, setTime] = useState(() => new Date())

  useEffect(() => {
    const id = setInterval(() => setTime(new Date()), 1000)
    return () => clearInterval(id)
  }, [])

  const s = time.getSeconds()
  const m = time.getMinutes() + s / 60
  const h = (time.getHours() % 12) + m / 60

  return (
    <section className="card relative overflow-hidden text-center">
      <div className="pointer-events-none absolute -top-20 left-1/2 size-72 -translate-x-1/2 rounded-full bg-brand/20 blur-3xl" />
      <h2 className="relative text-xs font-bold uppercase tracking-[0.3em] text-muted">Цифровые часы</h2>
      <svg viewBox="0 0 200 200" className="relative mx-auto mt-6 w-56" role="img" aria-label={time.toLocaleTimeString('ru-RU')}>
        <circle cx="100" cy="100" r="92" fill="#ffffff06" stroke="#ffffff1a" strokeWidth="2" />
        {Array.from({ length: 12 }, (_, i) => (
          <line key={i} x1="100" y1="14" x2="100" y2={i % 3 ? 22 : 28} stroke={i % 3 ? '#ffffff40' : '#fbbf24'} strokeWidth={i % 3 ? 2 : 3} strokeLinecap="round" transform={`rotate(${i * 30} 100 100)`} />
        ))}
        <Hand deg={h * 30} length={46} width={6} color="#eef0ff" />
        <Hand deg={m * 6} length={66} width={4} color="#9097b8" />
        <Hand deg={s * 6} length={74} width={2} color="#f472b6" />
        <circle cx="100" cy="100" r="5" fill="#f472b6" />
      </svg>
      <p className="relative mt-6 font-mono text-5xl font-bold tabular-nums tracking-wider text-ink">{time.toLocaleTimeString('ru-RU')}</p>
      <p className="relative mt-2 text-sm capitalize text-muted">{time.toLocaleDateString('ru-RU', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}</p>
    </section>
  )
}
