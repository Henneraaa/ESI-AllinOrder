import { Outlet } from 'react-router-dom'
import { Bell, ChevronDown } from 'lucide-react'
import Sidebar from '../components/Sidebar'

export default function MainLayout() {
  return (
    <div className="app-shell">
      <Sidebar />
      <div className="main-column">
        <div className="topbar">
          <div className="breadcrumb">ALL IN ORDER <span>/</span> ÁREA DE GESTÃO</div>
          <div className="topbar-right">
            <span className="date-label">09 DEZEMBRO 2026</span>
            <button className="icon-button" aria-label="Notificações"><Bell size={17} /></button>
            <button className="profile-button"><span className="avatar">S</span><span>Administrador</span><ChevronDown size={14}/></button>
          </div>
        </div>
        <main className="page-content"><Outlet /></main>
        <footer className="app-footer"><span>ALL IN ORDER © 2026</span><span>GESTÃO FINANCEIRA DE OBRAS</span></footer>
      </div>
    </div>
  )
}
