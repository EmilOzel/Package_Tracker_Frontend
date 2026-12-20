import styles from './parcelresult.module.css'

function parcelresult({ parcel }) {
  return (
    <div className={styles.card}>
      <h2>Pakkeinformation</h2>
      <p>Modtager: {parcel.recipientName}</p>
      <p>Status: {parcel.currentStatus}</p>
      <p>Trackingnummer: {parcel.trackingNumber}</p>
    </div>
  )
}

export default parcelresult