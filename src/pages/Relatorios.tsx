import PageHeader from '../components/PageHeader'
import MetricCard from '../components/MetricCard'
import { projects } from '../data/demo'
import { euro } from '../utils/format'

export default function Relatorios() {
  const budget = projects.reduce((s, p) => s + p.budget, 0)
  const spent = projects.reduce((s, p) => s + p.spent, 0)
  return <>
    <PageHeader eyebrow="ANÁLISE E DESEMPENHO" title="Relatórios" subtitle="Uma leitura consolidada da situação financeira das obras."
      action={<button className="button button-dark" onClick={() => window.print()}>Exportar relatório</button>} />
    <section className="metric-grid">
      <MetricCard label="ORÇAMENTO TOTAL" value={euro(budget)} />
      <MetricCard label="CUSTOS REGISTADOS" value={euro(spent)} />
      <MetricCard label="SALDO GLOBAL" value={euro(budget - spent)} tone="olive"/>
      <MetricCard label="TAXA DE EXECUÇÃO" value={`${Math.round(spent / budget * 100)}%`} />
    </section>
    <section className="report-grid">
      <article className="surface-card report-chart"><div className="eyebrow">COMPARAÇÃO POR PROJETO</div><h2>Custos vs. orçamento</h2>
        {projects.map(p => <div className="compare-row" key={p.id}><span>{p.name}</span><div className="compare-bars"><i style={{width: `${p.budget / 125000 * 100}%`}}/><b style={{width: `${p.spent / 125000 * 100}%`}}/></div><small>{Math.round(p.spent / p.budget * 100)}%</small></div>)}
        <div className="compare-legend"><span><i/> Orçamento</span><span><b/> Custos</span></div>
      </article>
      <article className="surface-card report-note"><div className="eyebrow">INDICADOR DE CONTROLO</div><h2>Execução orçamental</h2><div className="big-report-number">{Math.round(spent / budget * 100)}<small>%</small></div><p>Percentagem do orçamento global já comprometida em custos.</p><div className="progress-track"><i style={{width: `${spent / budget * 100}%`}}/></div></article>
    </section>
  </>
}
