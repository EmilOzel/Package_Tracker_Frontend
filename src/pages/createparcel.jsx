import { useState } from 'react'
import facade from '../apifacade'
import styles from './createparcel.module.css'

export default function CreateParcel() {
  const [senderName, setSenderName] = useState('')
  const [recipientName, setRecipientName] = useState('')
  const [destinationAddress, setDestinationAddress] = useState('')

  function performCreate() {

    facade.createParcel(senderName, recipientName, destinationAddress)
      .then(() => alert('Pakken er oprettet'))
      .catch(error => alert(error.message))
  }

  return (
    <div>
      <h1>Opret pakke</h1>

      <form className={styles.form}>
        <label>
          Afsender
          <input
            type="text"
            value={senderName}
            onChange={event => setSenderName(event.target.value)}
            required
          />
        </label>

        <label>
          Modtager
          <input
            type="text"
            value={recipientName}
            onChange={event => setRecipientName(event.target.value)}
            required
          />
        </label>

        <label>
          Adresse med postnummer og by
          <input
            type="text"
            value={destinationAddress}
            onChange={event => setDestinationAddress(event.target.value)}
            required
          />
        </label>

        <button type="button" onClick={performCreate}>
         Opret pakke
         </button>      

      </form>
    </div>
  )
}