import { useEffect, useState } from 'react'
import { CalendarClock, ChartColumn, UserRound } from 'lucide-react'
import { dashboardApi, appointmentsApi, astrologersApi } from '../api/client'
import { StatCard } from '../components/StatCard'

export function DashboardPage() {
  const [stats, setStats] = useState(null)
  const [recentAppointments, setRecentAppointments] = useState([])
  const [astrologers, setAstrologers] = useState([])

  useEffect(() => {
    const load = async () => {
      const [statsResponse, appointmentsResponse, astrologersResponse] = await Promise.all([
        dashboardApi.stats(),
        appointmentsApi.list(),
        astrologersApi.list(),
      ])
      setStats(statsResponse.data)
      setRecentAppointments(appointmentsResponse.data.slice(0, 3))
      setAstrologers(astrologersResponse.data.slice(0, 3))
    }
    load()
  }, [])

  return (
    <section className="stack">
      <div className="stats-grid">
        <StatCard label="Total astrologers" value={stats?.totalAstrologers ?? '—'} hint="All profiles in the system" tone="sun" />
        <StatCard label="Active specialists" value={stats?.availableAstrologers ?? '—'} hint="Currently available for appointments" tone="sea" />
        <StatCard label="Appointments" value={stats?.totalAppointments ?? '—'} hint="Managed through the dashboard" tone="violet" />
        <StatCard label="Upcoming this week" value={stats?.upcomingAppointments ?? '—'} hint="Next seven days" tone="gold" />
      </div>

      <div className="dashboard-grid">
        <article className="panel panel-accent">
          <div className="panel-title">
            <span><ChartColumn size={18} /> Status overview</span>
          </div>
          <div className="mini-grid">
            <div><strong>{stats?.scheduledAppointments ?? 0}</strong><span>Scheduled</span></div>
            <div><strong>{stats?.confirmedAppointments ?? 0}</strong><span>Confirmed</span></div>
            <div><strong>{stats?.completedAppointments ?? 0}</strong><span>Completed</span></div>
            <div><strong>{stats?.cancelledAppointments ?? 0}</strong><span>Cancelled</span></div>
          </div>
        </article>

        <article className="panel">
          <div className="panel-title">
            <span><CalendarClock size={18} /> Recent appointments</span>
          </div>
          <div className="list-stack">
            {recentAppointments.length === 0 && <p className="empty-state">No appointments yet.</p>}
            {recentAppointments.map((appointment) => (
              <div className="list-row" key={appointment.id}>
                <div>
                  <strong>{appointment.clientName}</strong>
                  <span>{appointment.astrologer?.name} • {new Date(appointment.appointmentDateTime).toLocaleString()}</span>
                </div>
                <span className={`status-pill status-${appointment.status.toLowerCase()}`}>{appointment.status}</span>
              </div>
            ))}
          </div>
        </article>

        <article className="panel">
          <div className="panel-title">
            <span><UserRound size={18} /> Featured astrologers</span>
          </div>
          <div className="list-stack">
            {astrologers.map((astrologer) => (
              <div className="list-row" key={astrologer.id}>
                <div>
                  <strong>{astrologer.name}</strong>
                  <span>{astrologer.specialization} • {astrologer.city}</span>
                </div>
                <span className={`status-pill ${astrologer.available ? 'status-confirmed' : 'status-cancelled'}`}>
                  {astrologer.available ? 'Available' : 'Busy'}
                </span>
              </div>
            ))}
          </div>
        </article>
      </div>
    </section>
  )
}