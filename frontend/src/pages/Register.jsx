import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import './Login.css'

function Register() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const navigate = useNavigate()

  const handleRegister = async (e) => {
    e.preventDefault()

    try {
      const response = await fetch(
        'http://localhost:8081/api/auth/register',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          credentials: 'include',
          body: JSON.stringify({ name, email, password })
        }
      )

      const data = await response.json()

      if (!response.ok) {
        alert(
          Array.isArray(data.detail)
            ? data.detail.map(error => error.msg).join('\n')
            : data.detail || data.error || 'Registration failed'
        )
        return
      }

      alert('Account created successfully! Please log in.')
      navigate('/login')
    } catch (error) {
      alert('Cannot connect to the backend server')
    }
  }

  return (
    <div className="login-container">
      <form className="login-card" onSubmit={handleRegister}>
        <h1>DietAI24</h1>
        <h2>Create Account</h2>
        <p>Register to get started</p>

        <input
          type="text"
          placeholder="Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          minLength={2}
          maxLength={60}
        />

        <input
          type="email"
          placeholder="Email Address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password (minimum 8 characters)"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          minLength={8}
        />

        <button type="submit">Register</button>

        <p>
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </form>
    </div>
  )
}

export default Register