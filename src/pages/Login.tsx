import { ArrowUpRight, LockKeyhole, UserRound } from 'lucide-react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Brand from '../components/Brand'

export default function Login() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const navigate = useNavigate()

  function submit(e: React.FormEvent) {
    e.preventDefault()
    if (username.trim() && password.trim()) navigate('/')
  }

  return (
    <div className="login-page">
      <section className="login-story">
        <Brand />

        <div className="login-message">
          <div className="eyebrow login-anim-1">CONTROLO FINANCEIRO DE OBRAS</div>
          <h1 className="login-anim-2">
            Da previsão<br/>à conclusão.<br/><em>Tudo em ordem.</em>
          </h1>
          <p className="login-anim-3">
            Uma visão clara sobre cada projeto, cada custo e cada decisão.
          </p>
        </div>

        <div className="login-footnote login-anim-4">
          PRECISÃO · CONTROLO · DECISÃO
        </div>
      </section>

      <section className="login-form-area">
        <form className="login-card login-form-animated" onSubmit={submit}>
          <h2>Bem-vindo.</h2>
          <p>Introduza os seus dados para continuar.</p>

          <label>Utilizador</label>
          <div className="field-with-icon">
            <UserRound size={17}/>
            <input value={username} onChange={e => setUsername(e.target.value)} placeholder="O seu utilizador" />
          </div>

          <label>Palavra-passe</label>
          <div className="field-with-icon">
            <LockKeyhole size={17}/>
            <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="A sua palavra-passe" />
          </div>

          <button className="button button-dark button-wide" type="submit">
            Entrar <ArrowUpRight size={17}/>
          </button>

          <div className="demo-note">Protótipo inicial · autenticação demonstrativa</div>
        </form>
      </section>
    </div>
  )
}