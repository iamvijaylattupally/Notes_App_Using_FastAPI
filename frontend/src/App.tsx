import { Route, Routes, Navigate, Link } from 'react-router-dom'
import { AuthProvider, useAuth } from './auth/AuthContext'
import Login from './pages/Login'
import Signup from './pages/Signup'
import Notes from './pages/Notes'

function ProtectedRoute({ children }: { children: JSX.Element }) {
  const { token } = useAuth()
  if (!token) return <Navigate to="/login" replace />
  return children
}

export default function App() {
  return (
    <AuthProvider>
      <div className="container stack">
        <header className="toolbar">
          <Link to="/">Notes</Link>
          <NavBar />
        </header>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/" element={<ProtectedRoute><Notes /></ProtectedRoute>} />
        </Routes>
      </div>
    </AuthProvider>
  )
}

function NavBar() {
  const { token, logout } = useAuth()
  if (!token) return (
    <div className="row">
      <Link className="btn secondary" to="/login">Login</Link>
      <Link className="btn" to="/signup">Signup</Link>
    </div>
  )
  return <button className="btn" onClick={logout}>Logout</button>
}



