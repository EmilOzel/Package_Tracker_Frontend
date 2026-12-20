import { useState } from 'react'
import styles from './login.module.css'

export default function Login({ login }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  function performLogin(event) {
    event.preventDefault()
    login(email, password)}

  return (
    <div>
      <h1>Log ind</h1>

      <form className={styles.form} onSubmit={performLogin}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={event => setEmail(event.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Adgangskode"
          value={password}
          onChange={event => setPassword(event.target.value)}
          required
        />

        <button type="submit">Log ind</button>
      </form>
    </div>
  )
}