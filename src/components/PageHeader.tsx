type Props = { eyebrow?: string; title: string; subtitle?: string; action?: React.ReactNode }

export default function PageHeader({ eyebrow, title, subtitle, action }: Props) {
  return (
    <header className="page-header">
      <div>
        {eyebrow && <div className="eyebrow">{eyebrow}</div>}
        <h1>{title}</h1>
        {subtitle && <p>{subtitle}</p>}
      </div>
      {action && <div className="header-action">{action}</div>}
    </header>
  )
}
