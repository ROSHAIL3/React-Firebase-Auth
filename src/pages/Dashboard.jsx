import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { logout } from '../services/authService'
import NotesList from '../components/NotesList'
import '../styles/Dashboard.css'

function Dashboard() {
  const { currentUser } = useAuth()
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)

  const handleLogout = async () => {
    setLoading(true)
    try {
      await logout()
      navigate('/login')
    } catch (error) {
      console.error('Logout error:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="dashboard">
      <nav className="dashboard-nav">
        <div className="nav-content">
          <h1>🔐 Auth Demo</h1>
          <div className="nav-user">
            <div className="user-info">
              <span className="user-name">{currentUser?.displayName || 'User'}</span>
              <span className="user-email">{currentUser?.email}</span>
            </div>
            <button onClick={handleLogout} className="btn-logout" disabled={loading}>
              {loading ? 'Logging out...' : 'Logout'}
            </button>
          </div>
        </div>
      </nav>

      <main className="dashboard-main">
        <div className="dashboard-container">
          <div className="welcome-section">
            <h2>Welcome back, {currentUser?.displayName || 'User'}!</h2>
            <p>You're successfully authenticated. Manage your notes below.</p>
          </div>

          <NotesList />
        </div>
      </main>
    </div>
  )
}

export default Dashboard
