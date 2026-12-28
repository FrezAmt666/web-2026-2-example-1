import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/useAuth'

function Login() {
  const [nameInput, setNameInput] = useState('')
  const [error, setError] = useState('')
  const { login } = useAuth()
  const navigate = useNavigate()

  function handleSubmit(e) {
    e.preventDefault()
    if (!login(nameInput)) {
      setError('Please enter a username.')
      return
    }
    setError('')
    navigate('/game', { replace: true })
  }

  return (
    <div className="login-container">
      <form className="login-card" onSubmit={handleSubmit}>
        <div className="login-row">
          <label htmlFor="username" className="login-label">
            Username
          </label>
          <input
            id="username"
            type="text"
            className="login-input"
            value={nameInput}
            onChange={(e) => setNameInput(e.target.value)}
            autoFocus
          />
        </div>
        {error && <p className="login-error">{error}</p>}
        <div className="login-actions">
          <button type="submit" className="login-btn">
            Login
          </button>
        </div>
      </form>
    </div>
  )
}

export default Login
