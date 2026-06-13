import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { CalendarDays, LayoutDashboard, LogOut, Sparkles, Telescope } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

export function Layout() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/auth')
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand-card">
          <div className="brand-mark">A</div>
          <div>
            <h1>Astrologer CRM</h1>
            <p>Appointments, astrology profiles, and admin insights</p>
          </div>
        </div>

        <nav className="nav-stack">
          <NavLink to="/dashboard" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
            <LayoutDashboard size={18} /> Dashboard
          </NavLink>
          <NavLink to="/astrologers" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
            <Sparkles size={18} /> Astrologers
          </NavLink>
          <NavLink to="/appointments" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
            <CalendarDays size={18} /> Appointments
          </NavLink>
        </nav>

        <div className="sidebar-footer">
          <div className="mini-profile">
            <span>{user?.fullName?.slice(0, 1) || 'A'}</span>
            <div>
              <strong>{user?.fullName || 'Admin'}</strong>
              <small>{user?.email || 'admin@astrolager.com'}</small>
            </div>
          </div>
          <button className="ghost-button" onClick={handleLogout}>
            <LogOut size={16} /> Logout
          </button>
        </div>
      </aside>

      <main className="content-area">
        <header className="topbar">
          <div>
            <p className="eyebrow">Final Year Project</p>
            <h2>Astrologer CRM control center</h2>
          </div>
          <div className="topbar-badge">
            <Telescope size={16} /> JWT secured admin portal
          </div>
        </header>
        <Outlet />
      </main>
    </div>
  )
}