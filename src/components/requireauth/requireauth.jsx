import { Navigate, Outlet } from 'react-router'
import facade from '../../apifacade'

export default function RequireAuth({ loggedIn, role }) {
  if (!loggedIn) {
    return <Navigate to="/login" />
  }

  if (role && !facade.hasUserAccess(role, loggedIn)) {
    return <p>Du har ikke adgang til denne side.</p>
  }

  return <Outlet />
}