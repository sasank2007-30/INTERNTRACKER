import { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import AuthForm from './components/AuthForm'
import ApplicationForm from './components/ApplicationForm'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

function App() {
  const [token, setToken] = useState(localStorage.getItem('token') || '')
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('user')
    return saved ? JSON.parse(saved) : null
  })

  const [applications, setApplications] = useState([])
  const [filterStatus, setFilterStatus] = useState('All')
  const [editingItem, setEditingItem] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    if (token) {
      fetchApplications()
    }
  }, [token])

  const fetchApplications = async () => {
    try {
      const res = await fetch(`${API_URL}/applications`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      if (res.status === 401) {
        handleLogout()
        return
      }
      const data = await res.json()
      setApplications(Array.isArray(data) ? data : [])
    } catch (err) {
      setError('Could not load applications from server.')
    }
  }

  const handleAuthSuccess = (newToken, newUser) => {
    localStorage.setItem('token', newToken)
    localStorage.setItem('user', JSON.stringify(newUser))
    setToken(newToken)
    setUser(newUser)
  }

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    setToken('')
    setUser(null)
    setApplications([])
    setEditingItem(null)
  }

  const handleSave = async (formData) => {
    setError('')
    const isEdit = Boolean(editingItem)
    const url = isEdit
      ? `${API_URL}/applications/${editingItem._id}`
      : `${API_URL}/applications`

    try {
      const res = await fetch(url, {
        method: isEdit ? 'PUT' : 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(formData),
      })

      if (!res.ok) {
        const data = await res.json()
        setError(data.message || 'Action failed.')
        return
      }

      setEditingItem(null)
      fetchApplications()
    } catch (err) {
      setError('Network error while saving.')
    }
  }

  const handleDelete = async (id) => {
    try {
      await fetch(`${API_URL}/applications/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      })
      setApplications(applications.filter((item) => item._id !== id))
    } catch (err) {
      setError('Failed to delete application.')
    }
  }

  const visibleList =
    filterStatus === 'All'
      ? applications
      : applications.filter((item) => item.status === filterStatus)

  return (
    <div>
      <Navbar user={user} onLogout={handleLogout} />

      <div className="container pb-5">
        {!token ? (
          <AuthForm apiUrl={API_URL} onAuthSuccess={handleAuthSuccess} />
        ) : (
          <>
            {error && <div className="alert alert-danger py-2">{error}</div>}

            <ApplicationForm
              onSave={handleSave}
              editingItem={editingItem}
              onCancelEdit={() => setEditingItem(null)}
            />

            <div className="d-flex justify-content-between align-items-center mb-3 flex-wrap gap-2">
              <h5 className="mb-0">My Applications ({visibleList.length})</h5>
              <div className="btn-group btn-group-sm">
                {['All', 'Applied', 'Interview', 'Offer', 'Rejected'].map((st) => (
                  <button
                    key={st}
                    className={`btn ${
                      filterStatus === st ? 'btn-dark' : 'btn-outline-secondary'
                    }`}
                    onClick={() => setFilterStatus(st)}
                  >
                    {st}
                  </button>
                ))}
              </div>
            </div>

            {visibleList.length === 0 ? (
              <div className="card p-4 text-center text-muted">
                No applications found. Add one using the form above.
              </div>
            ) : (
              <div className="row g-3">
                {visibleList.map((item) => (
                  <div className="col-md-6" key={item._id}>
                    <div className="card shadow-sm h-100">
                      <div className="card-body d-flex flex-column justify-content-between">
                        <div>
                          <div className="d-flex justify-content-between align-items-start mb-2">
                            <div>
                              <h6 className="mb-0 fw-bold">{item.company}</h6>
                              <small className="text-muted">{item.role}</small>
                            </div>
                            <span className={`status-pill status-${item.status}`}>
                              {item.status}
                            </span>
                          </div>
                          {item.appliedDate && (
                            <p className="small text-muted mb-1">
                              Applied: {item.appliedDate}
                            </p>
                          )}
                          {item.notes && <p className="small mb-3">{item.notes}</p>}
                        </div>

                        <div className="d-flex gap-2">
                          <button
                            className="btn btn-outline-primary btn-sm"
                            onClick={() => setEditingItem(item)}
                          >
                            Edit
                          </button>
                          <button
                            className="btn btn-outline-danger btn-sm"
                            onClick={() => handleDelete(item._id)}
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}

export default App
