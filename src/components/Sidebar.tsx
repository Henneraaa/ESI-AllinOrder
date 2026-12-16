import { NavLink } from 'react-router-dom'
import { LayoutDashboard, Building2, ReceiptText, ChartNoAxesCombined, Settings2, LogOut } from 'lucide-react'
import Brand from './Brand'

const links = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/obras', label: 'Obras', icon: Building2 },
  { to: '/obras', label: 'Despesas', icon: ReceiptText },
  { to: '/relatorios', label: 'Relatórios', icon: ChartNoAxesCombined },
  { to: '/definicoes', label: 'Definições', icon: Settings2 },
]

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <Brand />
      <div className="nav-label">GESTÃO</div>
      <nav className="side-nav">
        {links.map(({ to, label, icon: Icon, end }) => (
          <NavLink key={label} to={to} end={end} className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
            <Icon size={17} strokeWidth={1.7} />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>
      <div className="sidebar-bottom">
        <div className="workspace-chip"><span className="workspace-dot" /> Espaço de trabalho</div>
        <NavLink to="/login" className="nav-link"><LogOut size={17} /> <span>Terminar sessão</span></NavLink>
      </div>
    </aside>
  )
}
