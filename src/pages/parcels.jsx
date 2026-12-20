import ParcelResult from '../components/parcelresult/parcelresult'
import facade from '../apifacade'
import { useState, useEffect } from 'react'
import styles from './parcels.module.css'

export default function Parcels({loggedIn}) {
  const [parcels, setParcels] = useState([])
  useEffect(() => {
    if (loggedIn) {
      facade.fetchData()
        .then(data => setParcels(data))
        .catch(error => console.error(error))
    }
  }, [loggedIn])

  const canUpdateStatus = facade.hasUserAccess('EMPLOYEE', loggedIn) || facade.hasUserAccess('ADMIN', loggedIn)
  const [history, setHistory] = useState([])
  const [historyParcelId, setHistoryParcelId] = useState(null)
  

  function updateStatus(parcelId, status) {
  facade.updateStatus(parcelId, status)
    .then(() => facade.fetchData())
    .then(data => setParcels(data))
    .catch(error => alert(error.message))
}

function showHistory(parcelId) {
  setHistoryParcelId(null)
  setHistory([])

  facade.fetchHistory(parcelId)
    .then(data => {
      setHistory(data)
      setHistoryParcelId(parcelId)
    })
    .catch(error => alert(error.message))
}

const canDelete =
  facade.hasUserAccess('USER', loggedIn) ||
  facade.hasUserAccess('ADMIN', loggedIn)

function deleteParcel(parcelId) {
  if (!window.confirm('Vil du slette pakken?')) {
    return
  }

  facade.deleteParcel(parcelId)
    .then(() => facade.fetchData())
    .then(data => setParcels(data))
    .catch(error => alert(error.message))
}

  return (
    <div>

      <h1>Mine pakker</h1>
      {parcels.map(parcel => (
  <div key={parcel.id} className={styles.parcel}>
    <ParcelResult parcel={parcel} />

    <div className={styles.actions}>
      <button onClick={() => showHistory(parcel.id)}>
        Vis historik
      </button>

      {canDelete && parcel.currentStatus === 'CREATED' && (
        <button onClick={() => deleteParcel(parcel.id)}>
          Slet pakke
        </button>
      )}

      {canUpdateStatus && (
        <select
          value=""
          onChange={event => updateStatus(parcel.id, event.target.value)}
        >
          <option value="" disabled>Vælg ny status</option>
          <option value="PICKED_UP">Afhentet</option>
          <option value="IN_TRANSIT">Under transport</option>
          <option value="AT_SORTING_CENTER">På sorteringscenter</option>
          <option value="OUT_FOR_DELIVERY">Ude til levering</option>
          <option value="DELIVERED">Leveret</option>
          <option value="CANCELLED">Annulleret</option>
        </select>
      )}
    </div>

    {historyParcelId === parcel.id && (
      <div className={styles.history}>
        <h3>Statushistorik</h3>

        {history.map(event => (
          <p key={event.id}>
            {event.status} – {new Date(event.timestamp * 1000).toLocaleString('da-DK')}
          </p>
        ))}
      </div>
    )}
  </div>
))}
    </div>
  )
}