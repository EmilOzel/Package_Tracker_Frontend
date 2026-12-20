import { useState } from 'react'
import Header from '../components/header/header'
import TrackingSearch from '../components/trackingsearch/trackingsearch'
import ParcelResult from '../components/parcelresult/parcelresult'
import facade from '../apifacade'

export default function Home() {
  const [parcel, setParcel] = useState(null)
  const [error, setError] = useState('')

  function findParcel(trackingNumber) {
    setParcel(null)
    setError('')

    if (!trackingNumber.trim()) {
      setError('Indtast et trackingnummer')
      return
    }

    facade.findParcel(trackingNumber)
      .then(data => setParcel(data))
      .catch(error => setError(error.message))
  }

  return (
    <div>
      <Header />
      <TrackingSearch findParcel={findParcel} />

      {error && <p>{error}</p>}
      {parcel && <ParcelResult parcel={parcel} />}
    </div>
  )
}