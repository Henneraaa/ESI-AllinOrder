type Props = { label: string; value: string; note?: string; tone?: 'olive' | 'plain' }

export default function MetricCard({ label, value, note, tone = 'plain' }: Props) {
  return (
    <article className={`metric-card ${tone === 'olive' ? 'metric-olive' : ''}`}>
      <div className="metric-label">{label}</div>
      <div className="metric-value">{value}</div>
      {note && <div className="metric-note">{note}</div>}
    </article>
  )
}
