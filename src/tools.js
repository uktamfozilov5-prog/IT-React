import Todo from './pages/Todo'
import Weather from './pages/Weather'
import Converter from './pages/Converter'
import Users from './pages/Users'
import Clock from './pages/Clock'
import Counter from './pages/Counter'
import Languages from './pages/Languages'

export const tools = [
  { path: '/todo', icon: '✅', title: 'Задачи', text: 'Список дел с фильтрами и прогрессом', Page: Todo },
  { path: '/weather', icon: '🌤️', title: 'Погода', text: 'Сейчас и прогноз на неделю в любом городе', Page: Weather },
  { path: '/converter', icon: '💱', title: 'Конвертер валют', text: 'Пересчёт по актуальному курсу', Page: Converter },
  { path: '/users', icon: '👥', title: 'Контакты', text: 'Поиск, добавление и редактирование', Page: Users },
  { path: '/clock', icon: '🕐', title: 'Часы', text: 'Стрелочные и цифровые', Page: Clock },
  { path: '/counter', icon: '🔢', title: 'Счётчик', text: 'С выбором шага', Page: Counter },
  { path: '/languages', icon: '💻', title: 'Языки', text: 'Кто и когда создал популярные языки', Page: Languages },
]
