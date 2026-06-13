import { useEffect, useMemo, useState } from 'react'
import { Edit2, Filter, Plus, Search, Trash2, X } from 'lucide-react'
import { astrologersApi } from '../api/client'

const emptyForm = {
  name: '',
  specialization: '',
  experienceYears: 5,
  rating: 4.5,
  languages: '',
  fees: 1000,
  city: '',
  phone: '',
  description: '',
  available: true,
}

export function AstrologersPage() {
  const [items, setItems] = useState([])
  const [query, setQuery] = useState('')
  const [specialization, setSpecialization] = useState('')
  const [loading, setLoading] = useState(true)
  const [message, setMessage] = useState('')
  const [modalOpen, setModalOpen] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [form, setForm] = useState(emptyForm)

  const specializations = useMemo(
    () => Array.from(new Set(items.map((item) => item.specialization))).filter(Boolean),
    [items],
  )

  const load = async (params = {}) => {
    setLoading(true)
    const response = await astrologersApi.list(params)
    setItems(response.data)
    setLoading(false)
  }

  useEffect(() => {
    load()
  }, [])

  const handleSearch = async () => {
    await load({ query, specialization })
  }

  const openCreate = () => {
    setEditingId(null)
    setForm(emptyForm)
    setModalOpen(true)
  }

  const openEdit = (astrologer) => {
    setEditingId(astrologer.id)
    setForm({
      name: astrologer.name,
      specialization: astrologer.specialization,
      experienceYears: astrologer.experienceYears,
      rating: astrologer.rating,
      languages: astrologer.languages,
      fees: astrologer.fees,
      city: astrologer.city,
      phone: astrologer.phone,
      description: astrologer.description || '',
      available: astrologer.available,
    })
    setModalOpen(true)
  }

  const closeModal = () => setModalOpen(false)

  const submitForm = async (event) => {
    event.preventDefault()
    const payload = {
      ...form,
      experienceYears: Number(form.experienceYears),
      rating: Number(form.rating),
      fees: Number(form.fees),
    }
    if (editingId) {
      await astrologersApi.update(editingId, payload)
      setMessage('Astrologer updated successfully.')
    } else {
      await astrologersApi.create(payload)
      setMessage('Astrologer added successfully.')
    }
    closeModal()
    await load({ query, specialization })
  }

  const remove = async (id) => {
    if (!window.confirm('Delete this astrologer?')) {
      return
    }
    await astrologersApi.remove(id)
    setMessage('Astrologer deleted.')
    await load({ query, specialization })
  }

  const updateField = (field) => (event) => {
    const value = event.target.type === 'checkbox' ? event.target.checked : event.target.value
    setForm((current) => ({ ...current, [field]: value }))
  }

  return (
    <section className="stack">
      <div className="toolbar">
        <div>
          <p className="eyebrow">Astrologer management</p>
          <h3>Add, edit, search, and delete specialists</h3>
        </div>
        <button className="primary-button" onClick={openCreate}><Plus size={16} /> Add astrologer</button>
      </div>

      <div className="panel search-panel">
        <div className="search-field">
          <Search size={16} />
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search by name" />
        </div>
        <div className="search-field">
          <Filter size={16} />
          <select value={specialization} onChange={(event) => setSpecialization(event.target.value)}>
            <option value="">All specializations</option>
            {specializations.map((item) => <option value={item} key={item}>{item}</option>)}
          </select>
        </div>
        <button className="secondary-button" onClick={handleSearch}>Search</button>
        <button className="ghost-button" onClick={() => load({})}>Reset</button>
      </div>

      {message && <div className="success-banner">{message}</div>}

      {loading ? (
        <div className="panel empty-state">Loading astrologers...</div>
      ) : (
        <div className="cards-grid">
          {items.map((astrologer) => (
            <article className="profile-card" key={astrologer.id}>
              <div className="profile-top">
                <div>
                  <h4>{astrologer.name}</h4>
                  <p>{astrologer.specialization}</p>
                </div>
                <span className={`status-pill ${astrologer.available ? 'status-confirmed' : 'status-cancelled'}`}>
                  {astrologer.available ? 'Available' : 'Busy'}
                </span>
              </div>

              <div className="profile-meta">
                <span>{astrologer.city}</span>
                <span>{astrologer.experienceYears} yrs</span>
                <span>Rating {astrologer.rating}</span>
                <span>₹{astrologer.fees}</span>
              </div>

              <p className="profile-description">{astrologer.description}</p>

              <div className="profile-actions">
                <button className="secondary-button" onClick={() => openEdit(astrologer)}><Edit2 size={15} /> Edit</button>
                <button className="danger-button" onClick={() => remove(astrologer.id)}><Trash2 size={15} /> Delete</button>
              </div>
            </article>
          ))}
        </div>
      )}

      {modalOpen && (
        <div className="modal-backdrop" onClick={closeModal}>
          <div className="modal-card" onClick={(event) => event.stopPropagation()}>
            <div className="modal-header">
              <h3>{editingId ? 'Edit astrologer' : 'Add astrologer'}</h3>
              <button className="icon-button" onClick={closeModal}><X size={16} /></button>
            </div>
            <form className="form-grid two-col" onSubmit={submitForm}>
              {Object.entries(form).map(([field, value]) => {
                if (field === 'description') {
                  return (
                    <label key={field} className="full-width">
                      Description
                      <textarea value={value} onChange={updateField(field)} rows="4" />
                    </label>
                  )
                }
                if (field === 'available') {
                  return (
                    <label key={field} className="checkbox-row full-width">
                      <input type="checkbox" checked={value} onChange={updateField(field)} />
                      Available for appointments
                    </label>
                  )
                }
                if (field === 'fees' || field === 'rating' || field === 'experienceYears') {
                  return (
                    <label key={field}>
                      {field === 'fees' ? 'Fees' : field === 'rating' ? 'Rating' : 'Experience years'}
                      <input type="number" step={field === 'rating' ? '0.1' : '1'} value={value} onChange={updateField(field)} />
                    </label>
                  )
                }
                return (
                  <label key={field}>
                    {field.replace(/([A-Z])/g, ' $1').replace(/^./, (char) => char.toUpperCase())}
                    <input value={value} onChange={updateField(field)} />
                  </label>
                )
              })}
              <div className="form-actions full-width">
                <button type="button" className="ghost-button" onClick={closeModal}>Cancel</button>
                <button className="primary-button">Save astrologer</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  )
}