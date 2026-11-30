import { useState } from 'react'

export default function TaskForm({ onAdd }) {
  const [title, setTitle] = useState('')
  const [course, setCourse] = useState('')
  const [deadline, setDeadline] = useState('')
  const [note, setNote] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!title.trim() || !course.trim() || !deadline) {
      setError('Judul, mata kuliah, dan tenggat wajib diisi.')
      return
    }
    onAdd({ title: title.trim(), course: course.trim(), deadline, note: note.trim() })
    setTitle(''); setCourse(''); setDeadline(''); setNote(''); setError('')
  }

  return (
    <form className="form" id="tambah" onSubmit={handleSubmit}>
      <h2>Tambah tugas</h2>
      <label>Judul tugas
        <input value={title} onChange={(e) => setTitle(e.target.value)} />
      </label>
      <label>Mata kuliah
        <input value={course} onChange={(e) => setCourse(e.target.value)} />
      </label>
      <label>Tenggat
        <input type="date" value={deadline} onChange={(e) => setDeadline(e.target.value)} />
      </label>
      <label>Catatan (opsional)
        <textarea rows="3" value={note} onChange={(e) => setNote(e.target.value)} />
      </label>
      {error && <p className="error" role="alert">{error}</p>}
      <button type="submit" className="btn primary">Simpan tugas</button>
    </form>
  )
}
