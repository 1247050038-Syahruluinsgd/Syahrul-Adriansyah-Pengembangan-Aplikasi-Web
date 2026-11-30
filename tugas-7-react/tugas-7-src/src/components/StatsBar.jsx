import StatItem from './StatItem.jsx'

export default function StatsBar({ total, selesai }) {
  const progress = total === 0 ? 0 : Math.round((selesai / total) * 100)
  return (
    <section className="stats" aria-label="Ringkasan">
      <StatItem label="Total tugas" value={total} />
      <StatItem label="Selesai" value={selesai} />
      <StatItem label="Belum selesai" value={total - selesai} />
      <div className="progress" role="progressbar" aria-valuenow={progress} aria-valuemin="0" aria-valuemax="100">
        <div style={{ width: progress + '%' }} />
        <span>{progress}% selesai</span>
      </div>
    </section>
  )
}
