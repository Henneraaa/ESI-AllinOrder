import { useMemo, useState } from 'react'
import { Plus, Search, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import { projects } from '../data/demo'
import { euro } from '../utils/format'

export default function Obras() {
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState('Todas')
  const filtered = useMemo(() => projects.filter(p =>
    (filter === 'Todas' || p.status === filter) &&
    `${p.name} ${p.location}`.toLowerCase().includes(query.toLowerCase())
  ), [query, filter])

  return <>
    <PageHeader eyebrow="CARTEIRA DE PROJETOS" title="Obras" subtitle="Consulte e acompanhe os projetos da empresa."
      action={<button className="button button-dark" onClick={() => alert('A criação de obras será implementada na próxima etapa.')}><Plus size={16}/> Nova obra</button>} />
    <section className="surface-card list-card">
      <div className="list-toolbar">
        <div className="filter-tabs">{['Todas', 'Em curso', 'Concluída'].map(f => <button key={f} className={filter === f ? 'filter-active' : ''} onClick={() => setFilter(f)}>{f}</button>)}</div>
        <label className="search-field"><Search size={16}/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Pesquisar obra ou localização"/></label>
      </div>
      <div className="project-table">
        <div className="table-head"><span>OBRA</span><span>LOCALIZAÇÃO</span><span>ORÇAMENTO</span><span>EXECUÇÃO</span><span>ESTADO</span><span/></div>
        {filtered.map(p => <Link className="table-row" to={`/obras/${p.id}`} key={p.id}>
          <strong>{p.name}</strong><span>{p.location}</span><span>{euro(p.budget)}</span>
          <span className="progress-cell"><i><b style={{width: `${p.progress}%`}}/></i>{p.progress}%</span>
          <span><em className={`status ${p.status === 'Concluída' ? 'status-done' : ''}`}>{p.status}</em></span><ArrowUpRight size={15}/>
        </Link>)}
        {!filtered.length && <div className="empty-state">Não foram encontradas obras.</div>}
      </div>
    </section>
  </>
}
