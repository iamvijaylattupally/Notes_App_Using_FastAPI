import { FormEvent, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { api, setAuthToken } from '../api/client'
import { useAuth } from '../auth/AuthContext'

export default function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    setError(null)
    setLoading(true)
    const body = new URLSearchParams()
    body.set('username', email)
    body.set('password', password)
    try {
      const { data } = await api.post('/auth/login', body, { headers: { 'Content-Type': 'application/x-www-form-urlencoded' } })
      login(data.access_token)
      setAuthToken(data.access_token)
      navigate('/')
    } catch (err: any) {
      setError(err?.response?.data?.detail ?? 'Login failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="stack" style={{ maxWidth: 420, margin: '48px auto' }}>
      <h2>Login</h2>
      {error && <div className="card error">{error}</div>}
      <form className="stack card" onSubmit={onSubmit}>
        <input className="input" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} disabled={loading} />
        <input className="input" placeholder="Password" type="password" value={password} onChange={e => setPassword(e.target.value)} disabled={loading} />
        <button className="btn" type="submit" disabled={loading}>{loading ? (<span className="row" style={{alignItems:'center'}}><span className="spinner"></span><span>Logging in...</span></span>) : 'Login'}</button>
        <div>Don't have an account? <Link to="/signup">Sign up</Link></div>
      </form>
    </div>
  )
}


