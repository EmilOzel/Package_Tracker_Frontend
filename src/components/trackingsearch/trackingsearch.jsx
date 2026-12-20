import { useState } from 'react'
import styles from './trackingsearch.module.css'

export default function TrackingSearch({ findParcel }) {
  const [trackingNumber, setTrackingNumber] = useState('')

  return (
    <div className={styles.search}>
      <label>
        Trackingnummer
        <input
          type="text"
          value={trackingNumber}
          onChange={event => setTrackingNumber(event.target.value)}
        />
      </label>

      <button
        type="button"
        onClick={() => findParcel(trackingNumber)}
      >
        Find pakke
      </button>
    </div>
  )
}