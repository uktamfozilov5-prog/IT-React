import { useEffect, useState } from 'react'

const quick = ['Ташкент', 'Самарканд', 'Бухара', 'Москва', 'Дубай', 'Лондон']
const codes = [
  [[0], '☀️', 'Ясно'], [[1, 2], '🌤️', 'Малооблачно'], [[3], '☁️', 'Пасмурно'], [[45, 48], '🌫️', 'Туман'],
  [[51, 53, 55, 56, 57], '🌦️', 'Морось'], [[61, 63, 65, 66, 67, 80, 81, 82], '🌧️', 'Дождь'],
  [[71, 73, 75, 77, 85, 86], '🌨️', 'Снег'], [[95, 96, 99], '⛈️', 'Гроза'],
]
const describe = (code) => { const hit = codes.find(([list]) => list.includes(code)); return hit ? { icon: hit[1], text: hit[2] } : { icon: '🌡️', text: '—' } }
const deg = (n) => `${Math.round(n)}°`

async function getJson(url, signal) {
  const response = await fetch(url, { signal })
  if (!response.ok) throw new Error('Сервис погоды недоступен. Попробуйте позже.')
  return response.json()
}

// Open-Meteo needs no API key.
async function loadCity(name, signal) {
  const found = await getJson(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(name)}&count=1&language=ru`, signal)
  const place = found.results?.[0]
  if (!place) throw new Error(`Город «${name}» не найден`)
  const params = new URLSearchParams({
    latitude: place.latitude, longitude: place.longitude, timezone: 'auto', wind_speed_unit: 'kmh',
    current: 'temperature_2m,apparent_temperature,relative_humidity_2m,surface_pressure,wind_speed_10m,cloud_cover,weather_code',
    daily: 'weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum',
  })
  return { place, ...(await getJson(`https://api.open-meteo.com/v1/forecast?${params}`, signal)) }
}

export default function Weather() {
  const [query, setQuery] = useState({ city: quick[0] })
  const [data, setData] = useState(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)
  const [text, setText] = useState('')

  // A new query object cancels the previous request, so a slow answer can't overwrite a newer one.
  useEffect(() => {
    const controller = new AbortController()
    loadCity(query.city, controller.signal)
      .then((result) => { setData(result); setError('') })
      .catch((err) => { if (!controller.signal.aborted) setError(err instanceof TypeError ? 'Нет соединения с интернетом' : err.message) })
      .finally(() => { if (!controller.signal.aborted) setLoading(false) })
    return () => controller.abort()
  }, [query])

  const search = (city) => { setLoading(true); setQuery({ city }) }
  const submit = (e) => { e.preventDefault(); if (text.trim()) { search(text.trim()); setText('') } }
  const now = data?.current

  return (
    <section className="card">
      <h1 className="card-title">Погода</h1>
      <form onSubmit={submit} className="mt-6 flex gap-2">
        <input className="input" placeholder="Название города" aria-label="Название города" value={text} onChange={(e) => setText(e.target.value)} />
        <button className="btn" disabled={!text.trim()}>Найти</button>
      </form>
      <div className="mt-3 flex flex-wrap gap-2">{quick.map((city) => <button key={city} className="chip hover:text-ink" onClick={() => search(city)}>{city}</button>)}</div>
      {error && <p className="alert mt-4" role="alert">{error}</p>}
      {!data && loading && <p className="py-16 text-center text-muted">Загрузка…</p>}
      {data && (
        <div className={`transition-opacity ${loading ? 'opacity-50' : ''}`} aria-busy={loading}>
          <div className="mt-6 flex flex-wrap items-center gap-6 rounded-3xl bg-gradient-to-br from-brand/30 to-brand-2/20 p-6 md:p-8">
            <span className="text-7xl" aria-hidden="true">{describe(now.weather_code).icon}</span>
            <div>
              <h2 className="font-display text-2xl font-bold">{data.place.name}</h2>
              <p className="text-sm text-muted">{data.place.country} · {now.time.slice(11, 16)}</p>
              <p className="font-display mt-2 text-6xl font-extrabold">{deg(now.temperature_2m)}</p>
              <p className="mt-1 text-sm">{describe(now.weather_code).text}, ощущается как {deg(now.apparent_temperature)}</p>
            </div>
          </div>
          <dl className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {[['Влажность', `${now.relative_humidity_2m}%`], ['Ветер', `${Math.round(now.wind_speed_10m)} км/ч`], ['Давление', `${Math.round(now.surface_pressure * 0.750062)} мм`], ['Облачность', `${now.cloud_cover}%`]].map(([label, value]) => (
              <div key={label} className="rounded-2xl border border-edge bg-panel-2 p-4"><dt className="text-xs text-muted">{label}</dt><dd className="mt-1 text-xl font-semibold">{value}</dd></div>
            ))}
          </dl>
          <h3 className="font-display mb-3 mt-8 text-lg font-bold">На неделю</h3>
          <ul className="divide-y divide-edge rounded-2xl border border-edge bg-panel-2">
            {data.daily.time.map((day, i) => (
              <li key={day} className="flex items-center gap-4 px-4 py-3 text-sm">
                <span className="w-24 capitalize">{i ? new Date(`${day}T00:00Z`).toLocaleDateString('ru-RU', { weekday: 'short', day: 'numeric', month: 'short', timeZone: 'UTC' }) : 'Сегодня'}</span>
                <span className="text-xl" title={describe(data.daily.weather_code[i]).text}>{describe(data.daily.weather_code[i]).icon}</span>
                <span className="flex-1 text-xs text-muted">{data.daily.precipitation_sum[i] > 0 ? `${data.daily.precipitation_sum[i]} мм` : ''}</span>
                <span className="font-semibold">{deg(data.daily.temperature_2m_max[i])}</span><span className="text-muted">{deg(data.daily.temperature_2m_min[i])}</span>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-xs text-muted">Данные: <a className="underline" href="https://open-meteo.com/">Open-Meteo</a></p>
        </div>
      )}
    </section>
  )
}
