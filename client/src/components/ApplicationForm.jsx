import { useState, useEffect } from 'react'

function ApplicationForm({ onSave, editingItem, onCancelEdit }) {
  const [company, setCompany] = useState('')
  const [role, setRole] = useState('')
  const [status, setStatus] = useState('Applied')
  const [appliedDate, setAppliedDate] = useState('')
  const [notes, setNotes] = useState('')

  useEffect(() => {
    if (editingItem) {
      setCompany(editingItem.company)
      setRole(editingItem.role)
      setStatus(editingItem.status)
      setAppliedDate(editingItem.appliedDate || '')
      setNotes(editingItem.notes || '')
    } else {
      setCompany('')
      setRole('')
      setStatus('Applied')
      setAppliedDate('')
      setNotes('')
    }
  }, [editingItem])

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!company.trim() || !role.trim()) return

    onSave({
      company: company.trim(),
      role: role.trim(),
      status,
      appliedDate,
      notes: notes.trim(),
    })

    if (!editingItem) {
      setCompany('')
      setRole('')
      setStatus('Applied')
      setAppliedDate('')
      setNotes('')
    }
  }

  return (
    <div className="card shadow-sm mb-4">
      <div className="card-body">
        <h5 className="card-title mb-3">
          {editingItem ? 'Edit Application' : 'Add New Application'}
        </h5>
        <form onSubmit={handleSubmit}>
          <div className="row g-3">
            <div className="col-md-4">
              <input
                type="text"
                className="form-control"
                placeholder="Company Name"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                required
              />
            </div>
            <div className="col-md-4">
              <input
                type="text"
                className="form-control"
                placeholder="Role (e.g., Web Dev Intern)"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                required
              />
            </div>
            <div className="col-md-2">
              <select
                className="form-select"
                value={status}
                onChange={(e) => setStatus(e.target.value)}
              >
                <option value="Applied">Applied</option>
                <option value="Interview">Interview</option>
                <option value="Offer">Offer</option>
                <option value="Rejected">Rejected</option>
              </select>
            </div>
            <div className="col-md-2">
              <input
                type="date"
                className="form-control"
                value={appliedDate}
                onChange={(e) => setAppliedDate(e.target.value)}
              />
            </div>
            <div className="col-12">
              <input
                type="text"
                className="form-control"
                placeholder="Notes (interview date, link, stipend, etc.)"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
            </div>
          </div>

          <div className="mt-3 d-flex gap-2">
            <button type="submit" className="btn btn-primary btn-sm px-3">
              {editingItem ? 'Update' : 'Add Application'}
            </button>
            {editingItem && (
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={onCancelEdit}
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  )
}

export default ApplicationForm
