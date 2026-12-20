import { useState } from 'react'
import facade from '../apifacade'
import styles from './register.module.css'

export default function Register() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  function performRegister() {
    facade.register(name, email, password)
      .then(() => alert('Konto oprettet. Du kan nu logge ind.'))
      .catch(error => alert(error.message))
  }

  return (
    <div>
      <h1>Opret konto</h1>
      
      <div className={styles.form}>

      <label>
        Navn
        <input
          value={name}
          onChange={event => setName(event.target.value)}
        />
      </label>

      <label>
        Email
        <input
          type="email"
          value={email}
          onChange={event => setEmail(event.target.value)}
        />
      </label>

      <label>
        Adgangskode
        <input
          type="password"
          value={password}
          onChange={event => setPassword(event.target.value)}
        />
      </label>

      <button type="button" onClick={performRegister}>
        Opret konto
      </button>
    </div>
</div>

  )
}