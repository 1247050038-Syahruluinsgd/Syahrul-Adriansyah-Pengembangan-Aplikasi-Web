import { useState } from 'react'
import Header from './components/Header.jsx'
import StatsBar from './components/StatsBar.jsx'
import TaskForm from './components/TaskForm.jsx'
import FilterBar from './components/FilterBar.jsx'
import TaskList from './components/TaskList.jsx'
import Footer from './components/Footer.jsx'

const initialTasks = [
  { id: 1, title: 'Tugas 7: Component-Based UI dengan React', course: 'Pengembangan Aplikasi Web', deadline: '2026-12-05', done: false, note: 'Publikasikan di website pribadi dan GitHub.' },
  { id: 2, title: 'Laporan praktikum basis data', course: 'Basis Data', deadline: '2026-12-02', done: false, note: 'Sertakan ERD dan query SQL.' },
  { id: 3, title: 'Rangkuman jurnal sistematis', course: 'Metodologi Penelitian', deadline: '2026-11-28', done: true, note: 'Minimal 5 jurnal.' },
]

export default function App() {
  const [tasks, setTasks] = useState(initialTasks)
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState('semua')

  const addTask = (task) => setTasks([{ ...task, id: Date.now(), done: false }, ...tasks])
  const deleteTask = (id) => setTasks(tasks.filter((t) => t.id !== id))
  const toggleTask = (id) => setTasks(tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t)))

  const visible = tasks.filter((t) => {
    const matchFilter = filter === 'semua' || (filter === 'selesai' ? t.done : !t.done)
    const q = query.toLowerCase()
    return matchFilter && (t.title.toLowerCase().includes(q) || t.course.toLowerCase().includes(q))
  })

  return (
    <>
      <Header nama="Syahrul Adriansyah" nim="1247050038" />
      <main className="wrap">
        <StatsBar total={tasks.length} selesai={tasks.filter((t) => t.done).length} />
        <div className="layout">
          <TaskForm onAdd={addTask} />
          <section aria-label="Daftar tugas">
            <FilterBar query={query} onQuery={setQuery} filter={filter} onFilter={setFilter} />
            <TaskList tasks={visible} onToggle={toggleTask} onDelete={deleteTask} />
          </section>
        </div>
      </main>
      <Footer nama="Syahrul Adriansyah" nim="1247050038" />
    </>
  )
}
