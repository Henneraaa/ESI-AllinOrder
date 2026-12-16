import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, MapPin, CalendarDays, FileText } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import MetricCard from '../components/MetricCard'
import { projects } from '../data/demo'
import { euro } from '../utils/format'

export default function ObraDetalhes() {
  const { id } = useParams()
  const project = projects.find(p => p.id === Number(id))
  if (!project) return <div className="surface-card empty-state">Obra não encontrada. <Link to="/obras">Voltar às obras</Link></div>
  return <>
    <Link to="/obras" className="back-link"><ArrowLeft size={15}/> Voltar às obras</Link>
    <PageHeader eyebrow={`FICHA DA OBRA / #${String(project.id).padStart(3, '0')}`} title={project.name} subtitle={project.location}
      action={<span className={`status large-status ${project.status === 'Concluída' ? 'status-done' : ''}`}>{project.status}</span>} />
    <section className="metric-grid detail-metrics">
      <MetricCard label="ORÇAMENTO" value={euro(project.budget)} />
      <MetricCard label="CUSTOS INCORRIDOS" value={euro(project.spent)} />
      <MetricCard label="SALDO DISPONÍVEL" value={euro(project.budget - project.spent)} tone="olive"/>
      <MetricCard label="EXECUÇÃO" value={`${project.progress}%`} />
    </section>
    <section className="detail-grid">
      <article className="surface-card detail-info">
        <div className="eyebrow">INFORMAÇÃO DO PROJETO</div><h2>Dados gerais</h2>
        <div className="info-line"><MapPin size={17}/><span><small>Localização</small><b>{project.location}</b></span></div>
        <div className="info-line"><CalendarDays size={17}/><span><small>Data de início</small><b>{project.startDate}</b></span></div>
        <div className="info-line"><CalendarDays size={17}/><span><small>Previsão de conclusão</small><b>{project.expectedEnd}</b></span></div>
        <div className="execution-block"><div><span>Execução da obra</span><b>{project.progress}%</b></div><div className="progress-track"><i style={{width: `${project.progress}%`}}/></div></div>
      </article>
      <article className="surface-card expense-card">
        <div className="section-heading"><div><div className="eyebrow">MOVIMENTOS FINANCEIROS</div><h2>Últimas despesas</h2></div><button className="button button-light" onClick={() => alert('O registo de despesas será implementado na próxima etapa.')}>Registar despesa</button></div>
        {project.expenses.map(e => <div className="expense-row" key={e.id}><div className="expense-icon"><FileText size={16}/></div><div><b>{e.description}</b><small>{e.category} · {e.date}</small></div><strong>{euro(e.amount)}</strong></div>)}
        {!project.expenses.length && <div className="empty-state">Ainda não existem despesas registadas.</div>}
      </article>
    </section>
  </>
}
