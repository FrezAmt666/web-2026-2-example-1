import { useState } from 'react'
import { AuthContext } from './useAuth'

const STORAGE_USER_KEY = 'hangman_username'

export function AuthProvider({ children }) {
  const [username, setUsername] = useState(() => {
    const saved = localStorage.getItem(STORAGE_USER_KEY)
    return saved ? saved : ''
  })

  const isLoggedIn = Boolean(username)

  function login(name) {
    const trimmed = name.trim()
    if (!trimmed) return false
    localStorage.setItem(STORAGE_USER_KEY, trimmed)
    setUsername(trimmed)
    return true
  }

  function logout() {
    localStorage.removeItem(STORAGE_USER_KEY)
    setUsername('')
  }

  return (
    <AuthContext.Provider value={{ username, isLoggedIn, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}
