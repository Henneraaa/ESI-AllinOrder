import { ArrowUpRight, ArrowRight, Plus } from 'lucide-react'
import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import MetricCard from '../components/MetricCard'
import { projects } from '../data/demo'
import { euro } from '../utils/format'

export default function Dashboard() {
  const active = projects.filter(p => p.status === 'Em curso')
  const budget = projects.reduce((sum, p) => sum + p.budget, 0)
  const spent = projects.reduce((sum, p) => sum + p.spent, 0)

  return (
    <>
      <PageHeader eyebrow="PAINEL DE CONTROLO / 09.12.2026" title="Bom dia." subtitle="Aqui está o ponto de situação das suas obras."
        action={<Link to="/obras" className="button button-dark"><Plus size={16}/> Nova obra</Link>} />
      <section className="metric-grid">
        <MetricCard label="ORÇAMENTO GLOBAL" value={euro(budget)} note="Total das obras registadas" />
        <MetricCard label="CUSTOS INCORRIDOS" value={euro(spent)} note="Despesas acumuladas" />
        <MetricCard label="SALDO DISPONÍVEL" value={euro(budget - spent)} note="Orçamento por executar" tone="olive" />
        <MetricCard label="OBRAS ATIVAS" value={String(active.length).padStart(2, '0')} note={`${projects.length} obras no total`} />
      </section>
      <section className="dashboard-grid">
        <article className="surface-card cost-card">
          <div className="section-heading"><div><div className="eyebrow">DESEMPENHO FINANCEIRO</div><h2>Evolução de custos</h2></div><span className="period-pill">ANO 2026</span></div>
          <div className="chart-placeholder">
            <div className="chart-y-labels"><span>80k</span><span>60k</span><span>40k</span><span>20k</span><span>0</span></div>
            <div className="chart-main">
              <div className="chart-grid-lines"><i/><i/><i/><i/><i/></div>
              <svg viewBox="0 0 600 190" preserveAspectRatio="none" role="img" aria-label="Gráfico ilustrativo da evolução de custos">
                <path d="M0 164 L70 143 L130 148 L195 115 L260 123 L330 91 L395 96 L460 61 L520 52 L600 20" fill="none" stroke="#737b55" strokeWidth="2.5"/>
                <path d="M0 164 L70 143 L130 148 L195 115 L260 123 L330 91 L395 96 L460 61 L520 52 L600 20 L600 190 L0 190Z" fill="#737b55" opacity=".09"/>
              </svg>
              <div className="chart-months"><span>Jan</span><span>Fev</span><span>Mar</span><span>Abr</span><span>Mai</span><span>Jun</span><span>Jul</span><span>Ago</span><span>Set</span><span>Out</span><span>Nov</span><span>Dez</span></div>
            </div>
          </div>
          <div className="chart-legend"><span><i className="legend-olive"/> Custos acumulados</span><span><i className="legend-gray"/> Período de referência</span></div>
        </article>
        <article className="surface-card distribution-card">
          <div className="eyebrow">ESTRUTURA DE DESPESA</div><h2>Distribuição de custos</h2>
          <div className="donut-wrap"><div className="donut"><div/></div><div className="donut-legend">
            <span><i className="swatch olive"/>Materiais <b>46%</b></span>
            <span><i className="swatch sand"/>Mão de obra <b>28%</b></span>
            <span><i className="swatch gray"/>Equipamento <b>12%</b></span>
            <span><i className="swatch pale"/>Outros <b>14%</b></span>
          </div></div>
        </article>
      </section>
      <section className="surface-card projects-preview">
        <div className="section-heading"><div><div className="eyebrow">ACOMPANHAMENTO</div><h2>Obras em destaque</h2></div><Link to="/obras" className="text-link">Ver todas as obras <ArrowRight size={15}/></Link></div>
        <div className="project-table">
          <div className="table-head"><span>OBRA</span><span>LOCALIZAÇÃO</span><span>ORÇAMENTO</span><span>EXECUÇÃO</span><span>ESTADO</span><span/></div>
          {projects.slice(0, 3).map(p => <Link className="table-row" to={`/obras/${p.id}`} key={p.id}>
            <strong>{p.name}</strong><span>{p.location}</span><span>{euro(p.budget)}</span>
            <span className="progress-cell"><i><b style={{width: `${p.progress}%`}}/></i>{p.progress}%</span>
            <span><em className={`status ${p.status === 'Concluída' ? 'status-done' : ''}`}>{p.status}</em></span><ArrowUpRight size={15}/>
          </Link>)}
        </div>
      </section>
    </>
  )
}
