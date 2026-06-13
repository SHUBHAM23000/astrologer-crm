import { useEffect, useMemo, useState } from 'react'
import { Edit2, Plus, Trash2, X } from 'lucide-react'
import { appointmentsApi, astrologersApi } from '../api/client'

const emptyForm = {
  clientName: '',
  clientPhone: '',
  clientEmail: '',
  appointmentDateTime: '',
  status: 'SCHEDULED',
  notes: '',
  astrologerId: '',
}

function toDatetimeLocal(value) {
  return value ? new Date(value).toISOString().slice(0, 16) : ''
}

export function AppointmentsPage() {
  const [items, setItems] = useState([])
  const [astrologers, setAstrologers] = useState([])
  const [loading, setLoading] = useState(true)
  const [modalOpen, setModalOpen] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [form, setForm] = useState(emptyForm)
  const [message, setMessage] = useState('')

  const astrologerLookup = useMemo(
    () => Object.fromEntries(astrologers.map((astrologer) => [String(astrologer.id), astrologer])),
    [astrologers],
  )

  const load = async () => {
    setLoading(true)
    const [appointmentsResponse, astrologersResponse] = await Promise.all([
      appointmentsApi.list(),
      astrologersApi.list(),
    ])
    setItems(appointmentsResponse.data)
    setAstrologers(astrologersResponse.data)
    setLoading(false)
  }

  useEffect(() => {
    load()
  }, [])

  const openCreate = () => {
    setEditingId(null)
    setForm({ ...emptyForm, astrologerId: astrologers[0]?.id ? String(astrologers[0].id) : '' })
    setModalOpen(true)
  }

  const openEdit = (appointment) => {
    setEditingId(appointment.id)
    setForm({
      clientName: appointment.clientName,
      clientPhone: appointment.clientPhone,
      clientEmail: appointment.clientEmail,
      appointmentDateTime: toDatetimeLocal(appointment.appointmentDateTime),
      status: appointment.status,
      notes: appointment.notes || '',
      astrologerId: String(appointment.astrologer?.id || ''),
    })
    setModalOpen(true)
  }

  const closeModal = () => setModalOpen(false)

  const updateField = (field) => (event) => {
    setForm((current) => ({ ...current, [field]: event.target.value }))
  }

  const submitForm = async (event) => {
    event.preventDefault()
    const payload = {
      ...form,
      astrologerId: Number(form.astrologerId),
    }
    if (editingId) {
      await appointmentsApi.update(editingId, payload)
      setMessage('Appointment updated successfully.')
    } else {
      await appointmentsApi.create(payload)
      setMessage('Appointment created successfully.')
    }
    closeModal()
    await load()
  }

  const remove = async (id) => {
    if (!window.confirm('Delete this appointment?')) {
      return
    }
    await appointmentsApi.remove(id)
    setMessage('Appointment deleted.')
    await load()
  }

  return (
    <section className="stack">
      <div className="toolbar">
        <div>
          <p className="eyebrow">Appointment management</p>
          <h3>Track client bookings and status updates</h3>
        </div>
        <button className="primary-button" onClick={openCreate}><Plus size={16} /> New appointment</button>
      </div>

      {message && <div className="success-banner">{message}</div>}

      {loading ? (
        <div className="panel empty-state">Loading appointments...</div>
      ) : (
        <div className="table-card">
          <div className="table-head">
            <span>Client</span>
            <span>Astrologer</span>
            <span>Schedule</span>
            <span>Status</span>
            <span>Actions</span>
          </div>
          <div className="table-body">
            {items.map((appointment) => (
              <div className="table-row" key={appointment.id}>
                <span>
                  <strong>{appointment.clientName}</strong>
                  <small>{appointment.clientEmail}</small>
                </span>
                <span>{appointment.astrologer?.name}</span>
                <span>{new Date(appointment.appointmentDateTime).toLocaleString()}</span>
                <span className={`status-pill status-${appointment.status.toLowerCase()}`}>{appointment.status}</span>
                <span className="action-group">
                  <button className="secondary-button small" onClick={() => openEdit(appointment)}><Edit2 size={14} /> Edit</button>
                  <button className="danger-button small" onClick={() => remove(appointment.id)}><Trash2 size={14} /> Delete</button>
                </span>
              </div>
            ))}
            {items.length === 0 && <div className="empty-state">No appointments found.</div>}
          </div>
        </div>
      )}

      {modalOpen && (
        <div className="modal-backdrop" onClick={closeModal}>
          <div className="modal-card large" onClick={(event) => event.stopPropagation()}>
            <div className="modal-header">
              <h3>{editingId ? 'Edit appointment' : 'New appointment'}</h3>
              <button className="icon-button" onClick={closeModal}><X size={16} /></button>
            </div>
            <form className="form-grid two-col" onSubmit={submitForm}>
              <label>
                Client name
                <input value={form.clientName} onChange={updateField('clientName')} required />
              </label>
              <label>
                Client phone
                <input value={form.clientPhone} onChange={updateField('clientPhone')} required />
              </label>
              <label>
                Client email
                <input type="email" value={form.clientEmail} onChange={updateField('clientEmail')} required />
              </label>
              <label>
                Appointment date and time
                <input type="datetime-local" value={form.appointmentDateTime} onChange={updateField('appointmentDateTime')} required />
              </label>
              <label>
                Status
                <select value={form.status} onChange={updateField('status')}>
                  <option value="SCHEDULED">Scheduled</option>
                  <option value="CONFIRMED">Confirmed</option>
                  <option value="COMPLETED">Completed</option>
                  <option value="CANCELLED">Cancelled</option>
                </select>
              </label>
              <label>
                Astrologer
                <select value={form.astrologerId} onChange={updateField('astrologerId')} required>
                  <option value="">Select astrologer</option>
                  {astrologers.map((astrologer) => (
                    <option key={astrologer.id} value={astrologer.id}>
                      {astrologer.name} • {astrologer.specialization}
                    </option>
                  ))}
                </select>
              </label>
              <label className="full-width">
                Notes
                <textarea value={form.notes} onChange={updateField('notes')} rows="4" />
              </label>
              <div className="form-actions full-width">
                <button type="button" className="ghost-button" onClick={closeModal}>Cancel</button>
                <button className="primary-button">Save appointment</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  )
}