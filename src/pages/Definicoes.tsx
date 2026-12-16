import { useState } from 'react'
import { UserRound, Bell, ShieldCheck } from 'lucide-react'
import PageHeader from '../components/PageHeader'

export default function Definicoes() {
  const [alerts, setAlerts] = useState(true)
  const [weekly, setWeekly] = useState(true)
  const [expenses, setExpenses] = useState(false)
  return <>
    <PageHeader eyebrow="CONFIGURAÇÃO DA PLATAFORMA" title="Definições" subtitle="Gira a conta e as preferências do espaço de trabalho." />
    <div className="settings-grid">
      <section className="surface-card settings-panel"><div className="settings-title"><UserRound/><div><h2>Conta de utilizador</h2><p>Informação do perfil atual.</p></div></div>
        <div className="profile-summary"><div className="avatar avatar-large">S</div><div><b>Administrador</b><span>Administrador da plataforma</span></div></div>
        <div className="settings-field"><span>Nome</span><b>Administrador</b></div><div className="settings-field"><span>Email</span><b>admin@allinorder.pt</b></div><div className="settings-field"><span>Função</span><b>Administrador</b></div>
      </section>
      <section className="surface-card settings-panel"><div className="settings-title"><Bell/><div><h2>Notificações</h2><p>Escolhe os alertas que pretendes receber.</p></div></div>
        <Toggle label="Alertas de desvios orçamentais" value={alerts} onChange={setAlerts}/>
        <Toggle label="Resumo semanal por email" value={weekly} onChange={setWeekly}/>
        <Toggle label="Notificações de novas despesas" value={expenses} onChange={setExpenses}/>
      </section>
      <section className="surface-card settings-panel security-panel"><div className="settings-title"><ShieldCheck/><div><h2>Segurança</h2><p>Controlos de acesso e proteção da conta.</p></div></div><p className="muted-copy">A autenticação e as permissões serão ligadas ao backend numa fase posterior.</p></section>
    </div>
  </>
}

function Toggle({ label, value, onChange }: { label: string; value: boolean; onChange: (v: boolean) => void }) {
  return <label className="toggle-row"><span>{label}</span><input type="checkbox" checked={value} onChange={e => onChange(e.target.checked)}/><i/></label>
}
