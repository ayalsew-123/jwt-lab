import { useState } from 'react'
import './App.css'

const USERS = [
  { id: 1, email: 'admin@test.com', password: 'admin123', role: 'admin' },
  { id: 2, email: 'user@test.com', password: 'user123', role: 'user' },
]

function createToken(user) {
  const header = btoa(JSON.stringify({ alg: 'none', typ: 'JWT' }))
  const payload = btoa(
    JSON.stringify({
      userId: user.id,
      email: user.email,
      role: user.role,
      exp: Date.now() + 60 * 60 * 1000,
    })
  )
  const signature = btoa('fake-signature')
  return `${header}.${payload}.${signature}`
}

function decodeToken(token) {
  try {
    const payload = JSON.parse(atob(token.split('.')[1]))
    if (payload.exp < Date.now()) return null
    return payload
  } catch {
    return null
  }
}

function fakeLogin(email, password) {
  const user = USERS.find(
    (u) => u.email === email && u.password === password
  )

  if (!user) return { error: 'Invalid email or password' }
  return { token: createToken(user) }
}

function App() {
  const [token, setToken] = useState(null)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState(null)

  const user = token ? decodeToken(token) : null

  const handleLogin = (e) => {
    e.preventDefault()
    setError(null)

    const result = fakeLogin(email, password)

    if (result.error) {
      setError(result.error)
    } else {
      setToken(result.token)
      setEmail('')
      setPassword('')
    }
  }

  const handleLogout = () => {
    setToken(null)
  }

  if (!user) {
    return (
      <div className="app">
        <h1>JWT Auth Demo</h1>
        <p>Sign in to see protected content</p>

        {error && <p style={{ color: 'red' }}>{error}</p>}

        <form onSubmit={handleLogin}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button type="submit">Sign In</button>
        </form>

        <p>Test: user@test.com / user123 OR admin@test.com / admin123</p>
      </div>
    )
  }

  return (
    <div className="app">
      <h1>JWT Auth Demo</h1>

      <p>
        Signed in as <strong>{user.email}</strong> (role: {user.role})
      </p>

      <button onClick={handleLogout}>Sign Out</button>

      <h2>Protected Content</h2>
      <p>You are logged in with a valid token.</p>

      {user.role === 'admin' && (
        <div>
          <h3>Admin Panel</h3>
          <p>Only admins can see this</p>
        </div>
      )}

      <h3>Token</h3>
      <pre>{token}</pre>

      <h3>Decoded</h3>
      <pre>{JSON.stringify(user, null, 2)}</pre>
    </div>
  )
}

export default App