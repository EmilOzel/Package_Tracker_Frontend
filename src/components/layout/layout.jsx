import { Outlet, NavLink } from 'react-router'
import styles from './layout.module.css'

export default function Layout() {
  return (
    <>
      <nav className={styles.navigation}>
        <NavLink to="/">Forside</NavLink>
        <NavLink to="/parcels">Mine pakker</NavLink>
        <NavLink to="/create">Opret pakke</NavLink>
        <NavLink to="/login">Log ind</NavLink>
        <NavLink to="/register">Opret konto</NavLink>
      </nav>

    <main className={styles.content}>
      <Outlet />
    </main>

    <footer className={styles.footer}>
      Package Delivery Tracker
    </footer>
    </>
  )
}