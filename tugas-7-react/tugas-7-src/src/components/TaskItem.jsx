import { useState } from 'react'

export default function TaskItem({ task, onToggle, onDelete }) {
  const [open, setOpen] = useState(false)
  const late = !task.done && task.deadline < new Date().toISOString().slice(0, 10)

  return (
    <li className={'task' + (task.done ? ' done' : '')}>
      <input type="checkbox" checked={task.done} onChange={() => onToggle(task.id)} aria-label={'Tandai selesai: ' + task.title} />
      <div className="body">
        <h3>{task.title}</h3>
        <p className="meta">
          {task.course} &middot; Tenggat {task.deadline}
          {late && <span className="late">Terlambat</span>}
        </p>
        {open && <p className="note">{task.note || 'Tidak ada catatan.'}</p>}
      </div>
      <div className="actions">
        <button className="btn" onClick={() => setOpen(!open)}>{open ? 'Sembunyikan' : 'Detail'}</button>
        <button className="btn danger" onClick={() => onDelete(task.id)}>Hapus</button>
      </div>
    </li>
  )
}
