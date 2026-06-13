import { useMemo, useState } from 'react'
import { Eye, EyeOff, MoonStar, ShieldCheck, Sparkles } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export function AuthPage() {
  const [mode, setMode] = useState('login')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()
  const { login, register } = useAuth()
  const isLogin = mode === 'login'

  const [form, setForm] = useState({
    fullName: 'Astro Admin',
    email: 'admin@astrolager.com',
    password: 'Admin@12345',
  })

  const subtitle = useMemo(
    () => (isLogin ? 'Return to the admin portal' : 'Create a new admin account'),
    [isLogin],
  )

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')
    setLoading(true)
    try {
      const payload = isLogin
        ? { email: form.email, password: form.password }
        : { fullName: form.fullName, email: form.email, password: form.password }
      await (isLogin ? login(payload) : register(payload))
      navigate('/dashboard')
    } catch (submissionError) {
      setError(submissionError?.response?.data?.message || submissionError.message || 'Authentication failed')
    } finally {
      setLoading(false)
    }
  }

  const updateField = (field) => (event) => {
    setForm((current) => ({ ...current, [field]: event.target.value }))
  }

  return (
    <div className="auth-screen">
      <div className="auth-hero">
        <div className="hero-glow hero-glow-one" />
        <div className="hero-glow hero-glow-two" />
        <div className="auth-badge">
          <MoonStar size={16} /> Student showcase edition
        </div>
        <h1>Astrologer CRM</h1>
        <p>
          Manage astrologers, schedule appointments, and track business health in a polished dashboard built for a final year CSE submission.
        </p>
        <ul className="feature-list">
          <li><ShieldCheck size={16} /> JWT authentication</li>
          <li><Sparkles size={16} /> Search and CRUD management</li>
          <li><MoonStar size={16} /> Dashboard with live stats</li>
        </ul>
      </div>

      <div className="auth-card">
        <div className="auth-tabs">
          <button className={isLogin ? 'active' : ''} onClick={() => setMode('login')}>Login</button>
          <button className={!isLogin ? 'active' : ''} onClick={() => setMode('register')}>Register</button>
        </div>
        <div className="auth-copy">
          <h2>{isLogin ? 'Login' : 'Register'}</h2>
          <p>{subtitle}</p>
        </div>

        <form className="form-grid" onSubmit={handleSubmit}>
          {!isLogin && (
            <label>
              Full name
              <input value={form.fullName} onChange={updateField('fullName')} placeholder="Astro Admin" required />
            </label>
          )}
          <label>
            Email
            <input type="email" value={form.email} onChange={updateField('email')} placeholder="admin@astrolager.com" required />
          </label>
          <label>
            Password
            <div className="password-field">
              <input
                type={showPassword ? 'text' : 'password'}
                value={form.password}
                onChange={updateField('password')}
                placeholder="Admin@12345"
                required
              />
              <button type="button" onClick={() => setShowPassword((value) => !value)}>
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </label>

          {error && <p className="form-error">{error}</p>}

          <button className="primary-button" disabled={loading}>
            {loading ? 'Please wait...' : isLogin ? 'Login to dashboard' : 'Create admin account'}
          </button>
        </form>

        <div className="auth-footnote">
          Default demo account: admin@astrolager.com / Admin@12345
        </div>
      </div>
    </div>
  )
}